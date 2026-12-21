import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { v4 as uuidv4 } from 'uuid';
import type { 
  GameState, 
  Card, 
  Character, 
  MapNode, 
  Enemy, 
  Relic,
  Consumable,
  RunModifier,
  Floor,
  Room,
  RoomChoice,
  CompletedRoom,
  GameEvent, 
  GameEventEffect
} from '../core/types';
import { EncounterType } from '../core/types';
import { characters, getAvailableCharacters, allCharacters } from '../data/characters';
import { createFloorOneMap, createFloorTwoMap, createFloorThreeMap, createFloorFourMap } from '../data/maps';
import { floorOneEnemies, floorTwoBoss, floorThreeBoss, floorFourBoss } from '../data/enemies';
import { relics } from '../data/relics';
import { getRoomsForFloor } from '../data/rooms';
import { getRandomConsumable } from '../data/consumables';
import { getPersistentGold, getPersistentCards, savePersistentGold, savePersistentCards } from './persistenceService';
import { 
  getLevelingData, 
  getLevelPerks,
  applyLevelBonuses, 
  completeFloor, 
  defeatBoss,
  addXP
} from './levelingSystem';
import { fixGameState, validateCompletedRoom } from '../utils/errorChecking';
import { gameEvents } from '../data/events';
import { 
  recordRunEnd, 
  processUnlocks, 
  getUnlockProgress,
  isCharacterUnlocked 
} from './unlockSystem';
import { upgradeCard } from '../systems/cardOffering';

// Master data files for cards and relics
import { allCards } from '../data/cards';
import { allEnemies } from '../data/enemies'; 

const allEnemyGroups: Record<string, { name: string; enemyIds: string[] }> = {};
const BASE_TURN_ENERGY = 4;
const TEMPORARY_ENERGY_CAP = 10;

const resetCharacterEnergyStats = (character: Character, currentEnergy = BASE_TURN_ENERGY) => {
  if (!character.stats) return character;

  character.stats.maxEnergy = BASE_TURN_ENERGY;
  character.stats.energy = Math.min(Math.max(currentEnergy, 0), TEMPORARY_ENERGY_CAP);
  if (character.statusEffects) {
    character.statusEffects.energyNextTurn = 0;
  }
  return character;
};

const createRunCardInstance = (card: Card, source = 'run'): Card => ({
  ...card,
  id: `${card.id}-${source}-${uuidv4()}`,
});

const pullRandomCardsFromHand = (hand: Card[], count: number): Card[] => {
  const pulled: Card[] = [];
  const availableIndexes = hand.map((_, index) => index);

  for (let i = 0; i < count && availableIndexes.length > 0; i++) {
    const randomIndexPosition = Math.floor(Math.random() * availableIndexes.length);
    const handIndex = availableIndexes.splice(randomIndexPosition, 1)[0];
    pulled.push(hand[handIndex]);
  }

  return pulled;
};

const getChoiceRouteIntent = (choice?: RoomChoice): 'forward' | 'side' | 'setup' | 'danger' => {
  if (choice?.routeIntent) return choice.routeIntent;
  const tags = choice?.narrativeContext || [];
  if (choice?.encounterType === EncounterType.BOSS || tags.some(tag => ['combat', 'direct', 'escape', 'access'].includes(tag))) {
    return 'forward';
  }
  if (tags.some(tag => ['diversion', 'distraction', 'information', 'planning', 'technical', 'security', 'sabotage'].includes(tag))) {
    return 'setup';
  }
  if (tags.some(tag => ['stealth', 'hiding', 'alternative', 'allies', 'deception', 'disguise'].includes(tag))) {
    return 'side';
  }
  if (choice?.encounterType === EncounterType.BATTLE) {
    return 'danger';
  }
  return 'forward';
};

const scoreRoomForChoice = (room: Room, choice?: RoomChoice): number => {
  if (!choice) return 0;
  const tags = choice.narrativeContext || [];
  const intent = getChoiceRouteIntent(choice);
  const roomTags = room.choices.flatMap(roomChoice => roomChoice.narrativeContext || []);
  const roomIntents = room.choices.map(roomChoice => getChoiceRouteIntent(roomChoice));
  const tagMatches = roomTags.filter(tag => tags.includes(tag)).length;
  const hasSafeUtility = room.choices.some(roomChoice => 
    [EncounterType.EVENT, EncounterType.TREASURE, EncounterType.SHOP, EncounterType.REST].includes(roomChoice.encounterType)
  );
  const hasPressure = room.choices.some(roomChoice => 
    [EncounterType.BATTLE, EncounterType.BOSS].includes(roomChoice.encounterType)
  );

  let score = tagMatches * 3;
  if (intent === 'setup' && hasSafeUtility) score += 4;
  if (intent === 'side' && hasSafeUtility) score += 3;
  if (intent === 'forward' && hasPressure) score += 3;
  if (intent === 'danger' && hasPressure) score += 2;
  if (roomIntents.some(roomIntent => roomIntent !== intent)) score += 2;
  if (roomIntents.every(roomIntent => roomIntent === intent)) score -= 2;
  if (room.choices.some(roomChoice => roomChoice.description.toLowerCase() === choice.description.toLowerCase())) score -= 6;
  return score;
};

const getRouteMessage = (choice: RoomChoice, roomName: string): string => {
  const intent = getChoiceRouteIntent(choice);
  const choiceSummary = choice.description.toLowerCase();
  switch (intent) {
    case 'setup':
      return `Because you chose to ${choiceSummary}, the prison shifts out of position. Next stop: ${roomName}.`;
    case 'side':
      return `The detour from ${choiceSummary} reconnects near ${roomName}. You lost a little speed, but gained a better angle.`;
    case 'danger':
      return `After ${choiceSummary}, the route is louder but clearer. The pressure carries you toward ${roomName}.`;
    case 'forward':
    default:
      return `You follow through on ${choiceSummary} and press toward ${roomName}.`;
  }
};

const getRouteOutcome = (choice?: RoomChoice): string | undefined => {
  if (!choice) return undefined;
  const intent = getChoiceRouteIntent(choice);
  const tags = choice.narrativeContext || [];

  if (tags.some(tag => ['diversion', 'distraction', 'sabotage'].includes(tag))) {
    return 'The diversion pulls guards out of position and opens a route that would have been watched.';
  }
  if (tags.some(tag => ['information', 'planning', 'surveillance', 'technical', 'security'].includes(tag))) {
    return 'The information you gathered narrows the prison from a maze into a set of readable patrol patterns.';
  }
  if (tags.some(tag => ['stealth', 'hiding', 'deception', 'disguise'].includes(tag))) {
    return 'The quiet approach keeps heat low, but pushes you through less direct service paths.';
  }
  if (tags.some(tag => ['allies', 'prisoners', 'recruitment'].includes(tag))) {
    return 'The people you involve create noise, favors, and rumors that reshape the route ahead.';
  }
  if (tags.some(tag => ['medical', 'supplies', 'preparation'].includes(tag))) {
    return 'The supplies and breathing room make the next stretch less punishing.';
  }
  if (intent === 'danger') {
    return 'Forcing the issue clears ground quickly, but it raises the pressure around you.';
  }
  if (intent === 'forward') {
    return 'You commit to the main escape line and keep pressure on the floor exit.';
  }
  if (intent === 'side') {
    return 'You trade speed for control, looking for a safer angle through the facility.';
  }
  return 'Your last choice changes the shape of the next room.';
};

const runModifiers: RunModifier[] = [
  {
    id: 'lockdown',
    name: 'Lockdown',
    description: 'Enemy patrols are braced. Fights open with enemies gaining Block.',
    combatLog: 'Run modifier: Lockdown gives enemies opening Block.',
  },
  {
    id: 'riot_night',
    name: 'Riot Night',
    description: 'Violence spreads quickly. You start fights with +1 Strength, but enemies hit harder.',
    combatLog: 'Run modifier: Riot Night raises damage on both sides.',
  },
  {
    id: 'power_failure',
    name: 'Power Failure',
    description: 'Bad lighting favors quick escapes. You draw 1 extra opening card.',
    combatLog: 'Run modifier: Power Failure gives you an extra opening card.',
  },
  {
    id: 'k9_sweep',
    name: 'K9 Sweep',
    description: 'Tracking units are everywhere. Elite and danger routes become more punishing.',
    combatLog: 'Run modifier: K9 Sweep increases pressure on dangerous routes.',
  },
];

