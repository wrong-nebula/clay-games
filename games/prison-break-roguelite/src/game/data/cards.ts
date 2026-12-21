import { v4 as uuidv4 } from 'uuid';
import type { Card } from '../core/types';
import { CardType, CardRarity } from '../core/types';

// ============================================
// BASIC / STARTER CARDS
// ============================================

export const basicCards: Card[] = [
  {
    id: uuidv4(),
    name: 'Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.STARTER,
    energyCost: 1,
    effects: [{ type: 'DAMAGE', value: 6, target: 'ENEMY' }],
    description: 'Deal 6 damage.',
    flavorText: 'A basic attack.',
  },
  {
    id: uuidv4(),
    name: 'Defend',
    type: CardType.SKILL,
    rarity: CardRarity.STARTER,
    energyCost: 1,
    effects: [{ type: 'BLOCK', value: 5, target: 'SELF' }],
    description: 'Gain 5 Block.',
    flavorText: 'Brace yourself.',
  },
  {
    id: uuidv4(),
    name: 'Quick Jab',
    type: CardType.ATTACK,
    rarity: CardRarity.STARTER,
    energyCost: 0,
    effects: [{ type: 'DAMAGE', value: 3, target: 'ENEMY' }],
    description: 'Deal 3 damage.',
    flavorText: 'Fast but weak.',
  },
];

// ============================================
// MASTERMIND / PRISONER CARDS
// ============================================

export const prisonerCards: Card[] = [
  ...basicCards,
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Calculated Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 4, target: 'ENEMY' },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Deal 4 damage. Draw 1 card.',
    flavorText: 'Every move is planned three steps ahead.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Shiv',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 4, target: 'ENEMY' },
      { type: 'APPLY_BLEED', value: 2, target: 'ENEMY' },
    ],
    description: 'Deal 4 damage and apply 2 Bleed.',
    flavorText: 'A crude weapon, but effective.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Exploit Weakness',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 8, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 1, target: 'ENEMY' }
    ],
    description: 'Deal 8 damage. Apply 1 Vulnerable.',
    flavorText: 'Study the patterns. Find the weakness. Strike.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Surprise Attack',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 10, target: 'ENEMY' },
    ],
    description: 'Deal 10 damage. Can only be played if you played a Skill this turn.',
    flavorText: 'They never see it coming.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Prison Riot',
    type: CardType.ATTACK,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [{ type: 'DAMAGE', value: 6, target: 'ALL_ENEMIES' }],
    description: 'Deal 6 damage to ALL enemies.',
    flavorText: 'Chaos is a ladder.',
    characterId: 'prisoner',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'Analyze',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Apply 2 Vulnerable. Draw 1 card.',
    flavorText: 'Knowledge is the deadliest weapon.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Lockpick',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [{ type: 'DRAW', value: 2 }],
    description: 'Draw 2 cards.',
    flavorText: 'Years of practice make this second nature.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Formulate Plan',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'BLOCK', value: 4, target: 'SELF' }
    ],
    description: 'Draw 2 cards. Gain 4 Block.',
    flavorText: 'A good plan survives first contact. A great plan anticipates it.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Improvise Tool',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 0,
    effects: [
      { type: 'ADD_TEMP_CARD', value: 'Shiv' }
    ],
    description: 'Add a Shiv to your hand.',
    flavorText: 'Give me a spoon and I\'ll give you a weapon.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Misdirection',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_WEAK', value: 2, target: 'ENEMY' },
      { type: 'BLOCK', value: 6, target: 'SELF' }
    ],
    description: 'Apply 2 Weak to an enemy. Gain 6 Block.',
    flavorText: 'Look left when you want them to miss what\'s on the right.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Escape Plan',
    type: CardType.SKILL,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'DRAW', value: 3 },
      { type: 'ENERGY', value: 2 },
    ],
    description: 'Draw 3 cards. Gain 2 Energy this turn.',
    flavorText: 'Every good escape needs proper planning.',
    characterId: 'prisoner',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Survival Instinct',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [{ type: 'BUFF_STRENGTH', value: 2, target: 'SELF' }],
    description: 'Gain 2 Strength.',
    flavorText: 'The will to survive can overcome any obstacle.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Perfect Strategy',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'DRAW_PER_TURN', value: 1 },
      { type: 'BUFF_DEXTERITY', value: 1, target: 'SELF' }
    ],
    description: 'At the start of your turn, draw 1 additional card. Gain 1 Dexterity.',
    flavorText: 'See the whole board. Control every piece.',
    characterId: 'prisoner',
  },
  {
    id: uuidv4(),
    name: 'Contingency Plan',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'RETAIN_CARDS', value: 1 }
    ],
    description: 'At the end of your turn, retain 1 card.',
    flavorText: 'Always have a backup. And a backup for the backup.',
    characterId: 'prisoner',
  },
];

