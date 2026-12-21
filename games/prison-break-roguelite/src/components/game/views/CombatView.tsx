import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import { useGameStore } from '../../../game/state/gameStore';
import { 
  floorOneEnemies, 
  floorTwoEnemies, 
  floorThreeEnemies, 
  floorFourEnemies,
  floorOneBoss,
  floorTwoBoss,
  floorThreeBoss,
  floorFourBoss
} from '../../../game/data/enemies';
import { allCards } from '../../../game/data/cards';
import type { Card, Consumable, Enemy, RoomChoice } from '../../../game/core/types';
import { CardType, EncounterType } from '../../../game/core/types';
import { floorBackgrounds, getCardArtPath, statusEffectIcons } from '../../../game/assets/artPaths';
import { getCardBuildTags } from '../../../game/systems/cardOffering';
import CharacterDisplay from '../../characters/CharacterDisplay';
import EnemyDisplay from '../../combat/EnemyDisplay';
import './CombatView.css';

interface CombatViewProps {
  onVictory: () => void;
  onDefeat: () => void;
}

const floorBriefings: Record<number, { title: string; objective: string; pressure: string }> = {
  1: {
    title: 'Cell Block Breakout',
    objective: 'Win the first opening and get out of the monitored block.',
    pressure: 'Close quarters, low visibility, guards respond fast.',
  },
  2: {
    title: 'Administration Wing',
    objective: 'Exploit the route you created and push toward restricted access.',
    pressure: 'Security watches the paperwork trail and the cameras.',
  },
  3: {
    title: 'Outer Yard Run',
    objective: 'Cross exposed ground before the lockdown tightens.',
    pressure: 'Open sightlines make every enemy intent matter.',
  },
  4: {
    title: 'Escape Perimeter',
    objective: 'Break the final pursuit and reach the outside route.',
    pressure: 'The facility throws everything left between you and freedom.',
  },
};

const intentIcons = {
  ATTACK: '/clay-games/prison-break-roguelite/assets/images/effects/attack_1.webp',
  DEFEND: '/clay-games/prison-break-roguelite/assets/images/effects/defend_1.webp',
  BUFF: statusEffectIcons.strength,
  DEBUFF: statusEffectIcons.weak,
  SPECIAL: '/clay-games/prison-break-roguelite/assets/images/effects/skill_3.webp',
};

type CombatEffectType = 'damage' | 'block' | 'buff' | 'debuff' | 'enemy' | 'victory';

interface CombatPowers {
  blockPerTurn: number;
  drawPerTurn: number;
  healPerTurn: number;
  poisonOnAttack: number;
  damageReduction: number;
  intangiblePerTurn: number;
  retainCards: number;
  scryPerTurn: number;
  addRandomCardPerTurn: number;
  addRandomSkillPerTurn: number;
  upgradeRandomPerTurn: number;
  hpLossPerTurn: number;
  doubleHeal: boolean;
  healOnKill: number;
  strengthOnKill: number;
  strengthWhenLowHp: number;
}

interface CombatEffectCue {
  id: number;
  type: CombatEffectType;
  text: string;
  targetId?: string;
  targetSide: 'player' | 'enemy' | 'stage';
}

const getIntentLabel = (enemy: Enemy) => {
  switch (enemy.intent.type) {
    case 'ATTACK':
      return `Attack ${enemy.intent.value}`;
    case 'DEFEND':
      return `Brace ${enemy.intent.value}`;
    case 'BUFF':
      return `Power Up ${enemy.intent.value}`;
    case 'DEBUFF':
      return `Pressure ${enemy.intent.value}`;
    case 'SPECIAL':
      return `Dirty Trick ${enemy.intent.value}`;
    default:
      return 'Unknown';
  }
};

const getIntentTooltip = (enemy: Enemy) => {
  const detail = enemy.intent.description ? ` ${enemy.intent.description}` : '';
  switch (enemy.intent.type) {
    case 'ATTACK':
      return `Attack: this enemy plans to deal ${enemy.intent.value} damage.${detail}`;
    case 'DEFEND':
      return `Brace: this enemy plans to gain ${enemy.intent.value} Block.${detail}`;
    case 'BUFF':
      return `Power Up: this enemy plans to gain ${enemy.intent.value} Strength.${detail}`;
    case 'DEBUFF':
      return `Pressure: this enemy plans to weaken you by ${enemy.intent.value}.${detail}`;
    case 'SPECIAL':
      return `Dirty Trick: this enemy plans a special action worth ${enemy.intent.value}.${detail}`;
    default:
      return detail || 'Unknown enemy intent.';
  }
};

const cardNeedsEnemyTarget = (card: Card) =>
  card.effects.some(effect => (
    effect.target === 'ENEMY'
    || effect.type === 'DAMAGE_EQUAL_TO_BLOCK'
    || effect.type === 'CONDITIONAL_DAMAGE'
    || effect.type === 'DAMAGE_PER_BLEED'
    || effect.type === 'DAMAGE_PER_POISON'
  ));

const cloneEnemyForCombat = (enemy: Enemy): Enemy => ({
  ...enemy,
  stats: { ...enemy.stats },
  intent: { ...enemy.intent },
  possibleIntents: enemy.possibleIntents.map(intent => ({ ...intent })),
  statusEffects: {
    strength: enemy.statusEffects?.strength || 0,
    dexterity: enemy.statusEffects?.dexterity || 0,
    weak: enemy.statusEffects?.weak || 0,
    vulnerable: enemy.statusEffects?.vulnerable || 0,
    bleed: enemy.statusEffects?.bleed || 0,
    poison: enemy.statusEffects?.poison || 0,
  },
});

const enemyRouteTags: Record<string, string[]> = {
  prison_guard: ['guards', 'security', 'direct'],
  guard_dog: ['animals', 'tracking', 'kennel', 'danger'],
  corrupt_inmate: ['prisoners', 'allies', 'chaos'],
  riot_leader: ['riot', 'chaos', 'combat'],
  prison_snitch: ['information', 'deception', 'prisoners'],
  security_officer: ['security', 'guards', 'direct'],
  surveillance_tech: ['technical', 'surveillance', 'hacking'],
  prison_doctor: ['medical', 'experiments', 'poison'],
  administrative_guard: ['administration', 'records', 'security'],
  riot_police: ['combat', 'police', 'shield'],
  k9_unit: ['animals', 'tracking', 'kennel'],
  prison_sniper: ['tower', 'surveillance', 'danger'],
  swat_officer: ['police', 'final', 'combat'],
  coast_guard: ['vehicles', 'outside help', 'escape'],
  forest_ranger: ['forest', 'tracking', 'escape'],
  bounty_hunter: ['tracking', 'pursuit', 'danger'],
};

const scoreEnemyForRoute = (enemy: Enemy, choice?: RoomChoice) => {
  const tags = choice?.narrativeContext || [];
  const enemyTags = enemyRouteTags[enemy.id] || [];
  const routeIntent = choice?.routeIntent;
  let score = Math.random() * 1.5;

  score += enemyTags.filter(tag => tags.includes(tag)).length * 3;
  if (routeIntent === 'danger' && enemy.possibleIntents.some(intent => intent.type === 'ATTACK')) score += 2;
  if (routeIntent === 'setup' && enemy.possibleIntents.some(intent => intent.type === 'DEBUFF' || intent.type === 'SPECIAL')) score += 1.5;
  if (routeIntent === 'side' && enemyTags.some(tag => ['tracking', 'surveillance', 'deception'].includes(tag))) score += 2;
  if (tags.some(tag => ['vehicles', 'outside help', 'escape'].includes(tag)) && enemyTags.some(tag => ['vehicles', 'police', 'tracking'].includes(tag))) score += 2;

  return score;
};

const selectEnemiesForRoute = (pool: Enemy[], choice?: RoomChoice, floorLevel = 1) => {
  const sorted = [...pool]
    .map(enemy => ({ enemy, score: scoreEnemyForRoute(enemy, choice) }))
    .sort((a, b) => b.score - a.score);
  const routeIntent = choice?.routeIntent;
  const twoEnemyChance = routeIntent === 'danger'
    ? 0.62
    : routeIntent === 'side'
      ? 0.22
      : 0.34 + floorLevel * 0.04;
  const isElite = choice?.encounterType === EncounterType.ELITE;
  const numEnemies = isElite ? Math.min(2, sorted.length) : Math.random() < Math.min(0.75, twoEnemyChance) ? 2 : 1;

  return sorted.slice(0, numEnemies).map(({ enemy }, index) => {
    const combatEnemy = cloneEnemyForCombat(enemy);
    if (isElite) {
      const healthBonus = 12 + floorLevel * 8 + index * 4;
      combatEnemy.stats.maxHealth += healthBonus;
      combatEnemy.stats.currentHealth += healthBonus;
      combatEnemy.statusEffects = {
        ...combatEnemy.statusEffects,
        strength: (combatEnemy.statusEffects?.strength || 0) + Math.max(1, Math.floor(floorLevel / 2)),
      };
      combatEnemy.possibleIntents = [
        ...combatEnemy.possibleIntents,
        {
          type: 'SPECIAL',
          value: 8 + floorLevel * 2,
          description: 'Elite pressure: deal damage and apply 1 Vulnerable.',
        },
      ];
    }
    return {
      ...combatEnemy,
      id: `${enemy.id}_${Date.now()}_${Math.random()}`,
    };
  });
};

const applyBossIdentity = (boss: Enemy, floorLevel: number): Enemy => {
  const updatedBoss = cloneEnemyForCombat(boss);

  switch (floorLevel) {
    case 1:
      updatedBoss.stats.block += 10;
      updatedBoss.possibleIntents = [
        ...updatedBoss.possibleIntents,
        { type: 'DEFEND', value: 16, description: 'Lockdown Barrier: gain heavy Block before attacking.' },
      ];
      break;
    case 2:
      updatedBoss.statusEffects = {
        ...updatedBoss.statusEffects,
        strength: (updatedBoss.statusEffects?.strength || 0) + 1,
        dexterity: (updatedBoss.statusEffects?.dexterity || 0) + 1,
      };
      updatedBoss.possibleIntents = [
        ...updatedBoss.possibleIntents,
        { type: 'BUFF', value: 2, description: 'Command Protocol: gain Strength and escalate.' },
      ];
      break;
    case 3:
      updatedBoss.statusEffects = {
        ...updatedBoss.statusEffects,
        strength: (updatedBoss.statusEffects?.strength || 0) + 2,
      };
      updatedBoss.possibleIntents = [
        ...updatedBoss.possibleIntents,
        { type: 'DEBUFF', value: 2, description: 'Suppression Order: apply Weak and keep pressure.' },
      ];
      break;
    case 4:
      updatedBoss.stats.block += 18;
      updatedBoss.statusEffects = {
        ...updatedBoss.statusEffects,
        strength: (updatedBoss.statusEffects?.strength || 0) + 2,
      };
      updatedBoss.possibleIntents = [
        ...updatedBoss.possibleIntents,
        { type: 'SPECIAL', value: 18, description: 'Last Detail: heavy attack and tactical debuff.' },
      ];
      break;
  }

  return updatedBoss;
};

