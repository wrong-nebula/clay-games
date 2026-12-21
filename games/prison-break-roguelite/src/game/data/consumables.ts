import type { Consumable } from '../core/types';
import { CardRarity } from '../core/types';

export const consumables: Consumable[] = [
  {
    id: 'smoke_bomb',
    name: 'Smoke Bomb',
    description: 'Apply 2 Weak to all enemies.',
    rarity: CardRarity.COMMON,
    effectType: 'WEAK_ALL',
    value: 2,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/stealth.webp',
  },
  {
    id: 'shiv_kit',
    name: 'Shiv Kit',
    description: 'Deal 12 damage to the selected enemy.',
    rarity: CardRarity.COMMON,
    effectType: 'DAMAGE',
    value: 12,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/battle.webp',
  },
  {
    id: 'painkillers',
    name: 'Painkillers',
    description: 'Heal 10 HP immediately.',
    rarity: CardRarity.COMMON,
    effectType: 'HEAL',
    value: 10,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/health.webp',
  },
  {
    id: 'battery_pack',
    name: 'Battery Pack',
    description: 'Gain 2 Energy this turn.',
    rarity: CardRarity.UNCOMMON,
    effectType: 'ENERGY',
    value: 2,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/energy.webp',
  },
  {
    id: 'flashbang',
    name: 'Flashbang',
    description: 'Apply 2 Vulnerable to the selected enemy.',
    rarity: CardRarity.UNCOMMON,
    effectType: 'VULNERABLE',
    value: 2,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/debuff.webp',
  },
  {
    id: 'hidden_stash',
    name: 'Hidden Stash',
    description: 'Draw 2 cards.',
    rarity: CardRarity.UNCOMMON,
    effectType: 'DRAW',
    value: 2,
    imageUrl: '/clay-games/prison-break-roguelite/assets/images/ui/icons/deck.webp',
  },
];

export const getRandomConsumable = (floorLevel = 1): Consumable => {
  const pool = consumables.filter(consumable => (
    consumable.rarity === CardRarity.COMMON || floorLevel >= 2
  ));
  const template = pool[Math.floor(Math.random() * pool.length)] || consumables[0];
  return {
    ...template,
    id: `${template.id}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  };
};