// ============================================
// BRAWLER CARDS
// ============================================

export const brawlerCards: Card[] = [
  ...basicCards,
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Heavy Blow',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 2,
    effects: [{ type: 'DAMAGE', value: 12, target: 'ENEMY' }],
    description: 'Deal 12 damage.',
    flavorText: 'Put your weight into it.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Haymaker',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 2,
    effects: [{ type: 'DAMAGE', value: 14, target: 'ENEMY' }],
    description: 'Deal 14 damage.',
    flavorText: 'Wind up. Swing. Devastate.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Takedown',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'DAMAGE', value: 10, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' }
    ],
    description: 'Deal 10 damage. Apply 2 Vulnerable.',
    flavorText: 'Put them on the ground where they belong.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Pummel',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 2, target: 'ENEMY' },
      { type: 'DAMAGE', value: 2, target: 'ENEMY' },
      { type: 'DAMAGE', value: 2, target: 'ENEMY' },
      { type: 'DAMAGE', value: 2, target: 'ENEMY' }
    ],
    description: 'Deal 2 damage 4 times.',
    flavorText: 'One punch is never enough.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Body Slam',
    type: CardType.ATTACK,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE_EQUAL_TO_BLOCK', value: 1, target: 'ENEMY' }
    ],
    description: 'Deal damage equal to your current Block.',
    flavorText: 'All that muscle has to be good for something.',
    characterId: 'brawler',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'Taunt',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_WEAK', value: 2, target: 'ENEMY' },
      { type: 'DRAW', value: 1 },
    ],
    description: 'Apply 2 Weak. Draw a card.',
    flavorText: 'Come at me, bro!',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Intimidate',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_WEAK', value: 1, target: 'ALL_ENEMIES' },
      { type: 'APPLY_VULNERABLE', value: 1, target: 'ALL_ENEMIES' }
    ],
    description: 'Apply 1 Weak and 1 Vulnerable to ALL enemies.',
    flavorText: 'One look is all it takes.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Flex',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 0,
    effects: [
      { type: 'BUFF_STRENGTH', value: 2, target: 'SELF' },
      { type: 'LOSE_STRENGTH_END_TURN', value: 2 }
    ],
    description: 'Gain 2 Strength. At end of turn, lose 2 Strength.',
    flavorText: 'Feel the burn.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Defensive Stance',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'BLOCK', value: 12, target: 'SELF' },
      { type: 'BUFF_DEXTERITY', value: 1, target: 'SELF' }
    ],
    description: 'Gain 12 Block. Gain 1 Dexterity.',
    flavorText: 'Hands up. Chin down. Ready for anything.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Iron Will',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 8, target: 'SELF' },
      { type: 'HEAL', value: 2 }
    ],
    description: 'Gain 8 Block. Heal 2 HP.',
    flavorText: 'Pain is just weakness leaving the body.',
    characterId: 'brawler',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Rage',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'BUFF_STRENGTH', value: 3, target: 'SELF' },
      { type: 'DAMAGE_SELF', value: 3 },
    ],
    description: 'Gain 3 Strength. Take 3 damage.',
    flavorText: 'Pain fuels the fire within.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Unstoppable',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'STRENGTH_ON_KILL', value: 1 }
    ],
    description: 'Whenever you kill an enemy, gain 1 Strength.',
    flavorText: 'The more they fall, the stronger I become.',
    characterId: 'brawler',
  },
  {
    id: uuidv4(),
    name: 'Adrenaline Rush',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'STRENGTH_WHEN_LOW_HP', value: 2 }
    ],
    description: 'When your HP drops below 50%, gain 2 Strength.',
    flavorText: 'This is when I fight the hardest.',
    characterId: 'brawler',
  },
];

