import type { Character } from '../core/types';
import { CardType, CardRarity } from '../core/types';
import { v4 as uuidv4 } from 'uuid';
import { prisonerCards, brawlerCards, shadowCards } from './cards';
import { isCharacterUnlocked } from '../state/unlockSystem';

// Hidden character starting decks
const architectCards = [
  {
    id: uuidv4(),
    name: 'Blueprint Analysis',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'CONDITIONAL_ENERGY', value: 1 }
    ],
    description: 'Draw 2 cards. If you drew any Skill cards, gain 1 energy.',
    flavorText: 'Every wall has a weakness.',
    characterId: 'architect'
  },
  {
    id: uuidv4(),
    name: 'Structural Weakness',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'APPLY_STATUS', value: 1, target: 'ENEMY' }
    ],
    description: 'Deal 6 damage. Apply 1 Vulnerable.',
    flavorText: 'I built this place. I know where it breaks.',
    characterId: 'architect'
  },
  {
    id: uuidv4(),
    name: 'Secret Passage',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 7, target: 'SELF' },
      { type: 'DRAW_NEXT_TURN', value: 1 }
    ],
    description: 'Gain 7 Block. Next turn, draw 1 additional card.',
    flavorText: 'The blueprints show paths no one else knows.',
    characterId: 'architect'
  },
  {
    id: uuidv4(),
    name: 'Reinforced Design',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'BLOCK_PER_TURN', value: 3 }
    ],
    description: 'At the start of your turn, gain 3 Block.',
    flavorText: 'Built to last. Just like me.',
    characterId: 'architect'
  }
];

const hackerCards = [
  {
    id: uuidv4(),
    name: 'System Breach',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 5, target: 'ENEMY' },
      { type: 'SCRY', value: 3 }
    ],
    description: 'Deal 5 damage. Look at the top 3 cards of your draw pile.',
    flavorText: 'Every system has a backdoor.',
    characterId: 'hacker'
  },
  {
    id: uuidv4(),
    name: 'Firewall',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 8, target: 'SELF' },
      { type: 'CONDITIONAL_BLOCK', value: 2 }
    ],
    description: 'Gain 8 Block. If you have a Power card in hand, gain 2 additional Block.',
    flavorText: 'Protection through obscurity.',
    characterId: 'hacker'
  },
  {
    id: uuidv4(),
    name: 'Code Injection',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_STATUS', value: 2, target: 'ENEMY' },
      { type: 'APPLY_VULNERABLE', value: 2, target: 'ENEMY' }
    ],
    description: 'Apply 2 Weak and 2 Vulnerable to an enemy.',
    flavorText: 'A few lines of code can bring down an empire.',
    characterId: 'hacker'
  },
  {
    id: uuidv4(),
    name: 'Backdoor Access',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'ADD_RANDOM_SKILL_PER_TURN', value: 1 }
    ],
    description: 'At the start of your turn, add a random Skill card to your hand.',
    flavorText: 'I left myself an exit. Several, actually.',
    characterId: 'hacker'
  }
];

const subjectCards = [
  {
    id: uuidv4(),
    name: 'Unstable Power',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 8, target: 'ENEMY' },
      { type: 'DAMAGE_SELF', value: 2 }
    ],
    description: 'Deal 8 damage. Take 2 damage.',
    flavorText: 'The serum courses through my veins.',
    characterId: 'subject'
  },
  {
    id: uuidv4(),
    name: 'Adaptive Mutation',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 6, target: 'SELF' },
      { type: 'HEAL', value: 2 }
    ],
    description: 'Gain 6 Block. Heal 2 HP.',
    flavorText: 'My body remembers. It adapts.',
    characterId: 'subject'
  },
  {
    id: uuidv4(),
    name: 'Experimental Toxin',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'APPLY_STATUS', value: 4, target: 'ENEMY' },
      { type: 'ENERGY', value: 1 }
    ],
    description: 'Apply 4 Poison. Gain 1 Energy this turn.',
    flavorText: 'They made me a weapon. Now I choose my targets.',
    characterId: 'subject'
  },
  {
    id: uuidv4(),
    name: 'Genetic Enhancement',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'BUFF_STRENGTH', value: 2, target: 'SELF' },
      { type: 'LOSE_HP_PER_TURN', value: 1 }
    ],
    description: 'Gain 2 Strength. At the end of your turn, lose 1 HP.',
    flavorText: 'Power has its price.',
    characterId: 'subject'
  }
];

