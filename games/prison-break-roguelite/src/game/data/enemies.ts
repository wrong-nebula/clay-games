import type { Enemy, EnemyIntent } from '../core/types';

// Common enemy intents
const attackIntent: EnemyIntent = {
  type: 'ATTACK',
  value: 8,
  description: 'This enemy is preparing to attack for 8 damage.',
};

const defendIntent: EnemyIntent = {
  type: 'DEFEND',
  value: 5,
  description: 'This enemy is preparing to defend for 5 block.',
};

const buffIntent: EnemyIntent = {
  type: 'BUFF',
  value: 2,
  description: 'This enemy is preparing to buff itself with 2 strength.',
};

const debuffIntent: EnemyIntent = {
  type: 'DEBUFF',
  value: 1,
  description: 'This enemy is preparing to apply 1 weak to you.',
};

// Floor 1 Enemies
export const floorOneEnemies: Enemy[] = [
  {
    id: 'prison_guard',
    name: 'Prison Guard',
    stats: {
      maxHealth: 40,
      currentHealth: 40,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: attackIntent,
    possibleIntents: [
      attackIntent,
      {
        type: 'ATTACK',
        value: 10,
        description: 'This enemy is preparing a strong attack for 10 damage.',
      },
      defendIntent,
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/prison_guard.webp',
  },
  {
    id: 'guard_dog',
    name: 'Guard Dog',
    stats: {
      maxHealth: 25,
      currentHealth: 25,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 5,
      description: 'This enemy is preparing to attack for 5 damage and apply 2 bleed.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 5,
        description: 'This enemy is preparing to attack for 5 damage and apply 2 bleed.',
      },
      {
        type: 'ATTACK',
        value: 7,
        description: 'This enemy is preparing to attack for 7 damage.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/guard_dog.webp',
  },
  {
    id: 'corrupt_inmate',
    name: 'Corrupt Inmate',
    stats: {
      maxHealth: 30,
      currentHealth: 30,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: debuffIntent,
    possibleIntents: [
      attackIntent,
      debuffIntent,
      {
        type: 'SPECIAL',
        value: 0,
        description: 'This enemy is preparing to steal 5 gold from you.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/corrupt_inmate.webp',
  },
  {
    id: 'riot_leader',
    name: 'Riot Leader',
    stats: {
      maxHealth: 45,
      currentHealth: 45,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'BUFF',
      value: 1,
      description: 'The Riot Leader is rallying other inmates, gaining 1 strength.',
    },
    possibleIntents: [
      {
        type: 'BUFF',
        value: 1,
        description: 'The Riot Leader is rallying other inmates, gaining 1 strength.',
      },
      {
        type: 'ATTACK',
        value: 12,
        description: 'The Riot Leader is preparing a powerful attack for 12 damage.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Riot Leader is calling for backup. Another inmate may join the fight.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/riot_leader.webp',
  },
  {
    id: 'prison_snitch',
    name: 'Prison Snitch',
    stats: {
      maxHealth: 20,
      currentHealth: 20,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'DEBUFF',
      value: 2,
      description: 'The Snitch is preparing to reveal your weaknesses, applying 2 vulnerable.',
    },
    possibleIntents: [
      {
        type: 'DEBUFF',
        value: 2,
        description: 'The Snitch is preparing to reveal your weaknesses, applying 2 vulnerable.',
      },
      {
        type: 'ATTACK',
        value: 6,
        description: 'The Snitch is preparing a sneaky attack for 6 damage.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Snitch is calling for guards. Will apply 1 weak and 1 vulnerable.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/prison_snitch.webp',
  },
];

// Floor 1 Boss
export const floorOneBoss: Enemy = {
  id: 'block_warden',
  name: 'Block Warden',
  stats: {
    maxHealth: 115,
    currentHealth: 115,
    block: 0,
    energy: 0,
    maxEnergy: 0,
  },
  intent: {
    type: 'ATTACK',
    value: 16,
    description: 'The Block Warden is preparing to strike with his baton for 16 damage.',
  },
  possibleIntents: [
    {
      type: 'ATTACK',
      value: 16,
      description: 'The Block Warden is preparing to strike with his baton for 16 damage.',
    },
    {
      type: 'DEFEND',
      value: 12,
      description: 'The Block Warden is taking a defensive stance, gaining 12 block.',
    },
    {
      type: 'SPECIAL',
      value: 14,
      description: 'The Block Warden is calling a lockdown strike: 14 damage and 1 Vulnerable.',
    },
    {
      type: 'DEBUFF',
      value: 2,
      description: 'The Block Warden is barking orders that apply 2 Weak.',
    },
  ],
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/block_warden.webp',
};

// Floor 2 Enemies
export const floorTwoEnemies: Enemy[] = [
  {
    id: 'security_officer',
    name: 'Security Officer',
    stats: {
      maxHealth: 55,
      currentHealth: 55,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 12,
      description: 'The Security Officer is preparing to attack for 12 damage.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 12,
        description: 'The Security Officer is preparing to attack for 12 damage.',
      },
      {
        type: 'DEFEND',
        value: 8,
        description: 'The Security Officer is taking cover, gaining 8 block.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Security Officer is radioing for assistance. Will apply 2 vulnerable.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/security_officer.webp',
  },
  {
    id: 'surveillance_tech',
    name: 'Surveillance Technician',
    stats: {
      maxHealth: 35,
      currentHealth: 35,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'DEBUFF',
      value: 2,
      description: 'The Technician is tracking your movements, applying 2 vulnerable.',
    },
    possibleIntents: [
      {
        type: 'DEBUFF',
        value: 2,
        description: 'The Technician is tracking your movements, applying 2 vulnerable.',
      },
      {
        type: 'ATTACK',
        value: 8,
        description: 'The Technician is preparing to attack for 8 damage.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Technician is activating security protocols. Will gain 10 block and apply 1 weak.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/surveillance_tech.webp',
  },
  {
    id: 'prison_doctor',
    name: 'Prison Doctor',
    stats: {
      maxHealth: 40,
      currentHealth: 40,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'SPECIAL',
      value: 0,
      description: 'The Doctor is preparing a harmful injection. Will deal 5 damage and apply 2 poison.',
    },
    possibleIntents: [
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Doctor is preparing a harmful injection. Will deal 5 damage and apply 2 poison.',
      },
      {
        type: 'ATTACK',
        value: 7,
        description: 'The Doctor is preparing to attack with a scalpel for 7 damage.',
      },
      {
        type: 'BUFF',
        value: 10,
        description: 'The Doctor is using medical supplies to heal for 10 health.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/prison_doctor.webp',
  },
  {
    id: 'administrative_guard',
    name: 'Administrative Guard',
    stats: {
      maxHealth: 60,
      currentHealth: 60,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'DEFEND',
      value: 12,
      description: 'The Administrative Guard is taking a defensive stance, gaining 12 block.',
    },
    possibleIntents: [
      {
        type: 'DEFEND',
        value: 12,
        description: 'The Administrative Guard is taking a defensive stance, gaining 12 block.',
      },
      {
        type: 'ATTACK',
        value: 14,
        description: 'The Administrative Guard is preparing a powerful attack for 14 damage.',
      },
      {
        type: 'BUFF',
        value: 2,
        description: 'The Administrative Guard is focusing, gaining 2 strength.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/administrative_guard.webp',
  },
];

// Floor 2 Boss
export const floorTwoBoss: Enemy = {
  id: 'prison_warden',
  name: 'Prison Warden',
  stats: {
    maxHealth: 175,
    currentHealth: 175,
    block: 0,
    energy: 0,
    maxEnergy: 0,
  },
  intent: {
    type: 'BUFF',
    value: 2,
    description: 'The Warden is tightening command protocols, gaining 2 Strength.',
  },
  possibleIntents: [
    {
      type: 'BUFF',
      value: 2,
      description: 'The Warden is tightening command protocols, gaining 2 Strength.',
    },
    {
      type: 'ATTACK',
      value: 22,
      description: 'The Warden is preparing a baton-and-taser combo for 22 damage.',
    },
    {
      type: 'SPECIAL',
      value: 18,
      description: 'The Warden is ordering a focused response: 18 damage and 1 Vulnerable.',
    },
    {
      type: 'DEFEND',
      value: 20,
      description: 'The Warden is taking cover behind bulletproof glass, gaining 20 Block.',
    },
  ],
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/prison_warden.webp',
};

// Floor 3 Enemies
export const floorThreeEnemies: Enemy[] = [
  {
    id: 'riot_police',
    name: 'Riot Police',
    stats: {
      maxHealth: 70,
      currentHealth: 70,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'DEFEND',
      value: 15,
      description: 'The Riot Police is raising a shield, gaining 15 block.',
    },
    possibleIntents: [
      {
        type: 'DEFEND',
        value: 15,
        description: 'The Riot Police is raising a shield, gaining 15 block.',
      },
      {
        type: 'ATTACK',
        value: 16,
        description: 'The Riot Police is preparing to strike with a baton for 16 damage.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Riot Police is using tear gas. Will deal 8 damage to all characters and apply 1 weak.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/riot_police.webp',
  },
  {
    id: 'swat_officer',
    name: 'SWAT Officer',
    stats: {
      maxHealth: 65,
      currentHealth: 65,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 20,
      description: 'The SWAT Officer is aiming a taser, preparing to deal 20 damage.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 20,
        description: 'The SWAT Officer is aiming a taser, preparing to deal 20 damage.',
      },
      {
        type: 'DEFEND',
        value: 12,
        description: 'The SWAT Officer is taking cover, gaining 12 block.',
      },
      {
        type: 'DEBUFF',
        value: 2,
        description: 'The SWAT Officer is preparing to apply 2 vulnerable and 1 weak.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/swat_officer.webp',
  },
  {
    id: 'prison_sniper',
    name: 'Prison Sniper',
    stats: {
      maxHealth: 45,
      currentHealth: 45,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'SPECIAL',
      value: 0,
      description: 'The Sniper is taking aim. Will deal 25 damage next turn if not disrupted.',
    },
    possibleIntents: [
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Sniper is taking aim. Will deal 25 damage next turn if not disrupted.',
      },
      {
        type: 'ATTACK',
        value: 25,
        description: 'The Sniper fires a shot, dealing 25 damage.',
      },
      {
        type: 'DEFEND',
        value: 8,
        description: 'The Sniper is repositioning, gaining 8 block.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/prison_sniper.webp',
  },
  {
    id: 'k9_unit',
    name: 'K9 Unit',
    stats: {
      maxHealth: 50,
      currentHealth: 50,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 12,
      description: 'The K9 Unit is preparing to attack for 12 damage and apply 3 bleed.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 12,
        description: 'The K9 Unit is preparing to attack for 12 damage and apply 3 bleed.',
      },
      {
        type: 'BUFF',
        value: 2,
        description: 'The K9 Unit is becoming more aggressive, gaining 2 strength.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The K9 Unit is tracking your scent. Will apply 2 vulnerable and deal 8 damage.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/k9_unit.webp',
  },
];

// Floor 3 Boss
export const floorThreeBoss: Enemy = {
  id: 'chief_of_security',
  name: 'Chief of Security',
  stats: {
    maxHealth: 235,
    currentHealth: 235,
    block: 0,
    energy: 0,
    maxEnergy: 0,
  },
  intent: {
    type: 'SPECIAL',
    value: 20,
    description: 'The Chief of Security is coordinating a breach: 20 damage and 1 Vulnerable.',
  },
  possibleIntents: [
    {
      type: 'SPECIAL',
      value: 20,
      description: 'The Chief of Security is coordinating a breach: 20 damage and 1 Vulnerable.',
    },
    {
      type: 'ATTACK',
      value: 28,
      description: 'The Chief of Security is preparing a tactical strike for 28 damage.',
    },
    {
      type: 'DEFEND',
      value: 24,
      description: 'The Chief of Security is forming a shield line, gaining 24 Block.',
    },
    {
      type: 'DEBUFF',
      value: 3,
      description: 'The Chief of Security is exposing your route, applying 3 Weak.',
    }
  ],
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/chief_of_security.webp',
};

// Floor 4 Enemies
export const floorFourEnemies: Enemy[] = [
  {
    id: 'police_officer',
    name: 'Police Officer',
    stats: {
      maxHealth: 80,
      currentHealth: 80,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 18,
      description: 'The Police Officer is preparing to attack for 18 damage.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 18,
        description: 'The Police Officer is preparing to attack for 18 damage.',
      },
      {
        type: 'DEFEND',
        value: 14,
        description: 'The Police Officer is taking cover, gaining 14 block.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Police Officer is calling for backup. Will apply 2 vulnerable and gain 8 block.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/police_officer.webp',
  },
  {
    id: 'bounty_hunter',
    name: 'Bounty Hunter',
    stats: {
      maxHealth: 75,
      currentHealth: 75,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'SPECIAL',
      value: 0,
      description: 'The Bounty Hunter is tracking you. Will deal 15 damage and apply 2 bleed.',
    },
    possibleIntents: [
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Bounty Hunter is tracking you. Will deal 15 damage and apply 2 bleed.',
      },
      {
        type: 'ATTACK',
        value: 22,
        description: 'The Bounty Hunter is preparing a powerful attack for 22 damage.',
      },
      {
        type: 'BUFF',
        value: 3,
        description: 'The Bounty Hunter is focusing on the target, gaining 3 strength.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/bounty_hunter.webp',
  },
  {
    id: 'forest_ranger',
    name: 'Forest Ranger',
    stats: {
      maxHealth: 70,
      currentHealth: 70,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'ATTACK',
      value: 16,
      description: 'The Forest Ranger is preparing to attack for 16 damage.',
    },
    possibleIntents: [
      {
        type: 'ATTACK',
        value: 16,
        description: 'The Forest Ranger is preparing to attack for 16 damage.',
      },
      {
        type: 'DEFEND',
        value: 12,
        description: 'The Forest Ranger is taking cover behind a tree, gaining 12 block.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Forest Ranger is using knowledge of the terrain. Will gain 10 block and 2 strength.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/forest_ranger.webp',
  },
  {
    id: 'coast_guard',
    name: 'Coast Guard',
    stats: {
      maxHealth: 85,
      currentHealth: 85,
      block: 0,
      energy: 0,
      maxEnergy: 0,
    },
    intent: {
      type: 'DEFEND',
      value: 18,
      description: 'The Coast Guard is taking a defensive position, gaining 18 block.',
    },
    possibleIntents: [
      {
        type: 'DEFEND',
        value: 18,
        description: 'The Coast Guard is taking a defensive position, gaining 18 block.',
      },
      {
        type: 'ATTACK',
        value: 20,
        description: 'The Coast Guard is preparing a powerful attack for 20 damage.',
      },
      {
        type: 'SPECIAL',
        value: 0,
        description: 'The Coast Guard is calling for naval support. Will apply 2 weak and 2 vulnerable.',
      },
    ],
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/coast_guard.webp',
  },
];

// Floor 4 Boss
export const floorFourBoss: Enemy = {
  id: 'coast_guard_captain',
  name: 'Coast Guard Captain',
  stats: {
    maxHealth: 310,
    currentHealth: 310,
    block: 0,
    energy: 0,
    maxEnergy: 0,
  },
  intent: {
    type: 'ATTACK',
    value: 30,
    description: 'The Coast Guard Captain is preparing a rifle volley for 30 damage.',
  },
  possibleIntents: [
    {
      type: 'ATTACK',
      value: 30,
      description: 'The Coast Guard Captain is preparing a rifle volley for 30 damage.',
    },
    {
      type: 'SPECIAL',
      value: 26,
      description: 'The Coast Guard Captain is calling a perimeter sweep: 26 damage and 1 Vulnerable.',
    },
    {
      type: 'DEFEND',
      value: 30,
      description: 'The Coast Guard Captain is taking cover behind the cruiser, gaining 30 Block.',
    },
    {
      type: 'DEBUFF',
      value: 3,
      description: 'The Coast Guard Captain is pinning you down, applying 3 Weak.',
    }
  ],
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/enemies/coast_guard_captain.webp',
};

// All enemies combined
export const allEnemies = [
  ...floorOneEnemies, 
  floorOneBoss, 
  ...floorTwoEnemies, 
  floorTwoBoss, 
  ...floorThreeEnemies, 
  floorThreeBoss, 
  ...floorFourEnemies, 
  floorFourBoss
]; 