// ============================================
// SHADOW / INFILTRATOR CARDS
// ============================================

export const shadowCards: Card[] = [
  ...basicCards,
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Poison Dart',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 3, target: 'ENEMY' },
      { type: 'APPLY_POISON', value: 3, target: 'ENEMY' },
    ],
    description: 'Deal 3 damage and apply 3 Poison.',
    flavorText: 'Silent but deadly.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Silent Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 8, target: 'ENEMY' }
    ],
    description: 'Deal 8 damage. Deals 4 additional damage if you have Intangible.',
    flavorText: 'They never heard it coming.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Vital Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'DAMAGE_IF_DEBUFFED', value: 8, target: 'ENEMY' }
    ],
    description: 'Deal 6 damage. If enemy has a debuff, deal 8 instead.',
    flavorText: 'Hit them where it hurts most.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Backstab',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'DAMAGE', value: 11, target: 'ENEMY' }
    ],
    description: 'Deal 11 damage. Can only be played if this is the first card played this turn.',
    flavorText: 'The first blow is always the deadliest.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Assassinate',
    type: CardType.ATTACK,
    rarity: CardRarity.RARE,
    energyCost: 3,
    effects: [{ type: 'DAMAGE', value: 25, target: 'ENEMY' }],
    description: 'Deal 25 damage.',
    flavorText: 'One strike, one kill.',
    characterId: 'shadow',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'Smoke Bomb',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 5, target: 'SELF' },
      { type: 'APPLY_WEAK', value: 1, target: 'ALL_ENEMIES' },
    ],
    description: 'Gain 5 Block. Apply 1 Weak to ALL enemies.',
    flavorText: 'Now you see me...',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Vanish',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_INTANGIBLE', value: 1, target: 'SELF' }
    ],
    description: 'Gain 1 Intangible.',
    flavorText: 'You cannot harm what you cannot find.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Pickpocket',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'GOLD', value: 10 },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Gain 10 Gold. Draw 1 card.',
    flavorText: 'What\'s yours is now mine.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Prepare Trap',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_POISON', value: 4, target: 'ENEMY' },
      { type: 'APPLY_WEAK', value: 1, target: 'ENEMY' }
    ],
    description: 'Apply 4 Poison and 1 Weak.',
    flavorText: 'The trap is set. Now we wait.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Cloak and Dagger',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 6, target: 'SELF' },
      { type: 'ADD_TEMP_CARD', value: 'Shiv' }
    ],
    description: 'Gain 6 Block. Add a Shiv to your hand.',
    flavorText: 'Defense and offense in one swift motion.',
    characterId: 'shadow',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Shadow Form',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 3,
    effects: [
      { type: 'INTANGIBLE_PER_TURN', value: 1 },
      { type: 'LOSE_DRAW', value: 1 }
    ],
    description: 'At the start of your turn, gain 1 Intangible. Draw 1 fewer card each turn.',
    flavorText: 'Become one with the darkness.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Heightened Senses',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'SCRY_PER_TURN', value: 2 },
      { type: 'BUFF_DEXTERITY', value: 1, target: 'SELF' }
    ],
    description: 'At the start of your turn, Scry 2. Gain 1 Dexterity.',
    flavorText: 'Every sense, heightened. Every threat, anticipated.',
    characterId: 'shadow',
  },
  {
    id: uuidv4(),
    name: 'Envenom',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'POISON_ON_ATTACK', value: 1 }
    ],
    description: 'Whenever you deal Attack damage, apply 1 Poison.',
    flavorText: 'Every wound becomes infected.',
    characterId: 'shadow',
  },
];

// ============================================
// MEDIC CARDS
// ============================================

