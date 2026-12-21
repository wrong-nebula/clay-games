import { v4 as uuidv4 } from 'uuid';
import type { Character } from '../core/types';
import { CardRarity, CardType } from '../core/types';

// Hidden characters that can be unlocked through special relic interactions
export const hiddenCharacters: Character[] = [
  {
    id: 'architect',
    name: 'The Architect',
    description: 'Former prison designer who knows all the secret passages and structural weaknesses.',
    maxHealth: 70,
    currentHealth: 70,
    energy: 3,
    maxEnergy: 3,
    block: 0,
    statusEffects: {
      strength: 0,
      dexterity: 0,
      weak: 0,
      vulnerable: 0,
      bleed: 0,
      poison: 0,
      energyNextTurn: 0
    },
    startingDeck: [
      {
        id: uuidv4(),
        name: 'Blueprint Analysis',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Draw 2 cards. If you drew any Skill cards, gain 1 energy.',
        effects: [
          { type: 'DRAW', value: 2 },
          { type: 'CONDITIONAL_ENERGY', condition: 'DREW_SKILL', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Structural Weakness',
        type: CardType.ATTACK,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Deal 6 damage. Apply 1 Vulnerable.',
        effects: [
          { type: 'DAMAGE', value: 6 },
          { type: 'APPLY_VULNERABLE', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Secret Passage',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Gain 7 Block. Next turn, draw 1 additional card.',
        effects: [
          { type: 'BLOCK', value: 7 },
          { type: 'DRAW_NEXT_TURN', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Reinforced Design',
        type: CardType.POWER,
        rarity: CardRarity.STARTER,
        energy: 2,
        description: 'At the start of your turn, gain 3 Block.',
        effects: [
          { type: 'BLOCK_PER_TURN', value: 3 }
        ]
      }
    ],
    unlockRequirements: {
      relics: ['prison_blueprint'],
      events: ['secret_passage_discovery']
    },
    specialAbility: {
      name: 'Master Builder',
      description: 'Once per floor, can reinforce a room to gain additional rewards.',
      effect: (state) => {
        // Implementation would allow reinforcing a room for better rewards
        return state;
      }
    }
  },
  {
    id: 'hacker',
    name: 'The Hacker',
    description: 'Tech genius imprisoned for cybercrimes who can manipulate prison security systems.',
    maxHealth: 65,
    currentHealth: 65,
    energy: 3,
    maxEnergy: 3,
    block: 0,
    statusEffects: {
      strength: 0,
      dexterity: 0,
      weak: 0,
      vulnerable: 0,
      bleed: 0,
      poison: 0,
      energyNextTurn: 0
    },
    startingDeck: [
      {
        id: uuidv4(),
        name: 'System Breach',
        type: CardType.ATTACK,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Deal 5 damage. Look at the top 3 cards of your draw pile and put one into your hand.',
        effects: [
          { type: 'DAMAGE', value: 5 },
          { type: 'SCRY', value: 3 },
          { type: 'DRAW_FROM_SCRY', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Firewall',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Gain 8 Block. If you have a Power card in hand, gain 2 additional Block.',
        effects: [
          { type: 'BLOCK', value: 8 },
          { type: 'CONDITIONAL_BLOCK', condition: 'HAVE_POWER', value: 2 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Code Injection',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Apply 2 Weak and 2 Vulnerable to an enemy.',
        effects: [
          { type: 'APPLY_WEAK', value: 2 },
          { type: 'APPLY_VULNERABLE', value: 2 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Backdoor Access',
        type: CardType.POWER,
        rarity: CardRarity.STARTER,
        energy: 2,
        description: 'At the start of your turn, add a random Skill card to your hand.',
        effects: [
          { type: 'ADD_RANDOM_SKILL_PER_TURN', value: 1 }
        ]
      }
    ],
    unlockRequirements: {
      relics: ['makeshift_radio', 'security_override'],
      events: ['encrypted_message_decoded']
    },
    specialAbility: {
      name: 'System Override',
      description: 'Once per combat, can "hack" an enemy to skip its next turn.',
      effect: (state) => {
        // Implementation would allow skipping enemy turn
        return state;
      }
    }
  },
  {
    id: 'subject',
    name: 'The Subject',
    description: 'Victim of prison experiments who developed unusual abilities as a result.',
    maxHealth: 60,
    currentHealth: 60,
    energy: 3,
    maxEnergy: 3,
    block: 0,
    statusEffects: {
      strength: 0,
      dexterity: 0,
      weak: 0,
      vulnerable: 0,
      bleed: 0,
      poison: 0,
      energyNextTurn: 0
    },
    startingDeck: [
      {
        id: uuidv4(),
        name: 'Unstable Power',
        type: CardType.ATTACK,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Deal 8 damage. Take 2 damage.',
        effects: [
          { type: 'DAMAGE', value: 8 },
          { type: 'SELF_DAMAGE', value: 2 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Adaptive Mutation',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Gain 6 Block. Heal 2 HP.',
        effects: [
          { type: 'BLOCK', value: 6 },
          { type: 'HEAL', value: 2 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Experimental Toxin',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Apply 4 Poison. Gain 1 Energy this turn.',
        effects: [
          { type: 'APPLY_POISON', value: 4 },
          { type: 'ENERGY', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Genetic Enhancement',
        type: CardType.POWER,
        rarity: CardRarity.STARTER,
        energy: 2,
        description: 'Gain 2 Strength. At the end of your turn, lose 1 HP.',
        effects: [
          { type: 'GAIN_STRENGTH', value: 2 },
          { type: 'LOSE_HP_PER_TURN', value: 1 }
        ]
      }
    ],
    unlockRequirements: {
      relics: ['experimental_serum', 'wardens_ledger'],
      events: ['project_rebirth_discovery']
    },
    specialAbility: {
      name: 'Metamorphosis',
      description: 'When below 50% HP, gain increased Strength and Dexterity.',
      effect: (state) => {
        // Implementation would add buffs when health is low
        return state;
      }
    }
  },
  {
    id: 'oracle',
    name: 'The Oracle',
    description: 'Mysterious prisoner with seemingly prophetic abilities and knowledge of the prison\'s secrets.',
    maxHealth: 55,
    currentHealth: 55,
    energy: 3,
    maxEnergy: 3,
    block: 0,
    statusEffects: {
      strength: 0,
      dexterity: 0,
      weak: 0,
      vulnerable: 0,
      bleed: 0,
      poison: 0,
      energyNextTurn: 0
    },
    startingDeck: [
      {
        id: uuidv4(),
        name: 'Foreseen Strike',
        type: CardType.ATTACK,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Deal 6 damage. If you played a Skill this turn, deal 3 additional damage.',
        effects: [
          { type: 'DAMAGE', value: 6 },
          { type: 'CONDITIONAL_DAMAGE', condition: 'PLAYED_SKILL', value: 3 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Prophetic Defense',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Gain 5 Block. Scry 2.',
        effects: [
          { type: 'BLOCK', value: 5 },
          { type: 'SCRY', value: 2 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Fate Manipulation',
        type: CardType.SKILL,
        rarity: CardRarity.STARTER,
        energy: 1,
        description: 'Draw 2 cards. Discard 1 card.',
        effects: [
          { type: 'DRAW', value: 2 },
          { type: 'DISCARD', value: 1 }
        ]
      },
      {
        id: uuidv4(),
        name: 'Divination',
        type: CardType.POWER,
        rarity: CardRarity.STARTER,
        energy: 2,
        description: 'At the start of your turn, Scry 2.',
        effects: [
          { type: 'SCRY_PER_TURN', value: 2 }
        ]
      }
    ],
    unlockRequirements: {
      relics: ['freedom_amulet'],
      events: ['ancient_ritual_completed']
    },
    specialAbility: {
      name: 'Precognition',
      description: 'Can see upcoming events on the map and preview enemy intents for the next two turns.',
      effect: (state) => {
        // Implementation would reveal future events and intents
        return state;
      }
    }
  }
]; 