const applyBossApproach = (boss: Enemy, routeIntent?: RoomChoice['routeIntent'], floorLevel = 1): Enemy => {
  const preparedBoss = applyBossIdentity(boss, floorLevel);
  const bossHealthBonus = floorLevel * 8;
  preparedBoss.stats.maxHealth += bossHealthBonus;
  preparedBoss.stats.currentHealth += bossHealthBonus;
  preparedBoss.statusEffects = {
    ...preparedBoss.statusEffects,
    strength: (preparedBoss.statusEffects?.strength || 0) + Math.max(1, Math.floor(floorLevel / 2)),
  };

  if (routeIntent === 'setup') {
    const reducedHealth = Math.max(1, Math.floor(preparedBoss.stats.maxHealth * 0.9));
    preparedBoss.stats.maxHealth = reducedHealth;
    preparedBoss.stats.currentHealth = reducedHealth;
    preparedBoss.statusEffects = {
      ...preparedBoss.statusEffects,
      weak: (preparedBoss.statusEffects?.weak || 0) + 2,
      vulnerable: (preparedBoss.statusEffects?.vulnerable || 0) + 1,
    };
  }

  if (routeIntent === 'side') {
    preparedBoss.statusEffects = {
      ...preparedBoss.statusEffects,
      vulnerable: (preparedBoss.statusEffects?.vulnerable || 0) + 2,
    };
  }

  return preparedBoss;
};

const getCombatIntro = (choice: RoomChoice | undefined, enemyPool: Enemy[]) => {
  const enemyNames = enemyPool.map(enemy => enemy.name).join(enemyPool.length > 1 ? ' and ' : '');
  const choiceText = choice?.description || 'your route';
  const routeHint = choice?.routeHint || choice?.flavorText;
  const context = routeHint ? `${routeHint} ` : '';

  if (choice?.encounterType === EncounterType.ELITE) {
    return `${context}You choose the dangerous route. ${enemyNames} stands between you and a better reward.`;
  }

  if (choice?.encounterType === EncounterType.BOSS) {
    if (choice.routeIntent === 'setup') {
      return `${context}Your trap fires before the fight starts, weakening ${enemyNames}'s position.`;
    }
    if (choice.routeIntent === 'side') {
      return `${context}You reach ${enemyNames}'s blind spot and catch them Vulnerable before the confrontation begins.`;
    }
    return `${context}The route narrows into a confrontation with ${enemyNames}.`;
  }

  return `${context}You follow through on "${choiceText}", but the situation shifts: ${enemyNames} cuts across your path and turns this route into a fight.`;
};

const statusGlossary = [
  { name: 'Poison', detail: 'Takes damage at start of turn, then drops by 1.' },
  { name: 'Bleed', detail: 'Takes damage at start of turn, then drops by 1.' },
  { name: 'Weak', detail: 'Outgoing attack damage is reduced.' },
  { name: 'Vulnerable', detail: 'Incoming attack damage is increased.' },
];