export const medicCards: Card[] = [
  ...basicCards,
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Surgical Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 7, target: 'ENEMY' },
      { type: 'HEAL', value: 2 }
    ],
    description: 'Deal 7 damage. Heal 2 HP.',
    flavorText: 'Precision in everything I do.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Inject Toxin',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 4, target: 'ENEMY' },
      { type: 'APPLY_POISON', value: 5, target: 'ENEMY' }
    ],
    description: 'Deal 4 damage. Apply 5 Poison.',
    flavorText: 'The dose makes the poison.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Pressure Point',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'APPLY_WEAK', value: 2, target: 'ENEMY' }
    ],
    description: 'Deal 6 damage. Apply 2 Weak.',
    flavorText: 'I know exactly where it hurts.',
    characterId: 'medic',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'First Aid',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL', value: 5 }
    ],
    description: 'Heal 5 HP.',
    flavorText: 'Stop the bleeding. Stabilize. Survive.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Diagnose',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Apply 2 Vulnerable. Draw 1 card.',
    flavorText: 'The diagnosis: terminal.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Stimulant',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'ENERGY', value: 2 },
      { type: 'HEAL', value: -5 }
    ],
    description: 'Gain 2 Energy. Lose 5 HP.',
    flavorText: 'The boost is temporary. The damage is permanent.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Triage',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL', value: 3 },
      { type: 'BLOCK', value: 6, target: 'SELF' }
    ],
    description: 'Heal 3 HP. Gain 6 Block.',
    flavorText: 'Assess. Prioritize. Act.',
    characterId: 'medic',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Field Medic',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'HEAL_PER_TURN', value: 2 }
    ],
    description: 'At the start of your turn, heal 2 HP.',
    flavorText: 'I never stop healing.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Pharmacology',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'DOUBLE_HEAL', value: 1 }
    ],
    description: 'Healing is doubled.',
    flavorText: 'I know exactly what works.',
    characterId: 'medic',
  },
  {
    id: uuidv4(),
    name: 'Auto-Injector',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL_ON_KILL', value: 4 }
    ],
    description: 'Whenever you defeat an enemy, heal 4 HP.',
    flavorText: 'Every battle ends with recovery.',
    characterId: 'medic',
  },
];

// ============================================
// TECHNICIAN CARDS
// ============================================

export const technicianCards: Card[] = [
  ...basicCards,
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Shock',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 7, target: 'ENEMY' },
      { type: 'DISCARD_DRAW', value: 1 }
    ],
    description: 'Deal 7 damage. Discard 1 card, then draw 1 card.',
    flavorText: 'Voltage is your friend.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Improvised Weapon',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 5, target: 'ENEMY' },
      { type: 'DAMAGE', value: 5, target: 'ENEMY' }
    ],
    description: 'Deal 5 damage twice.',
    flavorText: 'Anything can be a weapon if you\'re creative enough.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Overload',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'DAMAGE', value: 15, target: 'ENEMY' },
      { type: 'DAMAGE_SELF', value: 5 }
    ],
    description: 'Deal 15 damage. Take 5 damage.',
    flavorText: 'Push it past the limit.',
    characterId: 'technician',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'Hack',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' },
      { type: 'APPLY_WEAK', value: 2, target: 'ENEMY' }
    ],
    description: 'Apply 2 Vulnerable and 2 Weak.',
    flavorText: 'Their defenses are now mine to control.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Repair',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL', value: 4 },
      { type: 'BLOCK', value: 4, target: 'SELF' }
    ],
    description: 'Heal 4 HP. Gain 4 Block.',
    flavorText: 'Patch it up and keep moving.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Sabotage',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'REMOVE_BUFF', value: 1, target: 'ENEMY' },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Remove 1 enemy buff. Draw 1 card.',
    flavorText: 'A single wire cut can stop a machine.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Recycle',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 0,
    effects: [
      { type: 'EXHAUST_DRAW', value: 1 }
    ],
    description: 'Exhaust a card. Draw 2 cards.',
    flavorText: 'One man\'s trash is another man\'s tool.',
    characterId: 'technician',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Technical Mastery',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'UPGRADE_RANDOM_PER_TURN', value: 1 }
    ],
    description: 'At the start of your turn, upgrade a random card in your hand.',
    flavorText: 'I improve everything I touch.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Jury Rig',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'ADD_RANDOM_CARD_PER_TURN', value: 1 }
    ],
    description: 'At the start of your turn, add a random card to your hand.',
    flavorText: 'I\'ll make it work somehow.',
    characterId: 'technician',
  },
  {
    id: uuidv4(),
    name: 'Automated Defense',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'BLOCK_PER_TURN', value: 4 }
    ],
    description: 'At the start of your turn, gain 4 Block.',
    flavorText: 'Set it and forget it.',
    characterId: 'technician',
  },
];