const rollRunModifier = (): RunModifier => (
  runModifiers[Math.floor(Math.random() * runModifiers.length)] || runModifiers[0]
);

const getChoiceXPosition = (choiceIndex: number, choiceCount: number) => {
  if (choiceCount <= 1) return 2;
  const spread = choiceCount === 2 ? 2 : 4;
  return Math.round((choiceIndex / Math.max(1, choiceCount - 1)) * spread);
};

const ensureReachableRouteRow = (floor: Floor, rowIndex: number) => {
  const rowNodes = floor.nodes.filter(node => node.metadata?.roomIndex === rowIndex);
  if (rowNodes.length === 0) return;
  if (rowNodes.some(node => node.available && !node.completed)) return;

  rowNodes.forEach(node => {
    if (!node.completed) node.available = true;
  });
};

const createRouteGraphForFloor = (floor: Floor): MapNode[] => {
  const rows = floor.rooms.map((room, roomIndex) => {
    const choices = room.choices.length > 0
      ? room.choices
      : [{
          id: `${room.id}-fallback-choice`,
          description: room.name,
          encounterType: EncounterType.EVENT,
        } as RoomChoice];

    return choices.map((choice, choiceIndex) => ({
      id: `route-${floor.level}-${roomIndex}-${choiceIndex}-${uuidv4()}`,
      type: choice.encounterType,
      x: getChoiceXPosition(choiceIndex, choices.length),
      y: roomIndex,
      connections: [],
      completed: false,
      available: roomIndex === 0,
      isElite: choice.encounterType === EncounterType.ELITE,
      metadata: {
        roomIndex,
        roomId: room.id,
        roomName: room.name,
        choiceId: choice.id,
        choiceDescription: choice.description,
        routeIntent: choice.routeIntent,
      },
    } satisfies MapNode));
  });

  rows.forEach((row, rowIndex) => {
    const nextRow = rows[rowIndex + 1];
    if (!nextRow) return;

    row.forEach((node, nodeIndex) => {
      const sortedByDistance = nextRow
        .slice()
        .sort((a, b) => Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      const farthest = nextRow
        .slice()
        .sort((a, b) => Math.abs(b.x - node.x) - Math.abs(a.x - node.x))[0];
      const diagonal = nextRow.find(nextNode => nextNode.x !== node.x && Math.abs(nextNode.x - node.x) >= 2);
      const targets = [
        sortedByDistance[0],
        node.type === EncounterType.ELITE ? undefined : sortedByDistance[1],
        (rowIndex + nodeIndex) % 2 === 0 ? farthest : diagonal,
      ].filter(Boolean);

      node.connections = Array.from(new Set(targets.map(target => target.id)));
    });
  });

  return rows.flat();
};

const applyRouteGraphToFloor = (floor: Floor): Floor => ({
  ...floor,
  nodes: createRouteGraphForFloor(floor),
});

// Initial game state
const initialGameState: GameState = {
  currentCharacter: {
    ...characters[0],
    stats: {
      ...characters[0].stats,
      energy: BASE_TURN_ENERGY,
      maxEnergy: BASE_TURN_ENERGY
    },
    statusEffects: {
      strength: 0,
      dexterity: 0,
      weak: 0,
      vulnerable: 0,
      bleed: 0,
      poison: 0,
      energyNextTurn: 0
    }
  }, // The Prisoner
  unlockedCharacters: [characters[0]], // Start with only The Prisoner unlocked
  allies: [], // Start with no allies
  currentFloor: applyRouteGraphToFloor(createFloorOneMap()),
  previousFloor: undefined,
  currentNode: undefined,
  deck: characters[0].startingDeck.map(card => createRunCardInstance(card, 'initial')),
  drawPile: [],
  hand: [],
  discardPile: [],
  gold: 100,
  relics: [],
  consumables: [],
  runModifier: rollRunModifier(),
  gameOver: false,
  victory: false,
  completedRooms: [], // Track completed rooms with their eventIds
  persistentCards: getPersistentCards(), // Add persistent cards
  persistentGold: getPersistentGold(), // Add persistent gold
  // New GameState properties
  activeGameStateFlags: [],
  relicInteractionFlags: {},
  runData: { triggeredRelicInteractionIdsThisRun: [], completedUniqueEventIds: [] },
  relicInteractionCooldowns: {},
  discoveredLoreIds: [],
  eventLog: [],
  inCombat: false,
  currentTurn: 0,
  playerMessages: [], // Initialize player messages
  currentEvent: undefined, // Initialize currentEvent
  currentEnemies: undefined, // Initialize currentEnemies
};

// Define the store interface
interface GameStore extends GameState {
  // Game initialization
  startNewGame: (characterId: string) => void;
  initializeGame: (characterId: string) => void;
  
  // Card management
  drawCard: (count: number) => void;
  playCard: (cardId: string, targetId?: string) => boolean;
  discardHand: (retainedCardIds?: string[]) => void;
  discardRandomFromHand: (count: number) => number;
  exhaustRandomFromHand: (count: number) => number;
  addCardToHand: (card: Card) => void;
  upgradeRandomCardInHand: () => Card | undefined;
  shuffleDiscardIntoDraw: () => void;
  initializeDrawPile: () => void;
  addCardToDeck: (card: Card) => void;
  removeCardFromDeck: (cardId: string) => void;
  upgradeDeckCard: (cardId: string) => Card | undefined;
  
  // Character management
  selectCharacter: (characterId: string) => void;
  unlockCharacter: (characterId: string) => void;
  addAlly: (characterId: string) => void; // Add a character as an ally to the current run
  takeDamage: (amount: number) => void;
  healCharacter: (amount: number) => void;
  increaseMaxHealth: (amount: number) => void;
  gainBlock: (amount: number) => void;
  gainEnergy: (amount: number) => void;
  increaseMaxEnergy: (amount?: number) => void;
  resetEnergy: () => void;
  
  // Map and progression
  selectNode: (nodeId: string) => void;
  completeNode: (nodeId: string) => void;
  advanceToNextFloor: () => void;
  
  // Inventory
  addRelic: (relic: Relic) => void;
  addConsumable: (consumable?: Consumable) => void;
  useConsumable: (consumableId: string) => Consumable | undefined;
  gainGold: (amount: number) => void;
  spendGold: (amount: number, checkOnly?: boolean) => boolean; // Returns false if not enough gold
  
  // Game state
  endGame: (victory: boolean) => void;
  recordCardPlayed: (cardName: string) => void;
  recordDamageDealt: (amount: number) => void;
  recordEnemyDefeated: (enemyName: string, isBoss?: boolean) => void;
  
  // Status effect management
  applyStrength: (amount: number) => void;
  applyDexterity: (amount: number) => void;
  applyWeak: (amount: number) => void;
  applyVulnerable: (amount: number) => void;
  applyBleed: (amount: number) => void;
  applyPoison: (amount: number) => void;
  setEnergyNextTurn: (amount: number) => void;
  decayPlayerTemporaryStatuses: () => void;
  resetStatusEffects: () => void;
  addGameFlag: (flag: string, message?: string) => void;
  
  // Room choice system
  selectRoom: (roomId: string) => void;
  selectRoomChoice: (choiceId: string) => void;
  completeRoom: (eventIdToLog?: string) => void;
  advanceToNextRoom: () => void;
  
  // Persistence
  savePersistentRewards: (gold: number) => void;
  addPersistentCard: (card: Card) => void;
  
  // Leveling system
  getLevelingData: () => any;
  addXP: (amount: number) => void;
  completeFloor: (floorLevel: number) => void;
  defeatBoss: (bossLevel: number) => void;
  restoreFullHealth: () => void;
  
  // Error checking
  fixGameState: () => void;
  resolveEventChoice: (eventChoiceOptionId: string) => void;
}

// Create the store
export const useGameStore = create<GameStore>()(
  immer((set, get) => ({
    ...initialGameState,
    
    // Game initialization
    startNewGame: (characterId: string) => {
      get().initializeGame(characterId);
    },
    
    initializeGame: (characterId: string) => {
      set(state => {
        try {
          const availableCharacters = getAvailableCharacters();
          const character = availableCharacters.find(c => c.id === characterId);
          if (!character) {
            console.error(`Character with ID ${characterId} not found`);
            return;
          }

          state.unlockedCharacters = availableCharacters;
          state.persistentCards = getPersistentCards();
          state.persistentGold = getPersistentGold();
          const levelPerks = getLevelPerks();
          const leveledCharacter = applyLevelBonuses(character);
          const runPersistentCards = state.persistentCards.map(card => ({
            ...card,
            id: `${card.id}-run-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          }));

          state.currentCharacter = {
            ...leveledCharacter,
            stats: {
              ...leveledCharacter.stats,
              energy: BASE_TURN_ENERGY,
              maxEnergy: BASE_TURN_ENERGY
            },
            statusEffects: {
              strength: 0,
              dexterity: 0,
              weak: 0,
              vulnerable: 0,
              bleed: 0,
              poison: 0,
              energyNextTurn: 0
            }
          };
          resetCharacterEnergyStats(state.currentCharacter);
          state.allies = [];
          state.currentFloor = applyRouteGraphToFloor(createFloorOneMap());
          state.previousFloor = undefined; // Reset for new game
          state.deck = [
            ...leveledCharacter.startingDeck.map(card => createRunCardInstance(card, characterId)),
            ...runPersistentCards,
          ];
          state.gold = 100 + state.persistentGold + levelPerks.startingGoldBonus;
          state.relics = [];
          state.consumables = [getRandomConsumable(1)];
          state.runModifier = rollRunModifier();
          state.gameOver = false;
          state.victory = false;
          state.completedRooms = [];

          // Reset new GameState properties for the new run
          state.activeGameStateFlags = [];
          state.relicInteractionFlags = {};
          state.runData = { triggeredRelicInteractionIdsThisRun: [], completedUniqueEventIds: [] };
          state.relicInteractionCooldowns = {};
          state.discoveredLoreIds = []; // Assuming lore discovery resets per run for now
          state.eventLog = [];
          state.inCombat = false;
          state.currentTurn = 0;
          state.playerMessages = [
            ...(state.runModifier ? [`Run modifier: ${state.runModifier.name}. ${state.runModifier.description}`] : []),
            'Starting contraband: 1 random consumable.',
            ...(state.persistentGold > 0 ? [`Carry-over stash: +${state.persistentGold} gold.`] : []),
            ...(levelPerks.startingGoldBonus > 0 ? [`Level perk: +${levelPerks.startingGoldBonus} starting gold.`] : []),
            ...(levelPerks.maxHealthBonus > 0 ? [`Level perk: +${levelPerks.maxHealthBonus} max HP.`] : []),
            ...(runPersistentCards.length > 0 ? [`Carry-over deck: ${runPersistentCards.length} persistent card${runPersistentCards.length === 1 ? '' : 's'} added.`] : []),
          ];
          state.currentEvent = undefined; // Reset currentEvent for new run
          state.currentEnemies = undefined; // Reset currentEnemies for new run

          if (state.currentFloor.rooms && state.currentFloor.rooms.length > 0) {
            state.currentRoom = state.currentFloor.rooms[0];
            state.currentFloor.currentRoomIndex = 0;
            state.currentNode = undefined;
          }

          const fixedState = fixGameState(state);
          Object.assign(state, fixedState);
        } catch (error) {
          console.error('Error initializing game:', error);
        }
      });
    },
    
    // Card management
    drawCard: (count: number) => {
      set(state => {
        for (let i = 0; i < count; i++) {
          // If draw pile is empty, shuffle discard into draw
          if (state.drawPile.length === 0 && state.discardPile.length > 0) {
            state.drawPile = [...state.discardPile];
            state.discardPile = [];
            // Shuffle draw pile (simple shuffle for now)
            for (let i = state.drawPile.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [state.drawPile[i], state.drawPile[j]] = [state.drawPile[j], state.drawPile[i]];
            }
          }
          
          // Draw a card if possible
          if (state.drawPile.length > 0) {
            const card = state.drawPile.pop();
            if (card) {
              state.hand.push(card);
            }
          }
        }
      });
    },
    
    playCard: (cardId: string, targetId?: string) => {
      let drawCount = 0;
      let energyNextTurn = 0;
      let played = false;

      set(state => {
        const cardIndex = state.hand.findIndex(card => card.id === cardId);
        if (cardIndex < 0) return;

        const card = state.hand[cardIndex];
        const energyCost = Math.max(0, card.energyCost || 0);
        const currentEnergy = Math.max(0, state.currentCharacter.stats.energy || 0);
        if (energyCost > currentEnergy) return;

        let energyThisTurn = 0;

        if (card.effects) {
          for (const effect of card.effects) {
            const effectValue = typeof effect.value === 'number' ? effect.value : 0;
            switch (effect.type) {
              case 'DRAW':
                drawCount += effectValue;
                break;
              case 'ENERGY_NEXT_TURN':
                energyNextTurn += effectValue;
                break;
              case 'ENERGY':
              case 'GAIN_ENERGY':
                energyThisTurn += effectValue;
                break;
            }
          }
        }

          state.hand.splice(cardIndex, 1);
          state.discardPile.push(card);
          
          state.currentCharacter.stats.maxEnergy = BASE_TURN_ENERGY;

          // Pay the card cost, then apply any same-turn energy the card creates.
          state.currentCharacter.stats.energy = Math.min(
            TEMPORARY_ENERGY_CAP,
            Math.max(0, currentEnergy - energyCost) + energyThisTurn
          );
          played = true;
      });

      if (!played) return false;

      if (drawCount > 0) {
        get().drawCard(drawCount);
      }

      if (energyNextTurn > 0) {
        set(state => {
          if (!state.currentCharacter.statusEffects) {
            state.currentCharacter.statusEffects = {
              strength: 0,
              dexterity: 0,
              weak: 0,
              vulnerable: 0,
              bleed: 0,
              poison: 0,
              energyNextTurn: 0
            };
          }
          state.currentCharacter.statusEffects.energyNextTurn += energyNextTurn;
        });
      }

      return true;
    },
    
    discardHand: (retainedCardIds: string[] = []) => {
      set(state => {
        const retainedIds = new Set(retainedCardIds);
        const retainedCards = state.hand.filter(card => retainedIds.has(card.id));
        const discardedCards = state.hand.filter(card => !retainedIds.has(card.id));
        state.discardPile = [...state.discardPile, ...discardedCards];
        state.hand = retainedCards;
      });
    },

    discardRandomFromHand: (count: number) => {
      const state = get();
      const cardsToDiscard = pullRandomCardsFromHand(state.hand, count);

      if (cardsToDiscard.length > 0) {
        set(state => {
          const discardIds = new Set(cardsToDiscard.map(card => card.id));
          state.discardPile = [...state.discardPile, ...state.hand.filter(card => discardIds.has(card.id))];
          state.hand = state.hand.filter(card => !discardIds.has(card.id));
        });
      }

      return cardsToDiscard.length;
    },

    exhaustRandomFromHand: (count: number) => {
      const state = get();
      const cardsToExhaust = pullRandomCardsFromHand(state.hand, count);

      if (cardsToExhaust.length > 0) {
        set(state => {
          const exhaustIds = new Set(cardsToExhaust.map(card => card.id));
          state.hand = state.hand.filter(card => !exhaustIds.has(card.id));
        });
      }

      return cardsToExhaust.length;
    },

    addCardToHand: (card: Card) => {
      set(state => {
        state.hand.push(card);
      });
    },

    upgradeRandomCardInHand: () => {
      const state = get();
      const upgradeCandidates = state.hand.filter(card => !card.upgraded);
      if (upgradeCandidates.length === 0) return undefined;

      const cardToUpgrade = upgradeCandidates[Math.floor(Math.random() * upgradeCandidates.length)];
      const upgradedCard = upgradeCard(cardToUpgrade, 'combat-upgrade');

      set(state => {
        const cardIndex = state.hand.findIndex(card => card.id === cardToUpgrade.id);
        if (cardIndex >= 0) {
          state.hand[cardIndex] = upgradedCard;
        }
      });

      return upgradedCard;
    },
    
    shuffleDiscardIntoDraw: () => {
      set(state => {
        state.drawPile = [...state.drawPile, ...state.discardPile];
        state.discardPile = [];
        
        // Shuffle draw pile
        for (let i = state.drawPile.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [state.drawPile[i], state.drawPile[j]] = [state.drawPile[j], state.drawPile[i]];
        }
      });
    },
    
    initializeDrawPile: () => {
      set(state => {
        // Copy the deck to the draw pile as unique combat instances.
        state.drawPile = state.deck.map(card => createRunCardInstance(card, 'combat'));
        
        // Shuffle the draw pile
        for (let i = state.drawPile.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [state.drawPile[i], state.drawPile[j]] = [state.drawPile[j], state.drawPile[i]];
        }
        
        // Clear hand and discard pile
        state.hand = [];
        state.discardPile = [];
      });
    },
    
    addCardToDeck: (card: Card) => {
      set(state => {
        state.deck.push(card);
      });
    },
    
    removeCardFromDeck: (cardId: string) => {
      set(state => {
        const cardIndex = state.deck.findIndex(card => card.id === cardId);
        if (cardIndex >= 0) {
          state.deck.splice(cardIndex, 1);
        }
      });
    },

    upgradeDeckCard: (cardId: string) => {
      let upgradedCard: Card | undefined;
      set(state => {
        const cardIndex = state.deck.findIndex(card => card.id === cardId);
        if (cardIndex < 0) return;

        upgradedCard = upgradeCard(state.deck[cardIndex], 'deck-upgrade');
        state.deck[cardIndex] = upgradedCard;
      });
      return upgradedCard;
    },
    
    // Character management
    selectCharacter: (characterId: string) => {
      const character = characters.find(c => c.id === characterId);
      if (!character || !character.unlocked) return;
      
      set(state => {
        state.currentCharacter = { ...character };
        state.currentCharacter.stats = {
          ...character.stats,
          energy: BASE_TURN_ENERGY,
          maxEnergy: BASE_TURN_ENERGY
        };
        resetCharacterEnergyStats(state.currentCharacter);
        state.deck = character.startingDeck.map(card => createRunCardInstance(card, characterId));
      });
    },
    
    unlockCharacter: (characterId: string) => {
      const character = characters.find(c => c.id === characterId);
      if (!character) return;
      
      set(state => {
        // Find the character in the unlocked characters array
        const existingIndex = state.unlockedCharacters.findIndex(c => c.id === characterId);
        
        // If not found, add it
        if (existingIndex === -1) {
          const newCharacter = { ...character, unlocked: true };
          state.unlockedCharacters.push(newCharacter);
        }
      });
    },
    
    addAlly: (characterId: string) => {
      set(state => {
        // Only add if not already an ally
        if (!state.allies.includes(characterId)) {
          state.allies.push(characterId);
          console.log(`Added ${characterId} as an ally`);
        }
      });
    },
    
    takeDamage: (amount: number) => {
      set(state => {
        // First, apply damage to block if there is any
        if (state.currentCharacter.stats.block > 0) {
          if (state.currentCharacter.stats.block >= amount) {
            // Block absorbs all damage
            state.currentCharacter.stats.block -= amount;
            return; // No health damage
          } else {
            // Block absorbs some damage, the rest goes to health
            const remainingDamage = amount - state.currentCharacter.stats.block;
            state.currentCharacter.stats.block = 0;
            state.currentCharacter.stats.currentHealth = Math.max(0, state.currentCharacter.stats.currentHealth - remainingDamage);
          }
        } else {
          // No block, all damage goes to health
          state.currentCharacter.stats.currentHealth = Math.max(0, state.currentCharacter.stats.currentHealth - amount);
        }
      });
    },
    
    healCharacter: (amount: number) => {
      set(state => {
        state.currentCharacter.stats.currentHealth = Math.min(
          state.currentCharacter.stats.maxHealth,
          state.currentCharacter.stats.currentHealth + amount
        );
      });
    },

    increaseMaxHealth: (amount: number) => {
      if (amount <= 0) return;
      set(state => {
        state.currentCharacter.stats.maxHealth += amount;
        state.currentCharacter.stats.currentHealth = Math.min(
          state.currentCharacter.stats.maxHealth,
          state.currentCharacter.stats.currentHealth + amount
        );
        state.playerMessages = [
          `Training pays off: +${amount} Max HP.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },
    
    gainBlock: (amount: number) => {
      set(state => {
        state.currentCharacter.stats.block += amount;
      });
    },

    gainEnergy: (amount: number) => {
      set(state => {
        state.currentCharacter.stats.energy = Math.min(
          TEMPORARY_ENERGY_CAP,
          Math.max(0, state.currentCharacter.stats.energy + amount)
        );
      });
    },

    increaseMaxEnergy: (amount = 1) => {
      set(state => {
        resetCharacterEnergyStats(state.currentCharacter);
        state.playerMessages = [
          'Your rhythm steadies: each turn starts at 4 Energy.',
          ...state.playerMessages
        ].slice(0, 6);
      });
    },
    
    // Map and progression
    selectNode: (nodeId: string) => {
      set(state => {
        const node = state.currentFloor.nodes.find(n => n.id === nodeId);
        if (node && node.available) {
          state.currentNode = node;
        }
      });
    },
    
    completeNode: (nodeId: string) => {
      set(state => {
        console.log(`Attempting to complete node: ${nodeId}`);
        
        // Find the node in the current floor
        const nodeIndex = state.currentFloor.nodes.findIndex(n => n.id === nodeId);
        if (nodeIndex < 0) {
          console.error(`Node ${nodeId} not found in current floor`);
          return;
        }
        
        const node = state.currentFloor.nodes[nodeIndex];
        console.log(`Found node: ${node.id}, type: ${node.type}, position: (${node.x}, ${node.y})`);
        
        // Check if the node is already completed to avoid unnecessary processing
        const alreadyCompleted = node.completed;
        if (alreadyCompleted) {
          console.log(`Node ${nodeId} is already completed`);
        } else {
          console.log(`Marking node ${nodeId} as completed`);
        }
        
        // Mark the node as completed
        state.currentFloor.nodes[nodeIndex].completed = true;
        
        // Update the current node reference if it matches
        if (state.currentNode && state.currentNode.id === nodeId) {
          state.currentNode = state.currentFloor.nodes[nodeIndex];
          console.log(`Updated current node reference to completed state`);
        }
        
        // Make all directly connected nodes available
        node.connections.forEach(connectionId => {
          const connectedNodeIndex = state.currentFloor.nodes.findIndex(n => n.id === connectionId);
          if (connectedNodeIndex >= 0) {
            state.currentFloor.nodes[connectedNodeIndex].available = true;
            console.log(`Made node ${connectionId} available (direct connection)`);
          }
        });
        
        // SECOND PASS: Check all nodes for multi-path connections
        // This ensures nodes with multiple paths leading to them are properly available
        state.currentFloor.nodes.forEach(targetNode => {
          // Skip completed nodes
          if (targetNode.completed) return;
          
          // Count how many completed nodes connect to this target
          const connectedCompletedNodes = state.currentFloor.nodes.filter(n => 
            n.completed && n.connections.includes(targetNode.id)
          );
          
          // If any completed nodes connect to this target, make it available
          if (connectedCompletedNodes.length > 0) {
            targetNode.available = true;
            console.log(`Made node ${targetNode.id} available (multi-path connection)`);
          }
        });
        
        // THIRD PASS: Ensure all connections from completed nodes are available
        // This is a safety check to catch any nodes that might have been missed
        state.currentFloor.nodes.forEach(checkNode => {
          if (checkNode.completed) {
            checkNode.connections.forEach(connId => {
              const connectedNodeIndex = state.currentFloor.nodes.findIndex(n => n.id === connId);
              if (connectedNodeIndex >= 0) {
                state.currentFloor.nodes[connectedNodeIndex].available = true;
                console.log(`Made node ${connId} available (third pass)`);
              }
            });
          }
        });
        
        // SPECIAL CASE: If no nodes are completed (e.g., new game), make the start node available
        const completedNodes = state.currentFloor.nodes.filter(n => n.completed);
        if (completedNodes.length === 0) {
          // Start node is at the bottom (y=0) in the new layout
          const startNode = state.currentFloor.nodes.find(n => n.y === 0);
          if (startNode) {
            startNode.available = true;
            console.log('Made start node available (special case)');
          } else {
            console.error('Start node not found! Expected a node with y=0');
          }
        }
        
        // FINAL CHECK: Ensure all nodes with completed connections are available
        state.currentFloor.nodes.forEach(finalNode => {
          if (!finalNode.completed) {
            const hasCompletedConnection = state.currentFloor.nodes.some(
              n => n.completed && n.connections.includes(finalNode.id)
            );
            
            if (hasCompletedConnection && !finalNode.available) {
              finalNode.available = true;
              console.log(`Made node ${finalNode.id} available (final check)`);
            }
          }
        });
        
        // Log the state of nodes for debugging
        console.log('Node completed:', nodeId);
        console.log('Available nodes:', state.currentFloor.nodes.filter(n => n.available).map(n => n.id));
        console.log('Completed nodes:', state.currentFloor.nodes.filter(n => n.completed).map(n => n.id));
      });
    },
    
    advanceToNextFloor: () => {
      set(state => {
        // Check if current floor is completed
        if (state.currentFloor.level === 1) {
          const floor2 = createFloorTwoMap();
          floor2.rooms = getRoomsForFloor(2, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
          floor2.currentRoomIndex = 0;
          state.currentFloor = applyRouteGraphToFloor(floor2);
          state.currentNode = undefined;
          state.currentRoom = state.currentFloor.rooms[0];
        } else if (state.currentFloor.level === 2) {
          const floor3 = createFloorThreeMap();
          floor3.rooms = getRoomsForFloor(3, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
          floor3.currentRoomIndex = 0;
          state.currentFloor = applyRouteGraphToFloor(floor3);
          state.currentNode = undefined;
          state.currentRoom = state.currentFloor.rooms[0];
        } else if (state.currentFloor.level === 3) {
          // Game victory for now, or advance to floor 4 if it exists
          const floor4 = createFloorFourMap(); // Assuming we want to go to floor 4
          floor4.rooms = getRoomsForFloor(4, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
          floor4.currentRoomIndex = 0;
          state.currentFloor = applyRouteGraphToFloor(floor4);
          state.currentNode = undefined;
          state.currentRoom = state.currentFloor.rooms[0];
          // state.gameOver = true; // Victory should be after completing floor 4
          // state.victory = true;
        } else if (state.currentFloor.level === 4) {
            // Victory! The player has completed all floors
            state.victory = true;
            state.gameOver = true;
        }
      });
    },
    
    // Inventory
    addRelic: (relic: Relic) => {
      set(state => {
        if (state.relics.some(existingRelic => existingRelic.id === relic.id)) {
          state.playerMessages = [
            `Already carrying ${relic.name}.`,
            ...state.playerMessages,
          ].slice(0, 6);
          return;
        }
        state.relics.push(relic);
        state.playerMessages = [
          `Relic gained: ${relic.name}. Open Items to inspect it.`,
          ...state.playerMessages,
        ].slice(0, 6);
        if ((relic.id === 'contraband_map' || relic.id === 'escape_map') && !state.activeGameStateFlags.includes('map_reveal_adjacent')) {
          state.activeGameStateFlags.push('map_reveal_adjacent');
        }
        if (relic.id === 'guard_schedule' && !state.activeGameStateFlags.includes('guard_blind_spot_available')) {
          state.activeGameStateFlags.push('guard_blind_spot_available');
        }
        if (relic.id === 'wardens_keycard' && !state.activeGameStateFlags.includes('keycard_access_available')) {
          state.activeGameStateFlags.push('keycard_access_available');
        }
        if (relic.id === 'prison_blueprint' && !state.activeGameStateFlags.includes('architect_passage_available')) {
          state.activeGameStateFlags.push('architect_passage_available');
          state.playerMessages = [
            'The Prison Blueprint shows walls where there should be doors.',
            ...state.playerMessages,
          ].slice(0, 6);
        }
        if (relic.id === 'freedom_amulet' && !state.activeGameStateFlags.includes('freedom_amulet_path_available')) {
          state.activeGameStateFlags.push('freedom_amulet_path_available');
          state.playerMessages = [
            'The Freedom Amulet hums near old stone, as if remembering a path.',
            ...state.playerMessages,
          ].slice(0, 6);
        }
        if ((relic.id === 'makeshift_radio' || relic.id === 'security_override') && !state.activeGameStateFlags.includes('hacker_signal_available')) {
          state.activeGameStateFlags.push('hacker_signal_available');
          state.playerMessages = [
            'Encrypted chatter leaks through the prison systems, then cuts out when you listen too closely.',
            ...state.playerMessages,
          ].slice(0, 6);
        }
        if ((relic.id === 'experimental_serum' || relic.id === 'wardens_ledger') && !state.activeGameStateFlags.includes('project_rebirth_route_available')) {
          state.activeGameStateFlags.push('project_rebirth_route_available');
          state.playerMessages = [
            'The serum records do not read like history. Some entries feel unfinished.',
            ...state.playerMessages,
          ].slice(0, 6);
        }
      });
    },

    addConsumable: (consumable?: Consumable) => {
      set(state => {
        if (state.consumables.length >= 3) {
          state.playerMessages = [
            'Contraband pouch is full. Use a consumable before taking another.',
            ...state.playerMessages,
          ].slice(0, 6);
          return;
        }
        const item = consumable || getRandomConsumable(state.currentFloor?.level || 1);
        state.consumables.push(item);
        state.playerMessages = [
          `Contraband gained: ${item.name}.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },

    useConsumable: (consumableId: string) => {
      let used: Consumable | undefined;
      set(state => {
        const index = state.consumables.findIndex(consumable => consumable.id === consumableId);
        if (index < 0) return;
        used = state.consumables[index];
        state.consumables.splice(index, 1);
      });
      return used;
    },
    
    gainGold: (amount: number) => {
      set(state => {
        state.gold += amount;
      });
    },
    
    spendGold: (amount: number, checkOnly?: boolean) => {
      const { gold } = get();
      if (gold < amount) return false;
      
      if (!checkOnly) {
        set(state => {
          state.gold -= amount;
        });
      }
      
      return true;
    },
    
    // Game state
    endGame: (victory: boolean) => {
      const currentState = get();
      if (currentState.relicInteractionFlags.run_end_recorded) {
        set(state => {
          state.gameOver = true;
          state.victory = victory;
        });
        return;
      }
      
      // Calculate run statistics
      const goldEarned = currentState.gold;
      const enemiesDefeated = currentState.eventLog.filter(e => e.type === 'ENEMY_DEFEATED').length;
      const cardsPlayed = currentState.eventLog.filter(e => e.type === 'CARD_PLAYED').length;
      const damageDealt = currentState.eventLog
        .filter(e => e.type === 'DAMAGE_DEALT')
        .reduce((sum, e) => sum + (parseInt(e.description) || 0), 0);
      const bossesDefeated = currentState.eventLog.filter(e => e.type === 'BOSS_DEFEATED').length;
      const discoveredRelicIds = currentState.relics.map(r => r.id);
      
      // Record run end and process unlocks
      const { statistics, newUnlocks } = recordRunEnd(
        currentState.currentCharacter.id,
        victory,
        currentState.currentFloor.level,
        goldEarned,
        enemiesDefeated,
        cardsPlayed,
        damageDealt,
        bossesDefeated,
        discoveredRelicIds,
        currentState.activeGameStateFlags
      );
      
      set(state => {
        state.gameOver = true;
        state.victory = victory;
        state.relicInteractionFlags.run_end_recorded = true;
        
        // Store new unlocks for display
        if (newUnlocks.unlockedCharacters.length > 0) {
          state.playerMessages.push(`New characters unlocked: ${newUnlocks.unlockedCharacters.join(', ')}`);
        }
        if (newUnlocks.unlockedCards.length > 0) {
          state.playerMessages.push(`New cards unlocked: ${newUnlocks.unlockedCards.join(', ')}`);
        }
        if (newUnlocks.discoveredLore.length > 0) {
          state.playerMessages.push(`New lore discovered!`);
        }
      });
    },

    recordCardPlayed: (cardName: string) => {
      set(state => {
        state.eventLog.push({
          type: 'CARD_PLAYED',
          name: cardName,
          description: cardName,
          timestamp: Date.now(),
        });
      });
    },

    recordDamageDealt: (amount: number) => {
      if (amount <= 0) return;
      set(state => {
        state.eventLog.push({
          type: 'DAMAGE_DEALT',
          name: 'Damage Dealt',
          description: String(amount),
          timestamp: Date.now(),
        });
      });
    },

    recordEnemyDefeated: (enemyName: string, isBoss = false) => {
      set(state => {
        state.eventLog.push({
          type: 'ENEMY_DEFEATED',
          name: enemyName,
          description: enemyName,
          timestamp: Date.now(),
        });
        if (isBoss) {
          state.eventLog.push({
            type: 'BOSS_DEFEATED',
            name: enemyName,
            description: enemyName,
            timestamp: Date.now(),
          });
        }
      });
    },
    
    resetEnergy: () => {
      set(state => {
        // Every combat turn starts from the printed base. Energy cards only boost the current turn.
        resetCharacterEnergyStats(state.currentCharacter);
        state.currentCharacter.stats.block = 0;
      });
    },
    
    // Status effect management
    applyStrength: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.strength += amount;
      });
    },
    
    applyDexterity: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.dexterity += amount;
      });
    },
    
    applyWeak: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.weak += amount;
      });
    },
    
    applyVulnerable: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.vulnerable += amount;
      });
    },
    
    applyBleed: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.bleed = Math.max(0, state.currentCharacter.statusEffects.bleed + amount);
      });
    },
    
    applyPoison: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.poison = Math.max(0, state.currentCharacter.statusEffects.poison + amount);
      });
    },
    
    setEnergyNextTurn: (amount: number) => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.energyNextTurn = 0;
      });
    },

    decayPlayerTemporaryStatuses: () => {
      set(state => {
        if (!state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
        state.currentCharacter.statusEffects.weak = Math.max(0, state.currentCharacter.statusEffects.weak - 1);
        state.currentCharacter.statusEffects.vulnerable = Math.max(0, state.currentCharacter.statusEffects.vulnerable - 1);
      });
    },

    addGameFlag: (flag: string, message?: string) => {
      set(state => {
        if (!state.activeGameStateFlags.includes(flag)) {
          state.activeGameStateFlags.push(flag);
        }
        if (message) {
          state.playerMessages = [message, ...state.playerMessages].slice(0, 6);
        }
      });
    },
    
    // Reset status effects after battle
    resetStatusEffects: () => {
      set(state => {
        if (state.currentCharacter.statusEffects) {
          state.currentCharacter.statusEffects = {
            strength: 0,
            dexterity: 0,
            weak: 0,
            vulnerable: 0,
            bleed: 0,
            poison: 0,
            energyNextTurn: 0
          };
        }
      });
    },
    
    // Room choice system
    selectRoom: (roomId: string) => {
      set(state => {
        const room = state.currentFloor.rooms.find(r => r.id === roomId);
        if (room) {
          state.currentRoom = room;
          console.log('Selected room:', room.id);
        } else {
          console.error('Room not found:', roomId);
        }
      });
    },
    
    selectRoomChoice: (choiceId: string) => {
      set(state => {
        if (!state.currentRoom) {
          console.error('No current room to select choice from');
          return;
        }
        
        const choice = state.currentRoom.choices.find(c => c.id === choiceId);
        if (choice) {
          const currentRoomIndex = state.currentFloor.currentRoomIndex || 0;
          const matchingNode = state.currentFloor.nodes.find(node =>
            node.metadata?.roomIndex === currentRoomIndex
            && node.metadata?.choiceId === choice.id
          );
          const currentRowHasReachableNode = state.currentFloor.nodes.some(node =>
            node.metadata?.roomIndex === currentRoomIndex
            && node.available
            && !node.completed
          );
          if (matchingNode && !currentRowHasReachableNode) {
            ensureReachableRouteRow(state.currentFloor, currentRoomIndex);
            matchingNode.available = true;
          }
          if (matchingNode && !matchingNode.available) {
            state.playerMessages = [
              'That route is locked out by your earlier path.',
              ...state.playerMessages,
            ].slice(0, 6);
            return;
          }
          if (matchingNode) {
            state.currentNode = matchingNode;
          }
          state.selectedChoice = choice;
          console.log('Selected choice:', choice.id, choice.description);

          state.currentEvent = undefined;

          if (choice.eventId) {
            const eventToShow = gameEvents.find((event: GameEvent) => event.id === choice.eventId);
            if (eventToShow) {
              state.currentEvent = eventToShow;
              console.log(`Loaded event: ${eventToShow.title}`);
            } else {
              console.error(`Event not found for eventId: ${choice.eventId}`);
              if (!state.playerMessages) state.playerMessages = [];
              state.playerMessages.push(`Error: Event data for "${choice.description}" could not be found.`);
            }
          } else if (choice.id === 'choice_architect_passage') {
            const goldFound = 50;
            state.gold += goldFound; 
            if (!state.playerMessages) state.playerMessages = [];
            state.playerMessages.push(`(Placeholder) You explore the maintenance shaft and find: ${goldFound} gold!`);
            if (!state.runData.completedUniqueEventIds.includes('architect_passage_explored')) {
              state.runData.completedUniqueEventIds.push('architect_passage_explored');
            }
          } 
        } else {
          console.error('Choice not found:', choiceId);
        }
      });
    },
    
    resolveEventChoice: (eventChoiceOptionId: string) => {
      set(state => {
        if (!state.currentEvent) {
          console.error('resolveEventChoice called with no active currentEvent');
          return;
        }
        const currentEventId = state.currentEvent.id; // Store for completing room later

        const chosenEventOption = state.currentEvent.choices.find(choiceOpt => choiceOpt.id === eventChoiceOptionId);

        if (!chosenEventOption) {
          console.error(`Could not find event choice option with id: ${eventChoiceOptionId} in event: ${state.currentEvent.title}`);
          return;
        }

        console.log(`Resolving event choice: ${state.currentEvent.title} -> ${chosenEventOption.text}`);
        if (!state.playerMessages) state.playerMessages = [];
        state.playerMessages.push(chosenEventOption.outcome.description);

        chosenEventOption.outcome.effects.forEach((effect: GameEventEffect) => { // Typed effect
          switch (effect.type) {
            case 'GAIN_GOLD':
              state.gold += effect.value || 0;
              console.log(`Gained ${effect.value || 0} gold.`);
              break;
            case 'LOSE_GOLD':
              state.gold = Math.max(0, state.gold - (effect.value || 0));
              console.log(`Lost ${effect.value || 0} gold.`);
              break;
            case 'GAIN_HEALTH':
              state.currentCharacter.stats.currentHealth = Math.min(
                state.currentCharacter.stats.maxHealth,
                state.currentCharacter.stats.currentHealth + (effect.value || 0)
              );
              console.log(`Gained ${effect.value || 0} health.`);
              break;
            case 'LOSE_HEALTH':
              state.currentCharacter.stats.currentHealth = Math.max(
                0,
                state.currentCharacter.stats.currentHealth - (effect.value || 0)
              );
              console.log(`Lost ${effect.value || 0} health.`);
              break;
            case 'ADD_PLAYER_MESSAGE':
              if (effect.value && typeof effect.value === 'string') {
                state.playerMessages.push(effect.value);
              }
              break;
            case 'SET_GAME_FLAG':
              if (effect.value && typeof effect.value === 'string' && !state.activeGameStateFlags.includes(effect.value)) {
                state.activeGameStateFlags.push(effect.value);
                console.log(`Game flag set: ${effect.value}`);
              }
              break;
            case 'REMOVE_GAME_FLAG':
              if (effect.value && typeof effect.value === 'string') {
                state.activeGameStateFlags = state.activeGameStateFlags.filter(flag => flag !== effect.value);
                console.log(`Game flag removed: ${effect.value}`);
              }
              break;
            case 'ADD_CARD':
              if (typeof effect.value === 'string') { 
                const cardToAdd = allCards.find((card: Card) => card.id === effect.value);
                if (cardToAdd) {
                  get().addCardToDeck(cardToAdd); 
                  state.playerMessages.push(`Card added to deck: ${cardToAdd.name}`);
                  console.log(`Card added to deck: ${cardToAdd.name}`);
                } else {
                  console.error(`ADD_CARD effect: Card with id "${effect.value}" not found in allCards.`);
                  state.playerMessages.push(`Error: Could not find card with ID ${effect.value}.`);
                }
              } else {
                console.error('ADD_CARD effect: effect.value is not a string (cardId).');
              }
              break;
            case 'REMOVE_CARD': 
              if (typeof effect.value === 'string') {
                const cardIdToRemove = effect.value;
                const cardToRemove = state.deck.find(c => c.id === cardIdToRemove) || 
                                   state.hand.find(c => c.id === cardIdToRemove) || 
                                   state.discardPile.find(c => c.id === cardIdToRemove);
                get().removeCardFromDeck(cardIdToRemove); 
                state.playerMessages.push(`Card removed: ${cardToRemove ? cardToRemove.name : cardIdToRemove}`);
                console.log(`Card removed: ${cardIdToRemove}`);
              } else {
                console.error('REMOVE_CARD effect: effect.value is not a string (cardId).');
              }
              break;
            case 'GAIN_RELIC':
              if (typeof effect.value === 'string') { 
                const relicToGain = relics.find((relic: Relic) => relic.id === effect.value); 
                if (relicToGain) {
                  get().addRelic(relicToGain); 
                  state.playerMessages.push(`Relic gained: ${relicToGain.name}`);
                  console.log(`Relic gained: ${relicToGain.name}`);
                } else {
                  console.error(`GAIN_RELIC effect: Relic with id "${effect.value}" not found in relics.`);
                  state.playerMessages.push(`Error: Could not find relic with ID ${effect.value}.`);
                }
              } else {
                console.error('GAIN_RELIC effect: effect.value is not a string (relicId).');
              }
              break;
            case 'TRIGGER_COMBAT':
              const enemyGroupId = effect.value as string;
              const groupDefinition = allEnemyGroups[enemyGroupId]; 
              if (groupDefinition) {
                state.currentEnemies = groupDefinition.enemyIds.map((id: string) => {
                  const enemyTemplate = allEnemies.find((e: Enemy) => e.id === id); // Typed 'e' here too
                  if (!enemyTemplate) {
                    console.error(`Enemy template with id ${id} not found for group ${enemyGroupId}`);
                    return null; 
                  }
                  return { ...enemyTemplate, id: uuidv4(), stats: { ...enemyTemplate.stats } }; 
                }).filter((e: Enemy | null) => e !== null) as Enemy[];
                
                state.playerMessages.push(`Ambush! You are attacked by ${groupDefinition.name || 'unknown enemies'}!`);
                console.log(`Starting combat with enemy group: ${groupDefinition.name}`);
              } else {
                console.error(`TRIGGER_COMBAT: Enemy group "${enemyGroupId}" not found.`);
                state.playerMessages.push(`Error: Could not define enemies for combat trigger: ${enemyGroupId}`);
                state.currentEnemies = []; 
              }
              state.inCombat = true;
              state.currentEvent = undefined; 
              return; 
            case 'NEXT_EVENT_ID':
              const nextEvent = gameEvents.find((event: GameEvent) => event.id === effect.value); 
              if (nextEvent) {
                state.currentEvent = nextEvent; 
                console.log(`Chaining to next event: ${nextEvent.title}`);
                return; 
              } else {
                console.error(`NEXT_EVENT_ID: Event not found for id: ${effect.value}`);
                state.currentEvent = undefined; 
              }
              break;
            case 'ADD_XP':
              if (typeof effect.value === 'number') {
                get().addXP(effect.value);
                 state.playerMessages.push(`Gained ${effect.value} XP.`);
              }
              break;
            case 'COMPLETE_ROOM_AND_ADVANCE':
              get().completeRoom(currentEventId); // Use captured event ID
              get().advanceToNextRoom();
              state.currentEvent = undefined;
              return; // Done with this event processing
            default:
              const exhaustiveCheck: never = effect.type;
              console.warn(`Unhandled event effect type: ${exhaustiveCheck}`);
          }
        });

        const eventBeingResolved = state.currentEvent; 
        const originalEventId = eventBeingResolved?.id; 

        if (eventBeingResolved && eventBeingResolved.isUnique && !state.runData.completedUniqueEventIds.includes(eventBeingResolved.id)) {
          state.runData.completedUniqueEventIds.push(eventBeingResolved.id);
        }

        const effectTypes = chosenEventOption.outcome.effects.map(e => e.type);
        if (!effectTypes.includes('NEXT_EVENT_ID') && !effectTypes.includes('TRIGGER_COMBAT') && !effectTypes.includes('COMPLETE_ROOM_AND_ADVANCE')) {
          state.currentEvent = undefined;
          if (originalEventId) {
             // If an event was resolved and didn't chain/combat/advance, it implies the player might still be in the "room context"
             // but the specific event interaction is over. The UI would typically close the event modal.
             // Calling completeRoom here might be too aggressive if the room offers other non-event choices.
             // However, if an EVENT type RoomChoice always means the room is done after the event, then call it.
             // For now, just logging, assuming UI handles advancing or further room interaction.
            console.log(`Event ${originalEventId} outcomes applied. Event modal should close.`);
          }
        }
      });
    },
    
    completeRoom: (eventIdToLog?: string) => { // Modified to accept eventIdToLog
      set(state => {
        if (!state.currentRoom) {
          console.error('No current room to complete');
          return;
        }
        
        if (state.currentRoom.completed) {
          console.log('Room already completed:', state.currentRoom.id);
          return;
        }
        
        try {
          const updatedRoom = { ...state.currentRoom, completed: true };
          const updatedRooms = state.currentFloor.rooms.map(room => 
            room.id === updatedRoom.id ? updatedRoom : room
          );
          
          const completedRoomEntry: CompletedRoom = {
            id: state.currentRoom.id,
            roomId: state.currentRoom.id,
            eventId: eventIdToLog || state.selectedChoice?.eventId || state.currentEvent?.id || 'unknown_event_source',
            name: state.currentRoom.name,
            description: state.currentRoom.description,
            choices: state.currentRoom.choices,
            completed: true,
            selectedChoiceDescription: state.selectedChoice?.description,
            selectedChoiceFlavor: state.selectedChoice?.flavorText,
            selectedChoiceTags: state.selectedChoice?.narrativeContext,
            routeIntent: state.selectedChoice ? getChoiceRouteIntent(state.selectedChoice) : undefined,
            routeOutcome: getRouteOutcome(state.selectedChoice)
          };
          
          const validatedCompletedRoom = validateCompletedRoom(completedRoomEntry);
          state.completedRooms = [...state.completedRooms, validatedCompletedRoom];
          
          state.currentFloor = {
            ...state.currentFloor,
            rooms: updatedRooms
          };
          
          console.log('Room completed:', state.currentRoom.id, 'Event ID logged:', validatedCompletedRoom.eventId);
        } catch (error) {
          console.error('Error in completeRoom:', error);
        }
      });
    },
    
    advanceToNextRoom: () => {
      set(state => {
        if (state.gameOver || !state.currentRoom) {
          return;
        }
        
        try {
          // Mark the current room as completed if it's not already
          if (!state.currentRoom.completed) {
            const updatedRoom = { ...state.currentRoom, completed: true };
            
            // Find the room in the current floor's rooms and update it
            const updatedRooms = state.currentFloor.rooms.map(room => 
              room.id === updatedRoom.id ? updatedRoom : room
            );
            
            // Update the floor with the updated rooms
            state.currentFloor = {
              ...state.currentFloor,
              rooms: updatedRooms
            };
          }
          
          // Check if we need to advance to the next floor
          if (state.currentFloor.currentRoomIndex >= state.currentFloor.rooms.length - 1) {
            // We've reached the end of this floor
            
            // Record the floor transition in completedRooms
            const floorTransition: CompletedRoom = {
              id: `floor-transition-${state.currentFloor.level}`,
              roomId: `floor-transition-${state.currentFloor.level}`,
              eventId: `floor-transition-${state.currentFloor.level}`,
              name: `Floor Transition to ${state.currentFloor.level + 1}`,
              description: `You've advanced to Floor ${state.currentFloor.level + 1}`,
              completed: true
            };
            
            state.completedRooms = [...state.completedRooms, floorTransition];
            
            // Create the next floor based on the current floor level
            if (state.currentFloor.level === 1) {
              // Create Floor 2
              const nextFloor = createFloorTwoMap();
              nextFloor.rooms = getRoomsForFloor(2, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
              nextFloor.currentRoomIndex = 0;
              state.currentFloor = applyRouteGraphToFloor(nextFloor);
              state.currentNode = undefined;
              state.currentRoom = state.currentFloor.rooms[0];
              if (state.relics.some(relic => relic.id === 'smuggled_rations')) {
                state.currentCharacter.stats.currentHealth = Math.min(state.currentCharacter.stats.maxHealth, state.currentCharacter.stats.currentHealth + 3);
                state.playerMessages = ['Smuggled Rations restore 3 HP.', ...state.playerMessages].slice(0, 6);
              }
              if (state.relics.some(relic => relic.id === 'wardens_ledger')) {
                state.gold += 10;
                state.playerMessages = ['Warden\'s Ledger reveals hidden funds: +10 gold.', ...state.playerMessages].slice(0, 6);
              }
            } else if (state.currentFloor.level === 2) {
              // Create Floor 3
              const nextFloor = createFloorThreeMap();
              nextFloor.rooms = getRoomsForFloor(3, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
              nextFloor.currentRoomIndex = 0;
              state.currentFloor = applyRouteGraphToFloor(nextFloor);
              state.currentNode = undefined;
              state.currentRoom = state.currentFloor.rooms[0];
              if (state.relics.some(relic => relic.id === 'smuggled_rations')) {
                state.currentCharacter.stats.currentHealth = Math.min(state.currentCharacter.stats.maxHealth, state.currentCharacter.stats.currentHealth + 3);
                state.playerMessages = ['Smuggled Rations restore 3 HP.', ...state.playerMessages].slice(0, 6);
              }
              if (state.relics.some(relic => relic.id === 'wardens_ledger')) {
                state.gold += 10;
                state.playerMessages = ['Warden\'s Ledger reveals hidden funds: +10 gold.', ...state.playerMessages].slice(0, 6);
              }
            } else if (state.currentFloor.level === 3) {
              // Create Floor 4 (final floor)
              const nextFloor = createFloorFourMap();
              nextFloor.rooms = getRoomsForFloor(4, state.completedRooms, state.selectedChoice, state.activeGameStateFlags);
              nextFloor.currentRoomIndex = 0;
              state.currentFloor = applyRouteGraphToFloor(nextFloor);
              state.currentNode = undefined;
              state.currentRoom = state.currentFloor.rooms[0];
              if (state.relics.some(relic => relic.id === 'smuggled_rations')) {
                state.currentCharacter.stats.currentHealth = Math.min(state.currentCharacter.stats.maxHealth, state.currentCharacter.stats.currentHealth + 3);
                state.playerMessages = ['Smuggled Rations restore 3 HP.', ...state.playerMessages].slice(0, 6);
              }
              if (state.relics.some(relic => relic.id === 'wardens_ledger')) {
                state.gold += 10;
                state.playerMessages = ['Warden\'s Ledger reveals hidden funds: +10 gold.', ...state.playerMessages].slice(0, 6);
              }
            } else if (state.currentFloor.level === 4) {
              // Victory! The player has completed all floors
              state.victory = true;
              state.gameOver = true;
            }
          } else {
            const currentIndex = state.currentFloor.currentRoomIndex;
            const nextIndex = currentIndex + 1;
            const selectedChoice = state.selectedChoice;
            const selectedNodeId = state.currentNode?.id;

            if (selectedNodeId) {
              const selectedNode = state.currentFloor.nodes.find(node => node.id === selectedNodeId);
              if (selectedNode) {
                state.currentFloor.nodes.forEach(node => {
                  if (node.metadata?.roomIndex === currentIndex) {
                    node.available = false;
                    node.completed = node.id === selectedNodeId;
                  }
                });
                selectedNode.connections.forEach(connectionId => {
                  const connectedNode = state.currentFloor.nodes.find(node => node.id === connectionId);
                  if (connectedNode) connectedNode.available = true;
                });
              }
            }

            if (selectedChoice && nextIndex < state.currentFloor.rooms.length) {
              ensureReachableRouteRow(state.currentFloor, nextIndex);

              const nextRoom = state.currentFloor.rooms[nextIndex];
              state.playerMessages = [
                getRouteMessage(selectedChoice, nextRoom.name),
                ...state.playerMessages
              ].slice(0, 6);
            }

            // Move to the next room on the current floor
            state.currentFloor.currentRoomIndex = nextIndex;
            state.currentRoom = state.currentFloor.rooms[nextIndex];
            state.currentNode = undefined;
          }
          
          // Reset the selected choice
          state.selectedChoice = undefined;
          
        } catch (error) {
          console.error('Error in advanceToNextRoom:', error);
        }
      });
    },
    
    // Persistence
    savePersistentRewards: (gold: number) => {
      savePersistentGold(gold);
      set(state => {
        state.persistentGold = gold;
      });
    },
    
    addPersistentCard: (card: Card) => {
      const persistentCard = {
        ...card,
        id: `${card.id}-persistent-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      };
      const persistentCardSlots = getLevelPerks().persistentCardSlots;
      const persistentCards = [...get().persistentCards, persistentCard].slice(-persistentCardSlots);
      savePersistentCards(persistentCards);
      set(state => {
        state.persistentCards = persistentCards;
        state.playerMessages = [
          `${persistentCard.name} will appear in future starting decks.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },
    
    // Leveling system
    getLevelingData: () => {
      return getLevelingData();
    },
    
    addXP: (amount: number) => {
      const hasTimekeeperArtifact = get().relics.some(relic => relic.id === 'timekeeper_artifact');
      const finalAmount = hasTimekeeperArtifact ? Math.ceil(amount * 1.25) : amount;
      const levelingData = addXP(finalAmount);
      console.log(`Added ${finalAmount} XP. Now level ${levelingData.level} (${levelingData.currentXP}/${levelingData.xpToNextLevel})`);
      set(state => {
        state.playerMessages = [
          `Gained ${finalAmount} XP${hasTimekeeperArtifact ? ' (Timekeeper bonus)' : ''}. Level ${levelingData.level}: ${levelingData.currentXP}/${levelingData.xpToNextLevel} XP.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },
    
    completeFloor: (floorLevel: number) => {
      const levelingData = completeFloor(floorLevel);
      console.log(`Completed floor ${floorLevel}. Now level ${levelingData.level} (${levelingData.currentXP}/${levelingData.xpToNextLevel})`);
      set(state => {
        state.playerMessages = [
          `Floor ${floorLevel} cleared. Level ${levelingData.level}: ${levelingData.currentXP}/${levelingData.xpToNextLevel} XP.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },
    
    defeatBoss: (bossLevel: number) => {
      const levelingData = defeatBoss(bossLevel);
      console.log(`Defeated boss level ${bossLevel}. Now level ${levelingData.level} (${levelingData.currentXP}/${levelingData.xpToNextLevel})`);
      
      // Restore full health after defeating a boss
      get().restoreFullHealth();
      set(state => {
        state.playerMessages = [
          `Boss defeated. Full health restored. Level ${levelingData.level}: ${levelingData.currentXP}/${levelingData.xpToNextLevel} XP.`,
          ...state.playerMessages,
        ].slice(0, 6);
      });
    },
    
    restoreFullHealth: () => {
      set(state => {
        state.currentCharacter.stats.currentHealth = state.currentCharacter.stats.maxHealth;
      });
    },
    
    // Apply error checking to the game state when it's loaded
    fixGameState: () => {
      set(state => {
        const fixedState = fixGameState(state);
        Object.assign(state, fixedState);
        resetCharacterEnergyStats(state.currentCharacter, Math.min(state.currentCharacter.stats?.energy || BASE_TURN_ENERGY, BASE_TURN_ENERGY));
      });
    },
  }))
);

// Apply error checking when the game is loaded
useGameStore.getState().fixGameState(); 