const CombatView: React.FC<CombatViewProps> = ({ onVictory, onDefeat }) => {
  const {
    currentCharacter,
    hand,
    drawCard,
    playCard,
    discardHand,
    discardRandomFromHand,
    exhaustRandomFromHand,
    addCardToHand,
    upgradeRandomCardInHand,
    initializeDrawPile,
    takeDamage,
    gainBlock,
    gainEnergy,
    resetEnergy,
    currentFloor,
    currentRoom,
    selectedChoice,
    consumables,
    runModifier,
    useConsumable: consumeConsumable,
    activeGameStateFlags,
    relics,
    applyStrength,
    applyDexterity,
    applyWeak,
    applyVulnerable,
    applyBleed,
    applyPoison,
    healCharacter,
    gainGold,
    decayPlayerTemporaryStatuses,
    recordCardPlayed,
    recordDamageDealt,
    recordEnemyDefeated,
  } = useGameStore();

  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [selectedEnemy, setSelectedEnemy] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [combatLog, setCombatLog] = useState<string[]>([]);
  const [turnPhase, setTurnPhase] = useState<'player' | 'enemy'>('player');
  const [combatEnded, setCombatEnded] = useState(false);
  const [showVictory, setShowVictory] = useState(false);
  const [combatEffect, setCombatEffect] = useState<CombatEffectCue | null>(null);
  const [combatIntro, setCombatIntro] = useState('');
  const [combatPowers, setCombatPowers] = useState<CombatPowers>({
    blockPerTurn: 0,
    drawPerTurn: 0,
    healPerTurn: 0,
    poisonOnAttack: 0,
    damageReduction: 0,
    intangiblePerTurn: 0,
    retainCards: 0,
    scryPerTurn: 0,
    addRandomCardPerTurn: 0,
    addRandomSkillPerTurn: 0,
    upgradeRandomPerTurn: 0,
    hpLossPerTurn: 0,
    doubleHeal: false,
    healOnKill: 0,
    strengthOnKill: 0,
    strengthWhenLowHp: 0,
  });
  const [temporaryStrengthLoss, setTemporaryStrengthLoss] = useState(0);
  const [, setPrisonShankUsed] = useState(false);
  const [cardsPlayedThisTurn, setCardsPlayedThisTurn] = useState(0);
  const [skillPlayedThisTurn, setSkillPlayedThisTurn] = useState(false);
  const [playerIntangible, setPlayerIntangible] = useState(0);
  const [bonusDrawNextTurn, setBonusDrawNextTurn] = useState(0);
  const defeatedEnemyIds = useRef(new Set<string>());
  const enemiesRef = useRef<Enemy[]>([]);
  const isResolvingCardRef = useRef(false);
  const firstAttackRelicUsedRef = useRef(false);
  const cardsPlayedThisTurnRef = useRef(0);
  const skillPlayedThisTurnRef = useRef(false);
  const floorLevel = currentFloor?.level || 1;
  const floorBriefing = floorBriefings[floorLevel] || floorBriefings[1];
  const sceneBackground = floorBackgrounds[floorLevel] || floorBackgrounds[1];
  const isBossFight = selectedChoice?.encounterType === EncounterType.BOSS;
  const isEliteFight = selectedChoice?.encounterType === EncounterType.ELITE;
  const selectedTarget = enemies.find(enemy => enemy.id === selectedEnemy && enemy.stats.currentHealth > 0)
    || enemies.find(enemy => enemy.stats.currentHealth > 0);
  const routeContext = selectedChoice?.routeHint || selectedChoice?.flavorText || selectedChoice?.description || floorBriefing.objective;
  const targetingPrompt = selectedCard && cardNeedsEnemyTarget(selectedCard)
    ? `Choose a target for ${selectedCard.name}.`
    : 'Click an enemy to inspect it, or select an attack card first.';

  const getEffectValue = (value: Card['effects'][number]['value']) =>
    typeof value === 'number' ? value : 0;

  const addToLog = useCallback((message: string) => {
    setCombatLog(prev => [message, ...prev].slice(0, 10));
  }, []);

  const updateEnemies = useCallback((updater: Enemy[] | ((currentEnemies: Enemy[]) => Enemy[])) => {
    const nextEnemies = typeof updater === 'function'
      ? updater(enemiesRef.current)
      : updater;
    enemiesRef.current = nextEnemies;
    setEnemies(nextEnemies);
  }, []);

  const hasRelic = useCallback((relicId: string) =>
    relics?.some(relic => relic.id === relicId) || false,
  [relics]);

  const hasRunFlag = useCallback((flag: string) =>
    activeGameStateFlags?.includes(flag) || false,
  [activeGameStateFlags]);

  const createTemporaryCard = (name: string): Card | undefined => {
    const template = allCards.find(card => card.name.toLowerCase() === name.toLowerCase());
    if (!template) return undefined;
    return {
      ...template,
      id: `${template.id}-temp-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };
  };

  const createRandomTemporaryCard = (type?: CardType): Card | undefined => {
    const pool = allCards.filter(card => !type || card.type === type);
    const template = pool[Math.floor(Math.random() * pool.length)];
    if (!template) return undefined;

    return {
      ...template,
      id: `${template.id}-random-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };
  };

  const chooseCardsToRetain = (cards: Card[], count: number) =>
    [...cards]
      .sort((a, b) => (b.energyCost || 0) - (a.energyCost || 0) || b.rarity.localeCompare(a.rarity))
      .slice(0, count)
      .map(card => card.id);

  const healInCombat = (amount: number) => {
    const finalAmount = combatPowers.doubleHeal && amount > 0 ? amount * 2 : amount;
    healCharacter(finalAmount);
    return finalAmount;
  };

  const getCardPlayBlockReason = (card: Card) => {
    if (card.name === 'Surprise Attack' && !skillPlayedThisTurnRef.current) {
      return 'Play a Skill first.';
    }
    if (card.name === 'Backstab' && cardsPlayedThisTurnRef.current > 0) {
      return 'Must be the first card this turn.';
    }
    return null;
  };

  const resolveEnemyDefeatRewards = (enemy: Enemy) => {
    if (defeatedEnemyIds.current.has(enemy.id)) return;

    defeatedEnemyIds.current.add(enemy.id);
    recordEnemyDefeated(enemy.name, selectedChoice?.encounterType === EncounterType.BOSS);

    if (combatPowers.strengthOnKill > 0) {
      applyStrength(combatPowers.strengthOnKill);
      addToLog(`${enemy.name} falls. You gain ${combatPowers.strengthOnKill} Strength.`);
    }
    if (combatPowers.healOnKill > 0) {
      const healed = healInCombat(combatPowers.healOnKill);
      addToLog(`${enemy.name} falls. You recover ${healed} HP.`);
    }
  };

  const getGenericStatusForCard = (card: Card): keyof NonNullable<Enemy['statusEffects']> => {
    const description = card.description.toLowerCase();

    if (description.includes('weak')) return 'weak';
    if (description.includes('poison')) return 'poison';
    if (description.includes('bleed')) return 'bleed';
    return 'vulnerable';
  };

  const getStatusLabel = (status: keyof NonNullable<Enemy['statusEffects']>) => {
    switch (status) {
      case 'weak':
        return 'Weak';
      case 'poison':
        return 'Poison';
      case 'bleed':
        return 'Bleed';
      case 'vulnerable':
        return 'Vulnerable';
      case 'strength':
        return 'Strength';
      case 'dexterity':
        return 'Dexterity';
      case 'energyNextTurn':
        return 'Energy';
      default:
        return 'Status';
    }
  };

  const updateEnemyStatus = (enemy: Enemy, status: keyof NonNullable<Enemy['statusEffects']>, amount: number): Enemy => ({
    ...enemy,
    statusEffects: {
      strength: enemy.statusEffects?.strength || 0,
      dexterity: enemy.statusEffects?.dexterity || 0,
      weak: enemy.statusEffects?.weak || 0,
      vulnerable: enemy.statusEffects?.vulnerable || 0,
      bleed: enemy.statusEffects?.bleed || 0,
      poison: enemy.statusEffects?.poison || 0,
      [status]: Math.max(0, (enemy.statusEffects?.[status] || 0) + amount),
    },
  });

  const getFirstAttackRelicBonus = () => {
    if (firstAttackRelicUsedRef.current) return 0;
    return (hasRelic('prison_shank') ? 3 : 0) + (hasRelic('sharpened_spoon') ? 3 : 0);
  };

  const calculateCardDamage = (baseDamage: number, target: Enemy, card?: Card) => {
    const strength = currentCharacter?.statusEffects?.strength || 0;
    const weakMultiplier = (currentCharacter?.statusEffects?.weak || 0) > 0 ? 0.75 : 1;
    const vulnerableBonus = (target.statusEffects?.vulnerable || 0) > 0 ? 1.5 : 1;
    const attackBonus = card?.type === CardType.ATTACK && hasRelic('reinforced_shanks') ? 2 : 0;
    const intangibleBonus = card?.name === 'Silent Strike' && playerIntangible > 0 ? 4 : 0;
    return Math.max(0, Math.floor((baseDamage + strength + attackBonus + intangibleBonus) * weakMultiplier * vulnerableBonus));
  };

  const applyDamageToEnemy = (enemy: Enemy, damage: number) => {
    const remainingBlock = Math.max(0, enemy.stats.block - damage);
    const healthDamage = Math.max(0, damage - enemy.stats.block);
    return {
      updatedEnemy: {
        ...enemy,
        stats: {
          ...enemy.stats,
          block: remainingBlock,
          currentHealth: Math.max(0, enemy.stats.currentHealth - healthDamage),
        },
      },
      healthDamage,
    };
  };

  const applyEnemyStatusTicks = (enemyList: Enemy[]) =>
    enemyList.map(enemy => {
      const poison = enemy.statusEffects?.poison || 0;
      const bleed = enemy.statusEffects?.bleed || 0;
      const damage = poison + bleed;
      if (enemy.stats.currentHealth <= 0 || damage <= 0) return enemy;
      const healthDamage = Math.min(enemy.stats.currentHealth, damage);

      const damageSources = [
        poison > 0 ? `${poison} poison` : null,
        bleed > 0 ? `${bleed} bleed` : null,
      ].filter(Boolean).join(' and ');
      addToLog(`Start of enemy turn: ${enemy.name} suffers ${damage} damage from ${damageSources}.`);
      triggerCombatEffect({
        type: 'debuff',
        text: `-${healthDamage} status`,
        targetId: enemy.id,
        targetSide: 'enemy',
      });
      recordDamageDealt(healthDamage);
      const updatedEnemy = {
        ...enemy,
        stats: {
          ...enemy.stats,
          currentHealth: Math.max(0, enemy.stats.currentHealth - damage),
        },
        statusEffects: {
          strength: enemy.statusEffects?.strength || 0,
          dexterity: enemy.statusEffects?.dexterity || 0,
          weak: enemy.statusEffects?.weak || 0,
          vulnerable: enemy.statusEffects?.vulnerable || 0,
          poison: Math.max(0, poison - 1),
          bleed: Math.max(0, bleed - 1),
        },
      };
      if (updatedEnemy.stats.currentHealth <= 0) {
        resolveEnemyDefeatRewards(updatedEnemy);
      }
      return updatedEnemy;
    });

  const takeCombatDamage = useCallback((damage: number) => {
    const finalDamage = playerIntangible > 0 ? Math.min(1, damage) : damage;
    takeDamage(finalDamage);

    const currentBlock = currentCharacter?.stats.block || 0;
    const projectedHealth = Math.max(0, (currentCharacter?.stats.currentHealth || 0) - Math.max(0, finalDamage - currentBlock));
    const healthPercent = projectedHealth / Math.max(1, currentCharacter?.stats.maxHealth || 1);
    if (hasRelic('medical_supplies') && healthPercent < 0.25 && Math.random() < 0.2) {
      healCharacter(10);
      addToLog('Medical Supplies trigger emergency healing for 10 HP.');
    }
    return finalDamage;
  }, [addToLog, currentCharacter, hasRelic, healCharacter, playerIntangible, takeDamage]);

  const getIntentTextAmount = (description: string | undefined, keyword: string) => {
    if (!description) return 0;
    const match = description.toLowerCase().match(new RegExp(`(\\d+)\\s+${keyword}`));
    return match ? Number(match[1]) : 0;
  };

  const applyPlayerIntentStatuses = (description: string | undefined) => {
    const bleed = getIntentTextAmount(description, 'bleed');
    const poison = getIntentTextAmount(description, 'poison');
    const weak = getIntentTextAmount(description, 'weak');
    const vulnerable = getIntentTextAmount(description, 'vulnerable');
    const applied: string[] = [];

    if (bleed > 0) {
      applyBleed(bleed);
      applied.push(`${bleed} Bleed`);
    }
    if (poison > 0) {
      applyPoison(poison);
      applied.push(`${poison} Poison`);
    }
    if (weak > 0) {
      applyWeak(weak);
      applied.push(`${weak} Weak`);
    }
    if (vulnerable > 0) {
      applyVulnerable(vulnerable);
      applied.push(`${vulnerable} Vulnerable`);
    }

    if (applied.length > 0) {
      addToLog(`Status applied: ${applied.join(', ')}.`);
      triggerCombatEffect({ type: 'debuff', text: applied[0], targetSide: 'player' });
    }
  };

  const getEnemyRole = (enemy: Enemy) => {
    const intentText = enemy.possibleIntents.map(intent => intent.description || intent.type).join(' ').toLowerCase();
    if (intentText.includes('bleed') || intentText.includes('poison')) return 'Attrition';
    if (intentText.includes('vulnerable') || intentText.includes('weak')) return 'Control';
    if (intentText.includes('block') || enemy.possibleIntents.some(intent => intent.type === 'DEFEND')) return 'Defender';
    if (intentText.includes('strength') || enemy.possibleIntents.some(intent => intent.type === 'BUFF')) return 'Scaler';
    return 'Bruiser';
  };

  const tickPlayerDamagingStatuses = () => {
    const statusEffects = useGameStore.getState().currentCharacter?.statusEffects;
    const poison = statusEffects?.poison || 0;
    const bleed = statusEffects?.bleed || 0;
    const damage = poison + bleed;
    if (damage <= 0) return;

    const sources = [
      poison > 0 ? `${poison} Poison` : null,
      bleed > 0 ? `${bleed} Bleed` : null,
    ].filter(Boolean).join(' and ');

    const finalDamage = takeCombatDamage(damage);
    addToLog(`Start of your turn: ${sources} deal ${finalDamage} status damage.`);
    triggerCombatEffect({ type: 'debuff', text: `-${finalDamage} status`, targetSide: 'player' });
    applyPoison(-1);
    applyBleed(-1);
  };

  // Initialize combat
  useLayoutEffect(() => {
    const isBoss = selectedChoice?.encounterType === EncounterType.BOSS;
    const floorLevel = currentFloor?.level || 1;
    firstAttackRelicUsedRef.current = false;
    setPrisonShankUsed(false);
    
    let enemyPool: Enemy[] = [];
    
    if (isBoss) {
      switch (floorLevel) {
        case 1: enemyPool = [applyBossApproach(floorOneBoss, selectedChoice?.routeIntent, floorLevel)]; break;
        case 2: enemyPool = [applyBossApproach(floorTwoBoss, selectedChoice?.routeIntent, floorLevel)]; break;
        case 3: enemyPool = [applyBossApproach(floorThreeBoss, selectedChoice?.routeIntent, floorLevel)]; break;
        case 4: enemyPool = [applyBossApproach(floorFourBoss, selectedChoice?.routeIntent, floorLevel)]; break;
        default: enemyPool = [applyBossApproach(floorOneBoss, selectedChoice?.routeIntent, floorLevel)];
      }
    } else {
      switch (floorLevel) {
        case 1: enemyPool = floorOneEnemies; break;
        case 2: enemyPool = floorTwoEnemies; break;
        case 3: enemyPool = floorThreeEnemies; break;
        case 4: enemyPool = floorFourEnemies; break;
        default: enemyPool = floorOneEnemies;
      }
      enemyPool = selectEnemiesForRoute(enemyPool, selectedChoice, floorLevel);
    }
    if (isEliteFight) {
      addToLog('Elite route: enemies enter with extra health, Strength, and a stronger intent mix.');
      triggerCombatEffect({ type: 'enemy', text: 'Elite Fight', targetSide: 'stage' });
    }
    const intro = getCombatIntro(selectedChoice, enemyPool);
    setCombatIntro(intro);
    initializeDrawPile();
    resetEnergy();
    let openingDraw = 5;
    if (runModifier) {
      addToLog(runModifier.combatLog);
      if (runModifier.id === 'lockdown') {
        enemyPool = enemyPool.map(enemy => ({
          ...enemy,
          stats: {
            ...enemy.stats,
            block: enemy.stats.block + 5 + floorLevel,
          },
        }));
      }
      if (runModifier.id === 'riot_night') {
        applyStrength(1);
        enemyPool = enemyPool.map(enemy => updateEnemyStatus(enemy, 'strength', 1));
      }
      if (runModifier.id === 'power_failure') {
        openingDraw += 1;
      }
      if (runModifier.id === 'k9_sweep' && (isEliteFight || selectedChoice?.routeIntent === 'danger')) {
        enemyPool = enemyPool.map(enemy => updateEnemyStatus(enemy, 'strength', 1));
      }
    }
    if (hasRunFlag('doors_jammed') && !isBoss && enemyPool.length > 0) {
      enemyPool = enemyPool.map((enemy, index) => index === 0
        ? updateEnemyStatus(updateEnemyStatus(enemy, 'weak', 1), 'vulnerable', 1)
        : enemy
      );
      addToLog('Your jammed door delays the response: the lead enemy starts Weak and Vulnerable.');
    }
    if (hasRunFlag('secret_passage_discovery')) {
      gainBlock(4 + floorLevel);
      addToLog(`Secret passage knowledge gives you ${4 + floorLevel} opening Block.`);
    }
    if (hasRunFlag('encrypted_message_decoded')) {
      gainEnergy(1);
      addToLog('Decoded security timing grants +1 opening Energy.');
    }
    if (hasRunFlag('ancient_ritual_completed')) {
      openingDraw += 1;
      addToLog('The ritual vision sharpens your first turn: draw 1 extra card.');
    }
    if (hasRunFlag('project_rebirth_discovery')) {
      takeDamage(2);
      applyStrength(1);
      addToLog('Project Rebirth knowledge surges painfully: +1 Strength, -2 HP.');
    }
    if (!isBoss && enemyPool.length > 0) {
      switch (selectedChoice?.routeIntent) {
        case 'setup':
          enemyPool = enemyPool.map((enemy, index) => index === 0
            ? updateEnemyStatus(enemy, 'weak', 1)
            : enemy
          );
          gainBlock(2 + floorLevel);
          addToLog(`Setup route advantage: the lead enemy starts Weak and you gain ${2 + floorLevel} opening Block.`);
          break;
        case 'side':
          openingDraw += 1;
          gainBlock(2);
          addToLog('Side route advantage: you enter from a better angle, drawing 1 extra card and gaining 2 Block.');
          break;
        case 'danger':
          enemyPool = enemyPool.map((enemy, index) => index === 0
            ? updateEnemyStatus(enemy, 'vulnerable', 1)
            : enemy
          );
          applyStrength(1);
          addToLog('Danger route advantage: the violent entry gives +1 Strength and leaves the lead enemy Vulnerable.');
          break;
        case 'forward':
          gainEnergy(1);
          addToLog('Forward route advantage: your momentum grants +1 opening Energy.');
          break;
      }
    }
    if (isBoss) {
      addToLog(`${enemyPool[0]?.name || 'The boss'} is braced for the gate fight: extra health and Strength.`);
      const identityText: Record<number, string> = {
        1: 'Boss mechanic: Lockdown Barrier gives the Block Warden 10 opening Block.',
        2: 'Boss mechanic: Command Protocols give the Warden Strength and Dexterity.',
        3: 'Boss mechanic: Yard Suppression starts the response chief with extra Strength.',
        4: 'Boss mechanic: Last Detail starts with heavy Block and extra Strength.',
      };
      addToLog(identityText[floorLevel] || 'Boss mechanic: the floor commander enters prepared.');
      if (selectedChoice?.routeIntent === 'setup') {
        addToLog('Trap route advantage: boss starts at 90% health with 2 Weak and 1 Vulnerable.');
        triggerCombatEffect({ type: 'debuff', text: 'Trap sprung', targetSide: 'stage' });
      }
    }
    if (hasRelic('contraband_radio')) {
      openingDraw += 1;
      addToLog('Contraband Radio draws an extra card.');
    }
    if (hasRelic('stolen_kevlar')) {
      gainBlock(5);
      addToLog('Stolen Kevlar grants 5 Block.');
    }
    if (hasRelic('lockpick_set')) {
      gainEnergy(1);
      addToLog('Lockpick Set grants +1 Energy for this opening turn.');
    }
    if (hasRelic('elite_medallion')) {
      applyStrength(1);
      addToLog('Elite Medallion grants +1 Strength.');
    }
    const firstAttackBonus = getFirstAttackRelicBonus();
    if (firstAttackBonus > 0) {
      const sources = [
        hasRelic('prison_shank') ? 'Prison Shank' : null,
        hasRelic('sharpened_spoon') ? 'Sharpened Spoon' : null,
      ].filter(Boolean).join(' and ');
      addToLog(`${sources} readies +${firstAttackBonus} damage for your first Attack.`);
    }
    if (hasRelic('concealed_blade') && !isBoss && enemyPool.length > 0 && Math.random() < 0.05) {
      enemyPool[0] = {
        ...enemyPool[0],
        stats: {
          ...enemyPool[0].stats,
          currentHealth: 0,
        },
      };
      addToLog(`Concealed Blade removes ${enemyPool[0].name} before the fight begins.`);
    }
    updateEnemies(enemyPool);
    if (hasRelic('experimental_serum')) {
      takeDamage(5);
      applyStrength(3);
      addToLog('Experimental Serum surges: +3 Strength, -5 HP.');
    }
    if (hasRelic('outside_contact')) {
      gainBlock(10);
      applyStrength(2);
      addToLog('Outside Contact provides support: +2 Strength and 10 Block.');
    }
    drawCard(openingDraw);
    if (hasRelic('contraband_satchel')) {
      window.setTimeout(() => {
        const upgraded = upgradeRandomCardInHand();
        if (upgraded) addToLog(`Contraband Satchel upgrades ${upgraded.name} for this fight.`);
      }, 0);
    }
    addToLog(intro);
  }, []);

  const triggerCombatEffect = useCallback((cue: Omit<CombatEffectCue, 'id'>) => {
    const id = Date.now() + Math.random();
    setCombatEffect({ ...cue, id });
    window.setTimeout(() => {
      setCombatEffect(current => current?.id === id ? null : current);
    }, 760);
  }, []);

  const handleUseConsumable = useCallback((consumable: Consumable) => {
    if (turnPhase !== 'player' || combatEnded) return;
    const target = selectedTarget;
    if (['DAMAGE', 'VULNERABLE'].includes(consumable.effectType) && !target) {
      addToLog(`${consumable.name} needs a target.`);
      triggerCombatEffect({ type: 'debuff', text: 'No Target', targetSide: 'stage' });
      return;
    }
    const used = consumeConsumable(consumable.id);
    if (!used) return;

    switch (used.effectType) {
      case 'DAMAGE': {
        updateEnemies(prev => prev.map(enemy => {
          if (enemy.id !== target.id) return enemy;
          const blockAbsorb = Math.min(enemy.stats.block, used.value);
          const damageToHealth = Math.max(0, used.value - blockAbsorb);
          return {
            ...enemy,
            stats: {
              ...enemy.stats,
              block: Math.max(0, enemy.stats.block - blockAbsorb),
              currentHealth: Math.max(0, enemy.stats.currentHealth - damageToHealth),
            },
          };
        }));
        addToLog(`${used.name} hits ${target.name} for ${used.value}.`);
        triggerCombatEffect({ type: 'damage', text: `-${used.value}`, targetSide: 'enemy', targetId: target.id });
        break;
      }
      case 'BLOCK':
        gainBlock(used.value);
        addToLog(`${used.name} grants ${used.value} Block.`);
        triggerCombatEffect({ type: 'block', text: `+${used.value} Block`, targetSide: 'player' });
        break;
      case 'ENERGY':
        gainEnergy(used.value);
        addToLog(`${used.name} grants ${used.value} Energy.`);
        triggerCombatEffect({ type: 'buff', text: `+${used.value} Energy`, targetSide: 'player' });
        break;
      case 'HEAL':
        healCharacter(used.value);
        addToLog(`${used.name} restores ${used.value} HP.`);
        triggerCombatEffect({ type: 'buff', text: `+${used.value} HP`, targetSide: 'player' });
        break;
      case 'WEAK_ALL':
        updateEnemies(prev => prev.map(enemy => (
          enemy.stats.currentHealth > 0 ? updateEnemyStatus(enemy, 'weak', used.value) : enemy
        )));
        addToLog(`${used.name} applies ${used.value} Weak to all enemies.`);
        triggerCombatEffect({ type: 'debuff', text: 'Weak All', targetSide: 'stage' });
        break;
      case 'VULNERABLE': {
        updateEnemies(prev => prev.map(enemy => (
          enemy.id === target.id ? updateEnemyStatus(enemy, 'vulnerable', used.value) : enemy
        )));
        addToLog(`${used.name} applies ${used.value} Vulnerable to ${target.name}.`);
        triggerCombatEffect({ type: 'debuff', text: 'Vulnerable', targetSide: 'enemy', targetId: target.id });
        break;
      }
      case 'DRAW':
        drawCard(used.value);
        addToLog(`${used.name} draws ${used.value} cards.`);
        triggerCombatEffect({ type: 'buff', text: `Draw ${used.value}`, targetSide: 'player' });
        break;
    }
  }, [addToLog, combatEnded, consumeConsumable, drawCard, gainBlock, gainEnergy, healCharacter, selectedTarget, triggerCombatEffect, turnPhase, updateEnemies]);

  // Check victory/defeat conditions
  useEffect(() => {
    if (combatEnded) return;
    
    // Check if all enemies are defeated
    const allDefeated = enemies.length > 0 && enemies.every(e => e.stats.currentHealth <= 0);
    if (allDefeated) {
      enemies.forEach(enemy => resolveEnemyDefeatRewards(enemy));
      setCombatEnded(true);
      setShowVictory(true);
      triggerCombatEffect({ type: 'victory', text: 'Route Clear', targetSide: 'stage' });
      addToLog('Victory!');
      if (hasRelic('lucky_coin')) {
        gainGold(1);
        addToLog('Lucky Coin finds 1 extra gold.');
      }
      if (hasRelic('skeleton_key') && Math.random() < 0.1) {
        const bonusGold = Math.floor(Math.random() * 15) + 5;
        gainGold(bonusGold);
        addToLog(`Skeleton Key finds ${bonusGold} hidden gold.`);
      }
      if (hasRelic('wardens_key') && isEliteFight) {
        healCharacter(15);
        addToLog('Warden\'s Key restores 15 HP after the elite fight.');
      }
      setTimeout(() => {
        onVictory();
      }, 2000);
      return;
    }
    
    // Check if player is defeated
    if (currentCharacter && currentCharacter.stats.currentHealth <= 0) {
      setCombatEnded(true);
      addToLog('Defeat...');
      setTimeout(() => {
        onDefeat();
      }, 2000);
    }
  }, [enemies, currentCharacter, combatEnded, onVictory, onDefeat, addToLog]);

  // Handle playing a card
  const handlePlayCard = (card: Card) => {
    if (turnPhase !== 'player' || combatEnded || isResolvingCardRef.current) return;
    const energyCost = card.energyCost || 0;
    if (!currentCharacter || energyCost > currentCharacter.stats.energy) return;
    const blockedReason = getCardPlayBlockReason(card);
    if (blockedReason) {
      addToLog(`${card.name}: ${blockedReason}`);
      triggerCombatEffect({ type: 'debuff', text: 'Condition unmet', targetSide: 'stage' });
      return;
    }
    
    // Determine target
    const targetId = cardNeedsEnemyTarget(card) ? selectedEnemy : undefined;
    
    if (cardNeedsEnemyTarget(card) && !targetId) {
      if (enemies.length === 1) {
        executeCard(card, enemies[0].id);
      } else {
        setSelectedCard(card);
        addToLog(`Select a target for ${card.name}.`);
        triggerCombatEffect({ type: 'buff', text: 'Select Target', targetSide: 'stage' });
      }
      return;
    }
    
    executeCard(card, targetId || undefined);
  };

  const executeCard = (card: Card, targetId?: string) => {
    if (isResolvingCardRef.current) return;

    const liveState = useGameStore.getState();
    const liveCard = liveState.hand.find(handCard => handCard.id === card.id);
    if (!liveCard) {
      setSelectedCard(null);
      setSelectedEnemy(null);
      return;
    }

    const energyCost = liveCard.energyCost || 0;
    if (!liveState.currentCharacter || energyCost > liveState.currentCharacter.stats.energy) {
      addToLog(`${liveCard.name}: not enough energy.`);
      triggerCombatEffect({ type: 'debuff', text: 'No Energy', targetSide: 'stage' });
      setSelectedCard(null);
      return;
    }

    const blockedReason = getCardPlayBlockReason(liveCard);
    if (blockedReason) {
      addToLog(`${liveCard.name}: ${blockedReason}`);
      triggerCombatEffect({ type: 'debuff', text: 'Condition unmet', targetSide: 'stage' });
      return;
    }

    isResolvingCardRef.current = true;
    const cardPlayed = playCard(liveCard.id, targetId);
    if (!cardPlayed) {
      isResolvingCardRef.current = false;
      addToLog(`${liveCard.name} fizzles before it resolves.`);
      triggerCombatEffect({ type: 'debuff', text: 'Card Gone', targetSide: 'stage' });
      setSelectedCard(null);
      setSelectedEnemy(null);
      return;
    }

    const resolvedCard = liveCard;
    recordCardPlayed(resolvedCard.name);
    let effectCue: Omit<CombatEffectCue, 'id'> | null = null;
    let firstAttackBonusForCard = resolvedCard.type === CardType.ATTACK ? getFirstAttackRelicBonus() : 0;
    const consumeFirstAttackBonus = () => {
      const bonus = firstAttackBonusForCard;
      if (bonus > 0) {
        firstAttackBonusForCard = 0;
        firstAttackRelicUsedRef.current = true;
        setPrisonShankUsed(true);
        const sources = [
          hasRelic('prison_shank') ? 'Prison Shank' : null,
          hasRelic('sharpened_spoon') ? 'Sharpened Spoon' : null,
        ].filter(Boolean).join(' and ');
        addToLog(`${sources} add ${bonus} damage to your first Attack.`);
      }
      return bonus;
    };
    
    // Apply card effects to enemies
    resolvedCard.effects.forEach(effect => {
      if ((effect.target === 'ENEMY' || effect.type === 'CONDITIONAL_DAMAGE' || effect.type === 'DAMAGE_EQUAL_TO_BLOCK' || effect.type === 'DAMAGE_PER_BLEED' || effect.type === 'DAMAGE_PER_POISON') && targetId) {
        updateEnemies(prev => prev.map(enemy => {
          if (enemy.id !== targetId) return enemy;
          
          let newEnemy = { ...enemy };
          
          switch (effect.type) {
            case 'DAMAGE':
              const wasAlive = enemy.stats.currentHealth > 0;
              const effectValue = getEffectValue(effect.value);
              const damage = calculateCardDamage(effectValue + consumeFirstAttackBonus(), newEnemy, resolvedCard);
              const { updatedEnemy, healthDamage } = applyDamageToEnemy(newEnemy, damage);
              newEnemy = updatedEnemy;
              recordDamageDealt(healthDamage);
              if (resolvedCard.type === CardType.ATTACK && combatPowers.poisonOnAttack > 0) {
                newEnemy = updateEnemyStatus(newEnemy, 'poison', combatPowers.poisonOnAttack);
              }
              addToLog(`${resolvedCard.name} deals ${damage} damage${healthDamage < damage ? ` (${damage - healthDamage} blocked)` : ''}!`);
              effectCue = {
                type: 'damage',
                text: healthDamage > 0 ? `-${healthDamage}` : 'Blocked',
                targetId,
                targetSide: 'enemy',
              };
              if (wasAlive && newEnemy.stats.currentHealth <= 0) {
                resolveEnemyDefeatRewards(newEnemy);
              }
              break;
            case 'DAMAGE_EQUAL_TO_BLOCK':
              const blockTargetWasAlive = enemy.stats.currentHealth > 0;
              const blockDamage = Math.max(0, (currentCharacter?.stats.block || 0) * Math.max(1, getEffectValue(effect.value))) + consumeFirstAttackBonus();
              const blockHit = applyDamageToEnemy(newEnemy, calculateCardDamage(blockDamage, newEnemy, resolvedCard));
              newEnemy = blockHit.updatedEnemy;
              recordDamageDealt(blockHit.healthDamage);
              addToLog(`${resolvedCard.name} converts your block into ${blockDamage} damage!`);
              effectCue = {
                type: 'damage',
                text: blockHit.healthDamage > 0 ? `-${blockHit.healthDamage}` : 'Blocked',
                targetId,
                targetSide: 'enemy',
              };
              if (blockTargetWasAlive && newEnemy.stats.currentHealth <= 0) {
                resolveEnemyDefeatRewards(newEnemy);
              }
              break;
            case 'DAMAGE_PER_BLEED': {
              const bleedDamage = calculateCardDamage((newEnemy.statusEffects?.bleed || 0) * getEffectValue(effect.value) + consumeFirstAttackBonus(), newEnemy, resolvedCard);
              const bleedTargetWasAlive = enemy.stats.currentHealth > 0;
              const bleedHit = applyDamageToEnemy(newEnemy, bleedDamage);
              newEnemy = bleedHit.updatedEnemy;
              recordDamageDealt(bleedHit.healthDamage);
              addToLog(`${resolvedCard.name} cashes in Bleed for ${bleedDamage} damage.`);
              effectCue = {
                type: 'damage',
                text: bleedHit.healthDamage > 0 ? `-${bleedHit.healthDamage}` : 'Blocked',
                targetId,
                targetSide: 'enemy',
              };
              if (bleedTargetWasAlive && newEnemy.stats.currentHealth <= 0) resolveEnemyDefeatRewards(newEnemy);
              break;
            }
            case 'DAMAGE_PER_POISON': {
              const poisonDamage = calculateCardDamage((newEnemy.statusEffects?.poison || 0) * getEffectValue(effect.value) + consumeFirstAttackBonus(), newEnemy, resolvedCard);
              const poisonTargetWasAlive = enemy.stats.currentHealth > 0;
              const poisonHit = applyDamageToEnemy(newEnemy, poisonDamage);
              newEnemy = poisonHit.updatedEnemy;
              recordDamageDealt(poisonHit.healthDamage);
              addToLog(`${resolvedCard.name} converts Poison into ${poisonDamage} damage.`);
              effectCue = {
                type: 'damage',
                text: poisonHit.healthDamage > 0 ? `-${poisonHit.healthDamage}` : 'Blocked',
                targetId,
                targetSide: 'enemy',
              };
              if (poisonTargetWasAlive && newEnemy.stats.currentHealth <= 0) resolveEnemyDefeatRewards(newEnemy);
              break;
            }
            case 'DAMAGE_IF_DEBUFFED':
              if ((newEnemy.statusEffects?.weak || 0) > 0 || (newEnemy.statusEffects?.vulnerable || 0) > 0 || (newEnemy.statusEffects?.poison || 0) > 0 || (newEnemy.statusEffects?.bleed || 0) > 0) {
                const debuffedTargetWasAlive = enemy.stats.currentHealth > 0;
                const bonusDamage = calculateCardDamage(getEffectValue(effect.value) + consumeFirstAttackBonus(), newEnemy, resolvedCard);
                const bonusHit = applyDamageToEnemy(newEnemy, bonusDamage);
                newEnemy = bonusHit.updatedEnemy;
                recordDamageDealt(bonusHit.healthDamage);
                addToLog(`${resolvedCard.name} exploits debuffs for ${bonusDamage} extra damage!`);
                effectCue = {
                  type: 'damage',
                  text: bonusHit.healthDamage > 0 ? `-${bonusHit.healthDamage}` : 'Blocked',
                  targetId,
                  targetSide: 'enemy',
                };
                if (debuffedTargetWasAlive && newEnemy.stats.currentHealth <= 0) {
                  resolveEnemyDefeatRewards(newEnemy);
                }
              }
              break;
            case 'CONDITIONAL_DAMAGE':
              if (skillPlayedThisTurnRef.current) {
                const conditionalWasAlive = enemy.stats.currentHealth > 0;
                const conditionalDamage = calculateCardDamage(getEffectValue(effect.value) + consumeFirstAttackBonus(), newEnemy, resolvedCard);
                const conditionalHit = applyDamageToEnemy(newEnemy, conditionalDamage);
                newEnemy = conditionalHit.updatedEnemy;
                recordDamageDealt(conditionalHit.healthDamage);
                addToLog(`${resolvedCard.name} follows your Skill for ${conditionalDamage} bonus damage!`);
                effectCue = {
                  type: 'damage',
                  text: conditionalHit.healthDamage > 0 ? `-${conditionalHit.healthDamage}` : 'Blocked',
                  targetId,
                  targetSide: 'enemy',
                };
                if (conditionalWasAlive && newEnemy.stats.currentHealth <= 0) {
                  resolveEnemyDefeatRewards(newEnemy);
                }
              }
              break;
            case 'APPLY_WEAK':
              newEnemy = updateEnemyStatus(newEnemy, 'weak', getEffectValue(effect.value));
              addToLog(`Applied ${effect.value} Weak!`);
              effectCue = {
                type: 'debuff',
                text: 'Weak',
                targetId,
                targetSide: 'enemy',
              };
              break;
            case 'APPLY_VULNERABLE':
              newEnemy = updateEnemyStatus(newEnemy, 'vulnerable', getEffectValue(effect.value));
              addToLog(`Applied ${effect.value} Vulnerable!`);
              effectCue = {
                type: 'debuff',
                text: 'Vulnerable',
                targetId,
                targetSide: 'enemy',
              };
              break;
            case 'APPLY_POISON':
              newEnemy = updateEnemyStatus(newEnemy, 'poison', getEffectValue(effect.value));
              addToLog(`Applied ${effect.value} Poison!`);
              effectCue = {
                type: 'debuff',
                text: 'Poison',
                targetId,
                targetSide: 'enemy',
              };
              break;
            case 'APPLY_STATUS':
              const status = getGenericStatusForCard(resolvedCard);
              const statusLabel = getStatusLabel(status);
              newEnemy = updateEnemyStatus(newEnemy, status, getEffectValue(effect.value));
              addToLog(`Applied ${effect.value} ${statusLabel}!`);
              effectCue = {
                type: 'debuff',
                text: statusLabel,
                targetId,
                targetSide: 'enemy',
              };
              break;
            case 'APPLY_BLEED':
              newEnemy = updateEnemyStatus(newEnemy, 'bleed', getEffectValue(effect.value));
              addToLog(`Applied ${effect.value} Bleed!`);
              effectCue = {
                type: 'debuff',
                text: 'Bleed',
                targetId,
                targetSide: 'enemy',
              };
              break;
            case 'REMOVE_BUFF':
              newEnemy.statusEffects = {
                strength: Math.max(0, (newEnemy.statusEffects?.strength || 0) - getEffectValue(effect.value)),
                dexterity: newEnemy.statusEffects?.dexterity || 0,
                weak: newEnemy.statusEffects?.weak || 0,
                vulnerable: newEnemy.statusEffects?.vulnerable || 0,
                bleed: newEnemy.statusEffects?.bleed || 0,
                poison: newEnemy.statusEffects?.poison || 0,
              };
              addToLog(`${resolvedCard.name} strips ${effect.value} Strength from ${newEnemy.name}.`);
              effectCue = {
                type: 'debuff',
                text: 'Buff Removed',
                targetId,
                targetSide: 'enemy',
              };
              break;
          }
          
          return newEnemy;
        }));
      } else if (effect.target === 'ALL_ENEMIES') {
        updateEnemies(prev => prev.map(enemy => {
          let newEnemy = { ...enemy };
          if (effect.type === 'DAMAGE') {
            const wasAlive = enemy.stats.currentHealth > 0;
            const effectValue = getEffectValue(effect.value);
            const damage = calculateCardDamage(effectValue, newEnemy, resolvedCard);
            const hit = applyDamageToEnemy(newEnemy, damage);
            newEnemy = hit.updatedEnemy;
            recordDamageDealt(hit.healthDamage);
            if (wasAlive && newEnemy.stats.currentHealth <= 0) {
              resolveEnemyDefeatRewards(newEnemy);
            }
          } else if (effect.type === 'APPLY_WEAK') {
            newEnemy = updateEnemyStatus(newEnemy, 'weak', getEffectValue(effect.value));
          } else if (effect.type === 'APPLY_VULNERABLE') {
            newEnemy = updateEnemyStatus(newEnemy, 'vulnerable', getEffectValue(effect.value));
          } else if (effect.type === 'APPLY_POISON') {
            newEnemy = updateEnemyStatus(newEnemy, 'poison', getEffectValue(effect.value));
          } else if (effect.type === 'APPLY_STATUS') {
            newEnemy = updateEnemyStatus(newEnemy, getGenericStatusForCard(resolvedCard), getEffectValue(effect.value));
          } else if (effect.type === 'APPLY_BLEED') {
            newEnemy = updateEnemyStatus(newEnemy, 'bleed', getEffectValue(effect.value));
          }
          return newEnemy;
        }));
        if (effect.type === 'DAMAGE') {
          addToLog(`${resolvedCard.name} hits all enemies for ${effect.value}!`);
          effectCue = {
            type: 'damage',
            text: `All enemies -${getEffectValue(effect.value)}`,
            targetSide: 'stage',
          };
        } else if (effect.type.startsWith('APPLY_')) {
          addToLog(`${resolvedCard.name} applies pressure to all enemies.`);
          effectCue = {
            type: 'debuff',
            text: 'All enemies debuffed',
            targetSide: 'stage',
          };
        }
      } else if (effect.target === 'SELF' || !effect.target) {
        if (effect.type === 'BLOCK') {
          const blockAmount = getEffectValue(effect.value) + (currentCharacter?.statusEffects?.dexterity || 0);
          gainBlock(blockAmount);
          addToLog(`Gained ${blockAmount} block!`);
          effectCue = {
            type: 'block',
            text: `+${blockAmount} Block`,
            targetSide: 'player',
          };
        } else if (effect.type === 'STRENGTH' || effect.type === 'BUFF_STRENGTH' || effect.type === 'GAIN_STRENGTH') {
          applyStrength(getEffectValue(effect.value));
          addToLog(`Gained ${effect.value} Strength!`);
          effectCue = {
            type: 'buff',
            text: `+${getEffectValue(effect.value)} Strength`,
            targetSide: 'player',
          };
        } else if (effect.type === 'BUFF_DEXTERITY') {
          applyDexterity(getEffectValue(effect.value));
          addToLog(`Gained ${effect.value} Dexterity!`);
          effectCue = {
            type: 'buff',
            text: `+${getEffectValue(effect.value)} Dexterity`,
            targetSide: 'player',
          };
        } else if (effect.type === 'LOSE_STRENGTH_END_TURN') {
          setTemporaryStrengthLoss(prev => prev + getEffectValue(effect.value));
        } else if (effect.type === 'HEAL') {
          const healAmount = getEffectValue(effect.value);
          if (healAmount >= 0) {
            const healed = healInCombat(healAmount);
            addToLog(`Recovered ${healed} HP.`);
            effectCue = {
              type: 'buff',
              text: `+${healed} HP`,
              targetSide: 'player',
            };
          } else {
            takeDamage(Math.abs(healAmount));
            addToLog(`${resolvedCard.name} costs ${Math.abs(healAmount)} HP.`);
            effectCue = {
              type: 'enemy',
              text: `${healAmount} HP`,
              targetSide: 'player',
            };
          }
        } else if (effect.type === 'DAMAGE_SELF' || effect.type === 'SELF_DAMAGE') {
          takeDamage(getEffectValue(effect.value));
          addToLog(`${resolvedCard.name} costs ${effect.value} HP.`);
          effectCue = {
            type: 'enemy',
            text: `-${getEffectValue(effect.value)} HP`,
            targetSide: 'player',
          };
        } else if (effect.type === 'GOLD') {
          gainGold(getEffectValue(effect.value));
          addToLog(`Found ${effect.value} gold.`);
          effectCue = {
            type: 'buff',
            text: `+${getEffectValue(effect.value)} Gold`,
            targetSide: 'player',
          };
        } else if (['ADD_TEMP_CARD', 'ADD_CARD_TO_HAND', 'CREATE_TEMP_CARD'].includes(effect.type)) {
          const tempCard = createTemporaryCard(String(effect.value));
          if (tempCard) {
            addCardToHand(tempCard);
            addToLog(`${tempCard.name} was added to your hand.`);
            effectCue = {
              type: 'buff',
              text: `+${tempCard.name}`,
              targetSide: 'player',
            };
          } else {
            addToLog(`${resolvedCard.name} tried to create ${String(effect.value)}, but no matching card exists.`);
            effectCue = {
              type: 'debuff',
              text: 'No Card',
              targetSide: 'stage',
            };
          }
        } else if (effect.type === 'DISCARD_DRAW') {
          const discarded = discardRandomFromHand(getEffectValue(effect.value));
          drawCard(discarded);
          addToLog(`${resolvedCard.name} discards ${discarded} card${discarded === 1 ? '' : 's'} and draws ${discarded}.`);
          effectCue = {
            type: 'buff',
            text: discarded > 0 ? `Cycle ${discarded}` : 'No discard',
            targetSide: 'player',
          };
        } else if (effect.type === 'DISCARD') {
          const discarded = discardRandomFromHand(getEffectValue(effect.value));
          addToLog(`${resolvedCard.name} discards ${discarded} card${discarded === 1 ? '' : 's'}.`);
          effectCue = {
            type: 'buff',
            text: discarded > 0 ? `Discard ${discarded}` : 'No discard',
            targetSide: 'player',
          };
        } else if (effect.type === 'EXHAUST_DRAW') {
          const exhausted = exhaustRandomFromHand(getEffectValue(effect.value));
          drawCard(exhausted);
          addToLog(`${resolvedCard.name} exhausts ${exhausted} card${exhausted === 1 ? '' : 's'} and draws ${exhausted}.`);
          effectCue = {
            type: 'buff',
            text: exhausted > 0 ? `Exhaust ${exhausted}` : 'No exhaust',
            targetSide: 'player',
          };
        } else if (effect.type === 'SCRY') {
          const amount = getEffectValue(effect.value);
          drawCard(amount);
          const filtered = discardRandomFromHand(amount);
          addToLog(`${resolvedCard.name} scouts ${amount} card${amount === 1 ? '' : 's'} and filters ${filtered}.`);
          effectCue = {
            type: 'buff',
            text: `Scry ${amount}`,
            targetSide: 'player',
          };
        } else if (effect.type === 'DRAW_NEXT_TURN') {
          setBonusDrawNextTurn(prev => prev + getEffectValue(effect.value));
          addToLog(`${resolvedCard.name} prepares ${effect.value} extra draw next turn.`);
          effectCue = {
            type: 'buff',
            text: `Next +${getEffectValue(effect.value)} Draw`,
            targetSide: 'player',
          };
        } else if (effect.type === 'CONDITIONAL_ENERGY') {
          const hasSkillInHand = useGameStore.getState().hand.some(handCard => handCard.type === CardType.SKILL);
          if (hasSkillInHand) {
            gainEnergy(getEffectValue(effect.value));
            addToLog(`${resolvedCard.name} finds a Skill line: +${effect.value} Energy.`);
            effectCue = {
              type: 'buff',
              text: `+${getEffectValue(effect.value)} Energy`,
              targetSide: 'player',
            };
          }
        } else if (effect.type === 'CONDITIONAL_BLOCK') {
          const hasPowerInHand = useGameStore.getState().hand.some(handCard => handCard.type === CardType.POWER);
          if (hasPowerInHand) {
            const blockAmount = getEffectValue(effect.value) + (currentCharacter?.statusEffects?.dexterity || 0);
            gainBlock(blockAmount);
            addToLog(`${resolvedCard.name} reinforces your line for ${blockAmount} bonus Block.`);
            effectCue = {
              type: 'block',
              text: `+${blockAmount} Block`,
              targetSide: 'player',
            };
          }
        } else if (effect.type === 'DRAW_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, drawPerTurn: prev.drawPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will draw ${effect.value} extra card each turn.`);
        } else if (effect.type === 'LOSE_DRAW') {
          setCombatPowers(prev => ({ ...prev, drawPerTurn: prev.drawPerTurn - getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} reduces future turn draw by ${effect.value}.`);
        } else if (effect.type === 'RETAIN_CARDS') {
          setCombatPowers(prev => ({ ...prev, retainCards: prev.retainCards + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} lets you retain ${effect.value} card each turn.`);
        } else if (effect.type === 'SCRY_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, scryPerTurn: prev.scryPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will filter ${effect.value} card${getEffectValue(effect.value) === 1 ? '' : 's'} at the start of each turn.`);
        } else if (effect.type === 'BLOCK_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, blockPerTurn: prev.blockPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will grant ${effect.value} Block each turn.`);
        } else if (effect.type === 'HEAL_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, healPerTurn: prev.healPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will heal ${effect.value} HP each turn.`);
        } else if (effect.type === 'POISON_ON_ATTACK') {
          setCombatPowers(prev => ({ ...prev, poisonOnAttack: prev.poisonOnAttack + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} makes attacks apply Poison.`);
        } else if (effect.type === 'DAMAGE_REDUCTION') {
          setCombatPowers(prev => ({ ...prev, damageReduction: prev.damageReduction + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} reduces incoming damage.`);
        } else if (effect.type === 'APPLY_INTANGIBLE') {
          setPlayerIntangible(prev => prev + getEffectValue(effect.value));
          addToLog(`${resolvedCard.name} makes you Intangible for ${effect.value} turn${getEffectValue(effect.value) === 1 ? '' : 's'}.`);
          effectCue = {
            type: 'buff',
            text: 'Intangible',
            targetSide: 'player',
          };
        } else if (effect.type === 'INTANGIBLE_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, intangiblePerTurn: prev.intangiblePerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} grants Intangible each turn.`);
        } else if (effect.type === 'DOUBLE_HEAL') {
          setCombatPowers(prev => ({ ...prev, doubleHeal: true }));
          addToLog(`${resolvedCard.name} doubles your combat healing.`);
        } else if (effect.type === 'HEAL_ON_KILL') {
          setCombatPowers(prev => ({ ...prev, healOnKill: prev.healOnKill + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} heals you whenever an enemy falls.`);
        } else if (effect.type === 'STRENGTH_ON_KILL') {
          setCombatPowers(prev => ({ ...prev, strengthOnKill: prev.strengthOnKill + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} grants Strength whenever an enemy falls.`);
        } else if (effect.type === 'STRENGTH_WHEN_LOW_HP') {
          if ((currentCharacter?.stats.currentHealth || 0) <= Math.floor((currentCharacter?.stats.maxHealth || 1) * 0.5)) {
            applyStrength(getEffectValue(effect.value));
            addToLog(`${resolvedCard.name} triggers under pressure: +${effect.value} Strength.`);
          } else {
            addToLog(`${resolvedCard.name} is ready, but you are not low enough on HP yet.`);
          }
        } else if (effect.type === 'ADD_RANDOM_CARD_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, addRandomCardPerTurn: prev.addRandomCardPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will improvise ${effect.value} card each turn.`);
        } else if (effect.type === 'ADD_RANDOM_SKILL_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, addRandomSkillPerTurn: prev.addRandomSkillPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will add ${effect.value} random Skill each turn.`);
        } else if (effect.type === 'UPGRADE_RANDOM_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, upgradeRandomPerTurn: prev.upgradeRandomPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will upgrade ${effect.value} card in hand each turn.`);
        } else if (effect.type === 'LOSE_HP_PER_TURN') {
          setCombatPowers(prev => ({ ...prev, hpLossPerTurn: prev.hpLossPerTurn + getEffectValue(effect.value) }));
          addToLog(`${resolvedCard.name} will cost ${effect.value} HP each turn.`);
        } else if (effect.type === 'ENERGY' || effect.type === 'GAIN_ENERGY') {
          addToLog(`${resolvedCard.name} creates ${getEffectValue(effect.value)} energy this turn!`);
          effectCue = {
            type: 'buff',
            text: `+${getEffectValue(effect.value)} Energy`,
            targetSide: 'player',
          };
        }
      }
    });

    if (resolvedCard.type === CardType.POWER && hasRelic('freedom_amulet')) {
      // Freedom Amulet grants same-turn tempo for power-heavy builds.
      gainEnergy(1);
      addToLog('Freedom Amulet resonates: +1 Energy.');
    }

    cardsPlayedThisTurnRef.current += 1;
    setCardsPlayedThisTurn(cardsPlayedThisTurnRef.current);
    if (resolvedCard.type === CardType.SKILL) {
      skillPlayedThisTurnRef.current = true;
      setSkillPlayedThisTurn(true);
    }

    triggerCombatEffect(effectCue || {
      type: 'buff',
      text: resolvedCard.name,
      targetSide: targetId ? 'enemy' : 'player',
      targetId,
    });
    
    setSelectedCard(null);
    setSelectedEnemy(null);
    isResolvingCardRef.current = false;
  };

  const handleEnemySelect = (enemy: Enemy) => {
    if (enemy.stats.currentHealth <= 0) return;
    if (selectedCard && cardNeedsEnemyTarget(selectedCard)) {
      executeCard(selectedCard, enemy.id);
      return;
    }
    setSelectedEnemy(enemy.id);
  };

  // End turn
  const handleEndTurn = () => {
    if (turnPhase !== 'player' || combatEnded) return;
    
    if (temporaryStrengthLoss > 0) {
      applyStrength(-temporaryStrengthLoss);
      setTemporaryStrengthLoss(0);
      addToLog(`Temporary Strength fades: -${temporaryStrengthLoss}.`);
    }

    const retainedCardIds = combatPowers.retainCards > 0
      ? chooseCardsToRetain(hand, combatPowers.retainCards)
      : [];
    discardHand(retainedCardIds);
    if (retainedCardIds.length > 0) {
      addToLog(`Retained ${retainedCardIds.length} card${retainedCardIds.length === 1 ? '' : 's'} for next turn.`);
    }
    setTurnPhase('enemy');
    addToLog('Enemy turn...');
    
    // Execute enemy turns
    setTimeout(() => {
      const enemiesAfterStatus = applyEnemyStatusTicks(enemiesRef.current).map(enemy => ({
        ...enemy,
        stats: {
          ...enemy.stats,
          block: 0,
        },
      }));

      updateEnemies(enemiesAfterStatus);

      enemiesAfterStatus.forEach(enemy => {
        if (enemy.stats.currentHealth <= 0) return;
        
        const intent = enemy.intent;
        if (intent.type === 'ATTACK') {
          const strength = enemy.statusEffects?.strength || 0;
          const weakMultiplier = (enemy.statusEffects?.weak || 0) > 0 ? 0.75 : 1;
          const vulnerableMultiplier = (currentCharacter?.statusEffects?.vulnerable || 0) > 0 ? 1.5 : 1;
          const damage = Math.max(0, Math.floor((intent.value + strength) * weakMultiplier * vulnerableMultiplier) - combatPowers.damageReduction);
          const finalDamage = takeCombatDamage(damage);
          addToLog(`${enemy.name} attacks for ${finalDamage}${playerIntangible > 0 && finalDamage < damage ? ` (${damage - finalDamage} phased)` : ''}!`);
          triggerCombatEffect({ type: 'enemy', text: `-${finalDamage}`, targetSide: 'player' });
          applyPlayerIntentStatuses(intent.description);
        } else if (intent.type === 'DEFEND') {
          updateEnemies(prev => prev.map(e => (
            e.id === enemy.id
              ? { ...e, stats: { ...e.stats, block: e.stats.block + intent.value } }
              : e
          )));
          addToLog(`${enemy.name} gains ${intent.value} block.`);
          triggerCombatEffect({ type: 'block', text: `+${intent.value} Block`, targetSide: 'enemy', targetId: enemy.id });
        } else if (intent.type === 'BUFF') {
          updateEnemies(prev => prev.map(e => (
            e.id === enemy.id
              ? {
                  ...e,
                  statusEffects: {
                    strength: (e.statusEffects?.strength || 0) + intent.value,
                    dexterity: e.statusEffects?.dexterity || 0,
                    weak: e.statusEffects?.weak || 0,
                    vulnerable: e.statusEffects?.vulnerable || 0,
                    bleed: e.statusEffects?.bleed || 0,
                    poison: e.statusEffects?.poison || 0,
                  },
                }
              : e
          )));
          addToLog(`${enemy.name} prepares, gaining ${intent.value} strength.`);
          triggerCombatEffect({ type: 'buff', text: `+${intent.value} Strength`, targetSide: 'enemy', targetId: enemy.id });
        } else if (intent.type === 'DEBUFF') {
          const describedStatus = Boolean(intent.description && /(weak|vulnerable|bleed|poison)/i.test(intent.description));
          if (describedStatus) {
            addToLog(`${enemy.name} exploits your route.`);
            applyPlayerIntentStatuses(intent.description);
          } else {
            applyWeak(intent.value);
            addToLog(`${enemy.name} rattles you: ${intent.value} Weak.`);
            triggerCombatEffect({ type: 'debuff', text: 'Weak', targetSide: 'player' });
          }
        } else if (intent.type === 'SPECIAL') {
          const describedDamage = getIntentTextAmount(intent.description, 'damage');
          const damage = Math.max(0, Math.floor((intent.value || describedDamage) * 0.75) - combatPowers.damageReduction);
          const blockGain = getIntentTextAmount(intent.description, 'block');
          const healAmount = getIntentTextAmount(intent.description, 'health');
          const strengthGain = getIntentTextAmount(intent.description, 'strength');

          if (damage > 0) {
            const finalDamage = takeCombatDamage(damage);
            addToLog(`${enemy.name} executes a special action for ${finalDamage} damage.`);
            triggerCombatEffect({ type: 'enemy', text: `-${finalDamage}`, targetSide: 'player' });
          }
          if (blockGain > 0) {
            updateEnemies(prev => prev.map(e => (
              e.id === enemy.id ? { ...e, stats: { ...e.stats, block: e.stats.block + blockGain } } : e
            )));
            addToLog(`${enemy.name} gains ${blockGain} Block from the special action.`);
            triggerCombatEffect({ type: 'block', text: `+${blockGain} Block`, targetSide: 'enemy', targetId: enemy.id });
          }
          if (healAmount > 0) {
            updateEnemies(prev => prev.map(e => (
              e.id === enemy.id
                ? { ...e, stats: { ...e.stats, currentHealth: Math.min(e.stats.maxHealth, e.stats.currentHealth + healAmount) } }
                : e
            )));
            addToLog(`${enemy.name} heals ${healAmount} HP.`);
            triggerCombatEffect({ type: 'buff', text: `+${healAmount} HP`, targetSide: 'enemy', targetId: enemy.id });
          }
          if (strengthGain > 0) {
            updateEnemies(prev => prev.map(e => (
              e.id === enemy.id ? updateEnemyStatus(e, 'strength', strengthGain) : e
            )));
            addToLog(`${enemy.name} gains ${strengthGain} Strength.`);
            triggerCombatEffect({ type: 'buff', text: `+${strengthGain} Strength`, targetSide: 'enemy', targetId: enemy.id });
          }
          applyPlayerIntentStatuses(intent.description);
          if (damage === 0 && blockGain === 0 && healAmount === 0 && strengthGain === 0) {
            addToLog(`${enemy.name} uses a disruptive special action.`);
          }
        }
        
        // Update enemy intent for next turn
        updateEnemies(prev => prev.map(e => {
          if (e.id !== enemy.id) return e;
          const newIntent = e.possibleIntents[Math.floor(Math.random() * e.possibleIntents.length)];
          return {
            ...e,
            intent: newIntent,
            statusEffects: {
              strength: e.statusEffects?.strength || 0,
              dexterity: e.statusEffects?.dexterity || 0,
              weak: Math.max(0, (e.statusEffects?.weak || 0) - 1),
              vulnerable: Math.max(0, (e.statusEffects?.vulnerable || 0) - 1),
              bleed: e.statusEffects?.bleed || 0,
              poison: e.statusEffects?.poison || 0,
            },
          };
        }));
      });
      
      // Start new player turn
      setTimeout(() => {
        tickPlayerDamagingStatuses();
        resetEnergy();
        decayPlayerTemporaryStatuses();
        cardsPlayedThisTurnRef.current = 0;
        skillPlayedThisTurnRef.current = false;
        setCardsPlayedThisTurn(0);
        setSkillPlayedThisTurn(false);
        setPlayerIntangible(prev => Math.max(0, prev - 1));
        if (combatPowers.blockPerTurn > 0) {
          gainBlock(combatPowers.blockPerTurn);
          addToLog(`Power grants ${combatPowers.blockPerTurn} Block.`);
        }
        if (combatPowers.healPerTurn > 0) {
          const healed = healInCombat(combatPowers.healPerTurn);
          addToLog(`Power heals ${healed} HP.`);
        }
        if (combatPowers.intangiblePerTurn > 0) {
          setPlayerIntangible(prev => prev + combatPowers.intangiblePerTurn);
          addToLog(`Shadow Form grants ${combatPowers.intangiblePerTurn} Intangible.`);
        }
        if (combatPowers.hpLossPerTurn > 0) {
          takeDamage(combatPowers.hpLossPerTurn);
          addToLog(`Unstable power costs ${combatPowers.hpLossPerTurn} HP.`);
        }
        const baseDraw = Math.max(1, 5 + combatPowers.drawPerTurn + combatPowers.scryPerTurn + bonusDrawNextTurn);
        drawCard(baseDraw);
        if (bonusDrawNextTurn > 0) {
          addToLog(`Prepared route draws ${bonusDrawNextTurn} extra card${bonusDrawNextTurn === 1 ? '' : 's'}.`);
          setBonusDrawNextTurn(0);
        }
        if (combatPowers.scryPerTurn > 0) {
          const filtered = discardRandomFromHand(combatPowers.scryPerTurn);
          addToLog(`Scry filters ${filtered} card${filtered === 1 ? '' : 's'} from your new hand.`);
        }
        for (let i = 0; i < combatPowers.addRandomCardPerTurn; i++) {
          const randomCard = createRandomTemporaryCard();
          if (randomCard) {
            addCardToHand(randomCard);
            addToLog(`Improvisation adds ${randomCard.name} to your hand.`);
          }
        }
        for (let i = 0; i < combatPowers.addRandomSkillPerTurn; i++) {
          const randomSkill = createRandomTemporaryCard(CardType.SKILL);
          if (randomSkill) {
            addCardToHand(randomSkill);
            addToLog(`Backdoor Access adds ${randomSkill.name} to your hand.`);
          }
        }
        for (let i = 0; i < combatPowers.upgradeRandomPerTurn; i++) {
          const upgradedCard = upgradeRandomCardInHand();
          if (upgradedCard) {
            addToLog(`${upgradedCard.name} is upgraded for this combat.`);
          }
        }
        setTurnPhase('player');
        addToLog('Your turn!');
      }, 500);
    }, 1000);
  };

  return (
    <div
      className={`combat-view floor-${floorLevel} ${isBossFight ? 'boss-fight' : 'standard-fight'}`}
      style={{ '--combat-scene-image': `url(${sceneBackground})` } as React.CSSProperties}
    >
      <div className="combat-briefing">
        <div>
          <span className="combat-kicker">Floor {floorLevel}</span>
          <h2>{floorBriefing.title}</h2>
        </div>
        <div className={`turn-banner ${turnPhase}`}>
          {turnPhase === 'player' ? 'Your Turn' : 'Enemy Turn'}
        </div>
      </div>

      <div className="combat-board">
        <aside className="combat-left-panel">
          <div className="panel-label">Escape Team</div>
          {combatEffect?.targetSide === 'player' && (
            <div className={`combat-floating-cue ${combatEffect.type}`}>
              {combatEffect.text}
            </div>
          )}
          {currentCharacter && (
            <CharacterDisplay character={currentCharacter} />
          )}
          {playerIntangible > 0 && (
            <div className="combat-state-pill" title="Intangible: incoming hit damage is reduced to 1.">
              Intangible {playerIntangible}
            </div>
          )}
          <div className="combat-energy">
            <div className="energy-orb">
              <span className="energy-current">{Math.max(0, currentCharacter?.stats.energy || 0)}</span>
              <span className="energy-divider">/</span>
              <span className="energy-max">{currentCharacter?.stats.maxEnergy || 3}</span>
            </div>
            <span className="energy-label">ENERGY</span>
          </div>
        </aside>

        <main className="combat-stage-panel">
          <div className="stage-backdrop" />
          <div className="stage-overlay" />
          {combatEffect?.targetSide === 'stage' && (
            <div className={`stage-effect-burst ${combatEffect.type}`}>
              <span>{combatEffect.text}</span>
            </div>
          )}
          <div className="floor-story-strip">
            <span>{isBossFight ? 'Lockdown confrontation' : currentRoom?.name || 'Active route'}</span>
            <strong>{combatIntro || routeContext}</strong>
          </div>
          {isBossFight && (
            <div className="boss-warning-strip">
              Floor boss: route advantages are active, but the boss enters with extra health and Strength.
            </div>
          )}

          <div className="enemy-side">
            {enemies.map(enemy => (
              <button
                type="button"
                key={enemy.id}
                className={`enemy-container ${selectedEnemy === enemy.id ? 'selected' : ''} ${enemy.stats.currentHealth <= 0 ? 'defeated' : ''}`}
                onClick={() => handleEnemySelect(enemy)}
                disabled={enemy.stats.currentHealth <= 0}
                title={getIntentTooltip(enemy)}
              >
                <div className={`enemy-target-marker ${enemy.intent.type.toLowerCase()}`} title={getIntentTooltip(enemy)}>
                  <img src={intentIcons[enemy.intent.type]} alt="" aria-hidden="true" />
                  <span>{getIntentLabel(enemy)}</span>
                </div>
                <EnemyDisplay enemy={enemy} />
                <div className="enemy-role-pill" title="Enemy role based on likely intents">
                  {getEnemyRole(enemy)}
                </div>
                {combatEffect?.targetSide === 'enemy' && combatEffect.targetId === enemy.id && (
                  <div className={`combat-floating-cue ${combatEffect.type}`}>
                    {combatEffect.text}
                  </div>
                )}
                {enemy.intent.description && (
                  <div className="intent-description">{enemy.intent.description}</div>
                )}
              </button>
            ))}
          </div>
        </main>

        <aside className="combat-right-panel">
          <div className="panel-label">Tactical Readout</div>
          <div className="objective-card">
            <span>Objective</span>
            <strong>{floorBriefing.objective}</strong>
          </div>
          <div className="objective-card danger">
            <span>Pressure</span>
            <strong>{floorBriefing.pressure}</strong>
          </div>
          <div className="target-card">
            <span>{selectedCard ? 'Selected Card' : 'Current Target'}</span>
            <strong>{selectedCard?.name || selectedTarget?.name || 'Select an enemy'}</strong>
            <p>{selectedCard ? targetingPrompt : selectedTarget ? getIntentTooltip(selectedTarget) : targetingPrompt}</p>
          </div>
          <div className="consumable-card">
            <span>Contraband</span>
            {consumables.length > 0 ? (
              <div className="consumable-row">
                {consumables.map(consumable => (
                  <button
                    key={consumable.id}
                    type="button"
                    className="consumable-button"
                    onClick={() => handleUseConsumable(consumable)}
                    disabled={turnPhase !== 'player' || combatEnded}
                    title={consumable.description}
                  >
                    <img src={consumable.imageUrl} alt="" aria-hidden="true" />
                    <strong>{consumable.name}</strong>
                  </button>
                ))}
              </div>
            ) : (
              <small>No consumables.</small>
            )}
          </div>
          <button 
            className="end-turn-btn game-button"
            onClick={handleEndTurn}
            disabled={turnPhase !== 'player' || combatEnded}
          >
            End Turn
          </button>
          <div className="status-glossary-card">
            <span>Status Rules</span>
            {statusGlossary.map(status => (
              <div key={status.name} className="status-glossary-row">
                <strong>{status.name}</strong>
                <small>{status.detail}</small>
              </div>
            ))}
          </div>
          <div className="combat-log-mini">
            {combatLog.slice(0, 4).map((log, i) => (
              <div key={i} className={`log-entry ${i === 0 ? 'latest' : ''}`}>{log}</div>
            ))}
          </div>
        </aside>
      </div>

      <div className="combat-hand-shell">
        <div className="hand-label">Hand</div>
        <div className="combat-hand">
          {hand.map((card, index) => {
            const energyCost = card.energyCost || 0;
            const blockedReason = getCardPlayBlockReason(card);
            const canPlay = (currentCharacter?.stats.energy || 0) >= energyCost && turnPhase === 'player' && !blockedReason;
            return (
              <button
                type="button"
                key={card.id}
                className={`hand-card ${card.type.toLowerCase()} ${canPlay ? 'playable' : 'unplayable'}`}
                data-selected={selectedCard?.id === card.id ? 'true' : undefined}
                style={{ '--card-index': index } as React.CSSProperties}
                onClick={() => canPlay && handlePlayCard(card)}
                disabled={!canPlay}
                title={blockedReason || card.description}
              >
                <div className="hand-card-header">
                  <div className="card-cost">{energyCost}</div>
                  <div className="card-name">{card.name}</div>
                </div>
                <img className="card-art" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                <div className="card-type-label">{card.type}</div>
                <div className="hand-card-keywords">
                  {getCardBuildTags(card).slice(0, 2).join(' / ') || 'flex'}
                </div>
                <div className="card-description">{card.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Victory overlay */}
      {showVictory && (
        <div className="victory-overlay">
          <h2>VICTORY!</h2>
          <p>Collecting rewards...</p>
        </div>
      )}
    </div>
  );
};

export default CombatView;