// ============================================
// HIDDEN CHARACTER CARDS
// ============================================

export const architectCards: Card[] = [
  {
    id: uuidv4(),
    name: 'Blueprint Analysis',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'CONDITIONAL_ENERGY', value: 1 },
    ],
    description: 'Draw 2 cards. If you drew any Skill cards, gain 1 energy.',
    flavorText: 'Every wall has a weakness.',
    characterId: 'architect',
  },
  {
    id: uuidv4(),
    name: 'Structural Weakness',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'APPLY_STATUS', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal 6 damage. Apply 1 Vulnerable.',
    flavorText: 'I built this place. I know where it breaks.',
    characterId: 'architect',
  },
  {
    id: uuidv4(),
    name: 'Secret Passage',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 7, target: 'SELF' },
      { type: 'DRAW_NEXT_TURN', value: 1 },
    ],
    description: 'Gain 7 Block. Next turn, draw 1 additional card.',
    flavorText: 'The blueprints show paths no one else knows.',
    characterId: 'architect',
  },
  {
    id: uuidv4(),
    name: 'Reinforced Design',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [{ type: 'BLOCK_PER_TURN', value: 3 }],
    description: 'At the start of your turn, gain 3 Block.',
    flavorText: 'Built to last. Just like me.',
    characterId: 'architect',
  },
  {
    id: uuidv4(),
    name: 'Load-Bearing Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'DAMAGE', value: 10, target: 'ENEMY' },
      { type: 'DAMAGE_EQUAL_TO_BLOCK', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal 10 damage, then deal damage equal to your Block.',
    flavorText: 'Make the whole structure answer.',
    characterId: 'architect',
  },
];

export const hackerCards: Card[] = [
  {
    id: uuidv4(),
    name: 'System Breach',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 5, target: 'ENEMY' },
      { type: 'SCRY', value: 3 },
    ],
    description: 'Deal 5 damage. Look at the top 3 cards of your draw pile.',
    flavorText: 'Every system has a backdoor.',
    characterId: 'hacker',
  },
  {
    id: uuidv4(),
    name: 'Firewall',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 8, target: 'SELF' },
      { type: 'CONDITIONAL_BLOCK', value: 2 },
    ],
    description: 'Gain 8 Block. If you have a Power card in hand, gain 2 additional Block.',
    flavorText: 'Protection through obscurity.',
    characterId: 'hacker',
  },
  {
    id: uuidv4(),
    name: 'Code Injection',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_STATUS', value: 2, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' },
    ],
    description: 'Apply 2 Weak and 2 Vulnerable to an enemy.',
    flavorText: 'A few lines of code can bring down an empire.',
    characterId: 'hacker',
  },
  {
    id: uuidv4(),
    name: 'Backdoor Access',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [{ type: 'ADD_RANDOM_SKILL_PER_TURN', value: 1 }],
    description: 'At the start of your turn, add a random Skill card to your hand.',
    flavorText: 'I left myself an exit. Several, actually.',
    characterId: 'hacker',
  },
  {
    id: uuidv4(),
    name: 'Packet Flood',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'DRAW', value: 1 },
      { type: 'DISCARD_DRAW', value: 1 },
    ],
    description: 'Draw 1 card. Discard 1 card, then draw 1 card.',
    flavorText: 'Too much signal. Not enough time.',
    characterId: 'hacker',
  },
];

