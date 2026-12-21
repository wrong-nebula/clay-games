// Card Types
export enum CardType {
  ATTACK = 'ATTACK',
  SKILL = 'SKILL',
  POWER = 'POWER',
}

export enum CardRarity {
  STARTER = 'STARTER',
  COMMON = 'COMMON',
  UNCOMMON = 'UNCOMMON',
  RARE = 'RARE',
  ELITE = 'ELITE',
}

export interface CardEffect {
  type: string;
  value: any;
  target?: 'SELF' | 'ENEMY' | 'ALL_ENEMIES' | 'ALL_ALLIES' | string;
  condition?: string;
}

export interface Card {
  id: string;
  name: string;
  type: CardType;
  rarity: CardRarity;
  energyCost?: number;
  effects: CardEffect[];
  description: string;
  flavorText?: string;
  characterId?: string; // If null, it's a neutral card
  imageUrl?: string;
  energy?: number;
  upgraded?: boolean;
  [key: string]: any;
}

// Character Types
export interface CharacterStats {
  maxHealth: number;
  currentHealth: number;
  block: number;
  energy: number;
  maxEnergy: number;
}

export interface Character {
  id: string;
  name: string;
  description: string;
  stats?: CharacterStats;
  startingDeck: Card[];
  unlocked?: boolean;
  imageUrl?: string;
  statusEffects?: {
    strength: number;
    dexterity: number;
    weak: number;
    vulnerable: number;
    bleed: number;
    poison: number;
    energyNextTurn: number;
  };
  [key: string]: any;
}

// Enemy Types
export interface EnemyIntent {
  type: 'ATTACK' | 'DEFEND' | 'BUFF' | 'DEBUFF' | 'SPECIAL';
  value: number;
  description?: string;
}

export interface Enemy {
  id: string;
  name: string;
  stats: CharacterStats;
  intent: EnemyIntent;
  possibleIntents: EnemyIntent[];
  imageUrl?: string;
  statusEffects?: {
    strength: number;
    dexterity: number;
    weak: number;
    vulnerable: number;
    bleed: number;
    poison: number;
    energyNextTurn?: number;
  };
}

// Map and Encounter Types
export enum EncounterType {
  BATTLE = 'BATTLE',
  ELITE = 'ELITE',
  EVENT = 'EVENT',
  SHOP = 'SHOP',
  TREASURE = 'TREASURE',
  BOSS = 'BOSS',
  REST = 'REST',
}

// Room choice system
export interface RoomChoice {
  id: string;
  description: string;
  encounterType: EncounterType;
  eventId?: string; // ID of the specific GameEvent this choice leads to, if it's an EVENT type
  flavorText?: string;
  imageUrl?: string;
  narrativeContext?: string[]; // Tags that describe the narrative context of this choice
  routeIntent?: 'forward' | 'side' | 'setup' | 'danger';
  routeHint?: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  choices: RoomChoice[];
  completed: boolean;
}

export interface MapNode {
  id: string;
  type: EncounterType;
  x: number;
  y: number;
  connections: string[]; // IDs of connected nodes
  completed: boolean;
  available: boolean;
  isElite?: boolean; // Added for elite encounters
  metadata?: any; // Additional data for special nodes like character unlock events
}

export interface Floor {
  id: string;
  name: string;
  level: number;
  nodes: MapNode[];
  bossId: string;
  completed: boolean;
  // New property for room-based progression
  rooms: Room[];
  currentRoomIndex: number;
}

// Game State Types
export interface CompletedRoom {
  id: string;  // This matches the Room.id property
  roomId: string;
  eventId: string;
  name?: string;
  description?: string;
  choices?: RoomChoice[];
  completed?: boolean;
  selectedChoiceDescription?: string;
  selectedChoiceFlavor?: string;
  selectedChoiceTags?: string[];
  routeIntent?: 'forward' | 'side' | 'setup' | 'danger';
  routeOutcome?: string;
}

// New interface for run-specific data that resets each run
export interface RunData {
  triggeredRelicInteractionIdsThisRun: string[];
  completedUniqueEventIds: string[];
  // Add other run-specific volatile data here
}