const oracleCards = [
  {
    id: uuidv4(),
    name: 'Foreseen Strike',
    type: CardType.ATTACK,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'DAMAGE', value: 6, target: 'ENEMY' },
      { type: 'CONDITIONAL_DAMAGE', value: 3 }
    ],
    description: 'Deal 6 damage. If you played a Skill this turn, deal 3 additional damage.',
    flavorText: 'I saw this moment coming.',
    characterId: 'oracle'
  },
  {
    id: uuidv4(),
    name: 'Prophetic Defense',
    type: CardType.SKILL,
    rarity: CardRarity.COMMON,
    energyCost: 1,
    effects: [
      { type: 'BLOCK', value: 5, target: 'SELF' },
      { type: 'SCRY', value: 2 }
    ],
    description: 'Gain 5 Block. Scry 2.',
    flavorText: 'The future reveals itself to those who listen.',
    characterId: 'oracle'
  },
  {
    id: uuidv4(),
    name: 'Fate Manipulation',
    type: CardType.SKILL,
    rarity: CardRarity.UNCOMMON,
    energyCost: 1,
    effects: [
      { type: 'DRAW', value: 2 },
      { type: 'DISCARD', value: 1 }
    ],
    description: 'Draw 2 cards. Discard 1 card.',
    flavorText: 'Change is a matter of perspective.',
    characterId: 'oracle'
  },
  {
    id: uuidv4(),
    name: 'Divination',
    type: CardType.POWER,
    rarity: CardRarity.RARE,
    energyCost: 2,
    effects: [
      { type: 'SCRY_PER_TURN', value: 2 }
    ],
    description: 'At the start of your turn, Scry 2.',
    flavorText: 'I see all possible futures. This one leads to freedom.',
    characterId: 'oracle'
  }
];

// Base characters with starting decks
const baseCharacters: Character[] = [
  {
    id: 'prisoner',
    name: 'The Prisoner',
    description: 'A former thief with a knack for lockpicking and quick escapes. Balanced playstyle with a mix of attack and defense.',
    stats: {
      maxHealth: 70,
      currentHealth: 70,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: prisonerCards.slice(0, 10),
    unlocked: true,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/prisoner.webp',
  },
  {
    id: 'brawler',
    name: 'The Brawler',
    description: 'A tough inmate who solves problems with his fists. High damage output but limited defense.',
    stats: {
      maxHealth: 85,
      currentHealth: 85,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: brawlerCards.slice(0, 10),
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/brawler.webp',
  },
  {
    id: 'shadow',
    name: 'The Shadow',
    description: 'A mysterious inmate skilled in stealth and poison. Specializes in debuffs and damage over time.',
    stats: {
      maxHealth: 60,
      currentHealth: 60,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: shadowCards.slice(0, 10),
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/shadow.webp',
  },
];

// Hidden characters - require special conditions to unlock
const hiddenCharacters: Character[] = [
  {
    id: 'architect',
    name: 'The Architect',
    description: 'Former prison designer who knows all the secret passages and structural weaknesses. Specializes in Block and card draw.',
    stats: {
      maxHealth: 70,
      currentHealth: 70,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: [...architectCards, ...prisonerCards.slice(0, 6)],
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/architect.webp',
  },
  {
    id: 'hacker',
    name: 'The Hacker',
    description: 'Tech genius imprisoned for cybercrimes who can manipulate prison security systems. Master of deck manipulation.',
    stats: {
      maxHealth: 65,
      currentHealth: 65,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: [...hackerCards, ...prisonerCards.slice(0, 6)],
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/hacker.webp',
  },
  {
    id: 'subject',
    name: 'The Subject',
    description: 'Victim of prison experiments who developed unusual abilities. High risk, high reward playstyle with self-damage mechanics.',
    stats: {
      maxHealth: 60,
      currentHealth: 60,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: [...subjectCards, ...prisonerCards.slice(0, 6)],
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/subject.webp',
  },
  {
    id: 'oracle',
    name: 'The Oracle',
    description: 'Mysterious prisoner with seemingly prophetic abilities. Excels at predicting and controlling the flow of battle.',
    stats: {
      maxHealth: 55,
      currentHealth: 55,
      block: 0,
      energy: 4,
      maxEnergy: 4,
    },
    startingDeck: [...oracleCards, ...prisonerCards.slice(0, 6)],
    unlocked: false,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/characters/oracle.webp',
  },
];

// All characters combined
export const allCharacters: Character[] = [...baseCharacters, ...hiddenCharacters];

// Export function to get characters with their unlock status from the unlock system
export function getCharactersWithUnlockStatus(): Character[] {
  return allCharacters.map(char => ({
    ...char,
    unlocked: char.id === 'prisoner' ? true : isCharacterUnlocked(char.id)
  }));
}

// Export characters (base only for backward compatibility)
export const characters = baseCharacters;

// Export hidden characters separately
export { hiddenCharacters };

// Get character by ID
export function getCharacterById(id: string): Character | undefined {
  return allCharacters.find(c => c.id === id);
}

// Get available (unlocked) characters
export function getAvailableCharacters(): Character[] {
  return getCharactersWithUnlockStatus().filter(c => c.unlocked);
}

// Check if a character is a hidden character
export function isHiddenCharacter(characterId: string): boolean {
  return hiddenCharacters.some(c => c.id === characterId);
}