export const subjectCards: Card[] = [
  {
    id: uuidv4(),
    name: 'Unstable Power',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 8, target: 'ENEMY' },
      { type: 'DAMAGE_SELF', value: 2 },
    ],
    description: 'Deal 8 damage. Take 2 damage.',
    flavorText: 'The serum courses through my veins.',
    characterId: 'subject',
  },
  {
    id: uuidv4(),
    name: 'Adaptive Mutation',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 6, target: 'SELF' },
      { type: 'HEAL', value: 2 },
    ],
    description: 'Gain 6 Block. Heal 2 HP.',
    flavorText: 'My body remembers. It adapts.',
    characterId: 'subject',
  },
  {
    id: uuidv4(),
    name: 'Experimental Toxin',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_STATUS', value: 4, target: 'ENEMY' },
      { type: 'ENERGY', value: 1 },
    ],
    description: 'Apply 4 Poison. Gain 1 Energy this turn.',
    flavorText: 'They made me a weapon. Now I choose my targets.',
    characterId: 'subject',
  },
  {
    id: uuidv4(),
    name: 'Genetic Enhancement',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'BUFF_STRENGTH', value: 2, target: 'SELF' },
      { type: 'LOSE_HP_PER_TURN', value: 1 },
    ],
    description: 'Gain 2 Strength. At the end of your turn, lose 1 HP.',
    flavorText: 'Power has its price.',
    characterId: 'subject',
  },
  {
    id: uuidv4(),
    name: 'Pain Conversion',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'DAMAGE_SELF', value: 3 },
      { type: 'ENERGY', value: 2 },
      { type: 'DRAW', value: 1 },
    ],
    description: 'Take 3 damage. Gain 2 Energy this turn. Draw 1 card.',
    flavorText: 'The pain becomes motion.',
    characterId: 'subject',
  },
];

export const oracleCards: Card[] = [
  {
    id: uuidv4(),
    name: 'Foreseen Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'CONDITIONAL_DAMAGE', value: 3 },
    ],
    description: 'Deal 6 damage. If you played a Skill this turn, deal 3 additional damage.',
    flavorText: 'I saw this moment coming.',
    characterId: 'oracle',
  },
  {
    id: uuidv4(),
    name: 'Prophetic Defense',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 5, target: 'SELF' },
      { type: 'SCRY', value: 2 },
    ],
    description: 'Gain 5 Block. Scry 2.',
    flavorText: 'The future reveals itself to those who listen.',
    characterId: 'oracle',
  },
  {
    id: uuidv4(),
    name: 'Fate Manipulation',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'DISCARD', value: 1 },
    ],
    description: 'Draw 2 cards. Discard 1 card.',
    flavorText: 'Change is a matter of perspective.',
    characterId: 'oracle',
  },
  {
    id: uuidv4(),
    name: 'Divination',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [{ type: 'SCRY_PER_TURN', value: 2 }],
    description: 'At the start of your turn, Scry 2.',
    flavorText: 'I see all possible futures. This one leads to freedom.',
    characterId: 'oracle',
  },
  {
    id: uuidv4(),
    name: 'Forked Timeline',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 1 },
      { type: 'RETAIN_CARDS', value: 1 },
    ],
    description: 'Draw 1 card. Retain 1 card each turn.',
    flavorText: 'Keep the future that keeps you alive.',
    characterId: 'oracle',
  },
];

// ============================================
// NEUTRAL CARDS
// ============================================