// New interface for game event log entries
export interface GameEventLogEntry {
  type: string; // e.g., 'RELIC_INTERACTION', 'EVENT_CHOICE', 'COMBAT_VICTORY'
  name: string; // Name of the interaction, event, or combat
  description: string; // Brief description of what happened
  timestamp: number; // Date.now()
}

// Game Event System Interfaces
export interface GameEventEffect {
  type: 
    | 'GAIN_GOLD' | 'LOSE_GOLD' 
    | 'GAIN_HEALTH' | 'LOSE_HEALTH' 
    | 'ADD_CARD' | 'REMOVE_CARD' 
    | 'GAIN_RELIC' 
    | 'SET_GAME_FLAG' | 'REMOVE_GAME_FLAG' 
    | 'ADD_PLAYER_MESSAGE'
    | 'TRIGGER_COMBAT' 
    | 'NEXT_EVENT_ID'
    | 'ADD_XP'
    | 'COMPLETE_ROOM_AND_ADVANCE'; // Added new effect type
  value?: any; 
  target?: string; 
}

export interface GameEventOutcome {
  description: string; 
  effects: GameEventEffect[];
}

export interface GameEventChoiceOption { // Renamed from GameEventChoice to avoid conflict with core RoomChoice
  id: string; 
  text: string; 
  tooltip?: string; 
  outcome: GameEventOutcome; 
  requiredFlags?: string[]; 
  isHidden?: (state: GameState) => boolean; 
}

export interface GameEvent {
  id: string; 
  title: string; 
  description: string; 
  imageUrl?: string; 
  choices: GameEventChoiceOption[];
  isUnique?: boolean; 
  requiredRelics?: string[]; 
  requiredFlags?: string[]; 
}

export interface GameState {
  currentCharacter: Character;
  unlockedCharacters: Character[];
  allies: string[]; // IDs of characters that have joined the player's escape team
  currentFloor: Floor;
  previousFloor?: Floor; // Added to track previous floor for certain logic
  currentNode?: MapNode;
  currentRoom?: Room;
  selectedChoice?: RoomChoice;
  deck: Card[];
  drawPile: Card[];
  hand: Card[];
  discardPile: Card[];
  gold: number;
  relics: Relic[];
  consumables: Consumable[];
  runModifier?: RunModifier;
  gameOver: boolean;
  victory: boolean;
  completedRooms: CompletedRoom[];
  persistentCards: Card[];
  persistentGold: number;

  // New properties for enhanced game state tracking
  activeGameStateFlags: string[]; // For persistent flags affecting game narrative/events
  relicInteractionFlags: { [key: string]: any }; // For temporary flags related to relic usage (e.g. once per combat)
  runData: RunData; // For data specific to the current run
  relicInteractionCooldowns: { [interactionId: string]: number }; // Tracks cooldowns for relics
  discoveredLoreIds: string[]; // Tracks discovered lore entries
  eventLog: GameEventLogEntry[]; // Log of significant game events
  inCombat?: boolean; // Flag indicating if the player is currently in combat
  currentTurn?: number; // Tracks the current turn number, primarily for combat
  playerMessages: string[]; // For displaying messages to the player UI
  currentEvent?: GameEvent; // Holds the currently active game event
  currentEnemies?: Enemy[]; // Holds the current enemies in combat
}

// Relic Types
export interface Relic {
  id: string;
  name: string;
  description: string;
  rarity: CardRarity;
  effect: (state: GameState) => GameState;
  imageUrl?: string;
}

export interface Consumable {
  id: string;
  name: string;
  description: string;
  rarity: CardRarity;
  effectType: 'DAMAGE' | 'BLOCK' | 'ENERGY' | 'HEAL' | 'WEAK_ALL' | 'VULNERABLE' | 'DRAW';
  value: number;
  imageUrl?: string;
}

export interface RunModifier {
  id: string;
  name: string;
  description: string;
  combatLog: string;
}

// Status Effect Types
export interface StatusEffect {
  id: string;
  name: string;
  description: string;
  duration: number;
  value: number;
  apply: (target: Character | Enemy) => void;
  tick: (target: Character | Enemy) => void;
  remove: (target: Character | Enemy) => void;
  imageUrl?: string;
} 