export const neutralCards: Card[] = [
  // Attack Cards
  {
    id: uuidv4(),
    name: 'Throw Object',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 0,
    effects: [
      { type: 'DAMAGE', value: 4, target: 'ENEMY' }
    ],
    description: 'Deal 4 damage.',
    flavorText: 'Anything within reach becomes a projectile.',
  },
  {
    id: uuidv4(),
    name: 'Desperate Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 9, target: 'ENEMY' }
    ],
    description: 'Deal 9 damage.',
    flavorText: 'When there\'s nothing left to lose.',
  },
  {
    id: uuidv4(),
    name: 'Loose Brick',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 5, target: 'ENEMY' },
      { type: 'APPLY_WEAK', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal 5 damage. Apply 1 Weak.',
    flavorText: 'The prison gives you weapons if you know where to look.',
  },
  {
    id: uuidv4(),
    name: 'Crowbar Swing',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 2,
    effects: [
      { type: 'DAMAGE', value: 13, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal 13 damage. Apply 1 Vulnerable.',
    flavorText: 'Opens doors. Opens skulls.',
  },
  // Skill Cards
  {
    id: uuidv4(),
    name: 'Dodge',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 8, target: 'SELF' }
    ],
    description: 'Gain 8 Block.',
    flavorText: 'Duck, weave, survive.',
  },
  {
    id: uuidv4(),
    name: 'Makeshift Shield',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 6, target: 'SELF' },
      { type: 'DRAW_NEXT_TURN', value: 1 },
    ],
    description: 'Gain 6 Block. Next turn, draw 1 additional card.',
    flavorText: 'A tray, a clipboard, a prayer.',
  },
  {
    id: uuidv4(),
    name: 'Scavenge',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'GOLD', value: 8 },
      { type: 'HEAL', value: 3 }
    ],
    description: 'Gain 8 Gold and heal 3 HP.',
    flavorText: 'Every corner hides something useful.',
  },
  {
    id: uuidv4(),
    name: 'Rest',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL', value: 4 },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Heal 4 HP. Draw 1 card.',
    flavorText: 'Even in the chaos, find a moment of peace.',
  },
  {
    id: uuidv4(),
    name: 'Contraband Map',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'BLOCK', value: 3, target: 'SELF' },
    ],
    description: 'Draw 2 cards. Gain 3 Block.',
    flavorText: 'Not accurate. Still useful.',
  },
  {
    id: uuidv4(),
    name: 'False Orders',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_WEAK', value: 1, target: 'ALL_ENEMIES' },
      { type: 'DRAW', value: 1 },
    ],
    description: 'Apply 1 Weak to ALL enemies. Draw 1 card.',
    flavorText: 'A confident voice can move a whole wing.',
  },
  {
    id: uuidv4(),
    name: 'Wire Snare',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_BLEED', value: 3, target: 'ENEMY' },
      { type: 'BLOCK', value: 4, target: 'SELF' },
    ],
    description: 'Apply 3 Bleed. Gain 4 Block.',
    flavorText: 'A trap does not need to be pretty.',
  },
  {
    id: uuidv4(),
    name: 'Decoy Route',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'DISCARD_DRAW', value: 1 },
      { type: 'ENERGY', value: 1 },
    ],
    description: 'Discard 1 card, then draw 1 card. Gain 1 Energy this turn.',
    flavorText: 'Let them chase the version of you that already left.',
  },
  {
    id: uuidv4(),
    name: 'Guard Uniform',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 5, target: 'SELF' },
      { type: 'APPLY_WEAK', value: 1, target: 'ALL_ENEMIES' },
    ],
    description: 'Gain 5 Block. Apply 1 Weak to ALL enemies.',
    flavorText: 'Most people see the outfit before the face.',
  },
  {
    id: uuidv4(),
    name: 'Adrenaline Rush',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 0,
    effects: [
      { type: 'ENERGY', value: 1 },
      { type: 'DRAW', value: 1 }
    ],
    description: 'Gain 1 Energy this turn. Draw 1 card.',
    flavorText: 'One clean breath before everything moves.',
  },
  {
    id: uuidv4(),
    name: 'Improvised Stimulant',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'ENERGY', value: 2 }
    ],
    description: 'Gain 2 Energy this turn.',
    flavorText: 'Not healthy. Very useful.',
  },
  {
    id: uuidv4(),
    name: 'Smuggled Battery',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 0,
    effects: [
      { type: 'ENERGY', value: 1 },
      { type: 'DRAW_NEXT_TURN', value: 1 },
    ],
    description: 'Gain 1 Energy this turn. Next turn, draw 1 additional card.',
    flavorText: 'Small charge. Big timing.',
  },
  {
    id: uuidv4(),
    name: 'Emergency Ration',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'HEAL', value: 3 },
      { type: 'ENERGY', value: 1 },
    ],
    description: 'Heal 3 HP. Gain 1 Energy this turn.',
    flavorText: 'Terrible taste. Excellent timing.',
  },
  {
    id: uuidv4(),
    name: 'Open The Wound',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE_PER_BLEED', value: 2, target: 'ENEMY' },
    ],
    description: 'Deal 2 damage for each Bleed on the target.',
    flavorText: 'Pressure where they are already hurt.',
  },
  {
    id: uuidv4(),
    name: 'Toxic Leverage',
    type: CardType.ATTACK,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE_PER_POISON', value: 2, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal 2 damage for each Poison on the target. Apply 1 Vulnerable.',
    flavorText: 'The antidote is cooperation.',
  },
  {
    id: uuidv4(),
    name: 'Bunker Break',
    type: CardType.ATTACK,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE_EQUAL_TO_BLOCK', value: 1, target: 'ENEMY' },
    ],
    description: 'Deal damage equal to your current Block.',
    flavorText: 'Turn defense into momentum.',
  },
  {
    id: uuidv4(),
    name: 'Chain The Route',
    type: CardType.SKILL,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'ENERGY', value: 1 },
      { type: 'RETAIN_CARDS', value: 1 },
    ],
    description: 'Draw 2 cards. Gain 1 Energy. Retain 1 card each turn.',
    flavorText: 'One escape plan becomes three.',
  },
  // Power Cards
  {
    id: uuidv4(),
    name: 'Determination',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'DAMAGE_REDUCTION', value: 1 },
      { type: 'BUFF_STRENGTH', value: 1, target: 'SELF' }
    ],
    description: 'Reduce all damage taken by 1. Gain 1 Strength.',
    flavorText: 'I will not break.',
  },
  {
    id: uuidv4(),
    name: 'Second Wind',
    type: CardType.POWER,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK_PER_TURN', value: 3 }
    ],
    description: 'At the start of your turn, gain 3 Block.',
    flavorText: 'Keep breathing. Keep fighting.',
  },
  {
    id: uuidv4(),
    name: 'Safehouse Rhythm',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'RETAIN_CARDS', value: 1 },
      { type: 'BLOCK_PER_TURN', value: 2 },
    ],
    description: 'Retain 1 card each turn. At the start of your turn, gain 2 Block.',
    flavorText: 'Every escape needs somewhere to pause.',
  },
  {
    id: uuidv4(),
    name: 'Last Burst',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 1,
    effects: [
      { type: 'STRENGTH_WHEN_LOW_HP', value: 2 },
      { type: 'DRAW_PER_TURN', value: 1 },
    ],
    description: 'If below half HP now, gain 2 Strength. Draw 1 additional card each turn.',
    flavorText: 'Freedom gets louder when you are almost out of breath.',
  },
];

// ============================================
// ALL CARDS COMBINED
// ============================================

export const allCards: Card[] = [
  ...prisonerCards, 
  ...brawlerCards, 
  ...shadowCards,
  ...medicCards,
  ...technicianCards,
  ...architectCards,
  ...hackerCards,
  ...subjectCards,
  ...oracleCards,
  ...neutralCards
];

// Helper function to get cards by character
export const getCardsByCharacter = (characterId: string): Card[] => {
  switch (characterId) {
    case 'prisoner':
      return prisonerCards;
    case 'brawler':
      return brawlerCards;
    case 'shadow':
      return shadowCards;
    case 'medic':
      return medicCards;
    case 'technician':
      return technicianCards;
    default:
      return neutralCards;
  }
};

// Helper to get random cards for rewards
export const getRandomRewardCards = (count: number, excludeIds: string[] = []): Card[] => {
  const available = allCards.filter(c => !excludeIds.includes(c.id) && !basicCards.some(b => b.name === c.name));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(card => ({
    ...card,
    id: uuidv4() // Give each card a unique ID
  }));
};
