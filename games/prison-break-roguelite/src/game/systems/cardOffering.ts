import type { Card } from '../core/types';
import { CardRarity, CardType } from '../core/types';

export type BuildTag =
  | 'attack'
  | 'block'
  | 'debuff'
  | 'draw'
  | 'energy'
  | 'heal'
  | 'poison'
  | 'bleed'
  | 'strength'
  | 'dexterity'
  | 'power'
  | 'economy'
  | 'cardFlow'
  | 'scaling';

interface BuildProfile {
  tags: Map<BuildTag, number>;
  cardCount: number;
  attackCount: number;
  blockCount: number;
  averageCost: number;
}

const buildTagLabels: Record<BuildTag, string> = {
  attack: 'Attack pressure',
  block: 'Block defense',
  debuff: 'Debuff control',
  draw: 'Card draw',
  energy: 'Energy tempo',
  heal: 'Recovery',
  poison: 'Poison',
  bleed: 'Bleed',
  strength: 'Strength scaling',
  dexterity: 'Dexterity scaling',
  power: 'Power scaling',
  economy: 'Economy',
  cardFlow: 'Card flow',
  scaling: 'Long fight scaling',
};

const rarityScore: Record<CardRarity, number> = {
  [CardRarity.STARTER]: -2,
  [CardRarity.COMMON]: 0,
  [CardRarity.UNCOMMON]: 1.5,
  [CardRarity.RARE]: 2.5,
  [CardRarity.ELITE]: 3,
};

export const createCardInstance = (card: Card, source: string): Card => ({
  ...card,
  id: `${card.id}-${source}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
});

const upgradeNumericEffectValue = (value: number) => {
  if (value < 0) {
    // Negative values are usually costs/self-damage, so improvement means making them less punishing.
    return Math.min(0, value + Math.max(1, Math.ceil(Math.abs(value) * 0.25)));
  }

  return Math.max(value + 1, Math.ceil(value * 1.25));
};

export const upgradeCard = (card: Card, source = 'upgrade'): Card => ({
  ...getAuthoredUpgrade(card),
  id: `${card.id}-${source}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  upgraded: true,
});

const getAuthoredUpgrade = (card: Card): Card => {
  const baseName = card.name.replace(/\+$/, '');
  const fallback: Card = {
    ...card,
    energyCost: card.energyCost && card.energyCost >= 2 ? card.energyCost - 1 : card.energyCost,
    effects: card.effects.map(effect => ({
      ...effect,
      value: typeof effect.value === 'number' ? upgradeNumericEffectValue(effect.value) : effect.value,
    })),
    name: card.upgraded || card.name.endsWith('+') ? card.name : `${card.name}+`,
    description: card.description.includes('Improved.')
      ? card.description
      : `${card.description} Improved.`,
  };

  switch (baseName) {
    case 'Strike':
      return {
        ...fallback,
        effects: [{ type: 'DAMAGE', value: 9, target: 'ENEMY' }],
        description: 'Deal 9 damage.',
      };
    case 'Defend':
      return {
        ...fallback,
        effects: [{ type: 'BLOCK', value: 8, target: 'SELF' }],
        description: 'Gain 8 Block.',
      };
    case 'Quick Jab':
      return {
        ...fallback,
        effects: [{ type: 'DAMAGE', value: 5, target: 'ENEMY' }],
        description: 'Deal 5 damage.',
      };
    case 'Shiv':
      return {
        ...fallback,
        energyCost: 0,
        effects: [
          { type: 'DAMAGE', value: 5, target: 'ENEMY' },
          { type: 'APPLY_BLEED', value: 3, target: 'ENEMY' },
        ],
        description: 'Deal 5 damage and apply 3 Bleed. Costs 0.',
      };
    case 'Calculated Strike':
      return {
        ...fallback,
        effects: [
          { type: 'DAMAGE', value: 7, target: 'ENEMY' },
          { type: 'DRAW', value: 1 },
        ],
        description: 'Deal 7 damage. Draw 1 card.',
      };
    case 'Makeshift Shield':
      return {
        ...fallback,
        effects: [
          { type: 'BLOCK', value: 10, target: 'SELF' },
          { type: 'DRAW', value: 1 },
        ],
        description: 'Gain 10 Block. Draw 1 card.',
      };
    case 'Smuggled Battery':
      return {
        ...fallback,
        effects: [
          { type: 'GAIN_ENERGY', value: 2, target: 'SELF' },
          { type: 'DRAW', value: 1 },
        ],
        description: 'Gain 2 Energy. Draw 1 card.',
      };
    case 'Decoy Route':
      return {
        ...fallback,
        effects: [
          { type: 'BLOCK', value: 6, target: 'SELF' },
          { type: 'APPLY_WEAK', value: 2, target: 'ENEMY' },
        ],
        description: 'Gain 6 Block. Apply 2 Weak.',
      };
    default:
      return fallback;
  }
};

export const getCardBuildTags = (card: Card): BuildTag[] => {
  const tags = new Set<BuildTag>();

  if (card.type === CardType.ATTACK) tags.add('attack');
  if (card.type === CardType.POWER) {
    tags.add('power');
    tags.add('scaling');
  }

  for (const effect of card.effects) {
    switch (effect.type) {
      case 'BLOCK':
      case 'BLOCK_PER_TURN':
      case 'DAMAGE_EQUAL_TO_BLOCK':
        tags.add('block');
        break;
      case 'DRAW':
      case 'DRAW_NEXT_TURN':
      case 'DRAW_PER_TURN':
      case 'SCRY':
      case 'SCRY_PER_TURN':
        tags.add('draw');
        tags.add('cardFlow');
        break;
      case 'DISCARD_DRAW':
      case 'DISCARD':
      case 'EXHAUST_DRAW':
      case 'RETAIN_CARDS':
      case 'ADD_TEMP_CARD':
      case 'ADD_RANDOM_CARD_PER_TURN':
      case 'ADD_RANDOM_SKILL_PER_TURN':
      case 'UPGRADE_RANDOM_PER_TURN':
        tags.add('cardFlow');
        break;
      case 'ENERGY':
      case 'CONDITIONAL_ENERGY':
      case 'GAIN_ENERGY':
        tags.add('energy');
        break;
      case 'HEAL':
      case 'HEAL_PER_TURN':
      case 'DOUBLE_HEAL':
      case 'HEAL_ON_KILL':
        tags.add('heal');
        break;
      case 'APPLY_POISON':
      case 'POISON_ON_ATTACK':
        tags.add('poison');
        tags.add('debuff');
        break;
      case 'APPLY_STATUS':
        if (card.description.toLowerCase().includes('poison')) tags.add('poison');
        if (card.description.toLowerCase().includes('bleed')) tags.add('bleed');
        tags.add('debuff');
        break;
      case 'APPLY_BLEED':
        tags.add('bleed');
        tags.add('debuff');
        break;
      case 'APPLY_WEAK':
      case 'APPLY_VULNERABLE':
      case 'DAMAGE_IF_DEBUFFED':
      case 'REMOVE_BUFF':
        tags.add('debuff');
        break;
      case 'BUFF_STRENGTH':
      case 'GAIN_STRENGTH':
      case 'STRENGTH_ON_KILL':
      case 'STRENGTH_WHEN_LOW_HP':
        tags.add('strength');
        tags.add('scaling');
        break;
      case 'BUFF_DEXTERITY':
      case 'CONDITIONAL_BLOCK':
        tags.add('dexterity');
        tags.add('block');
        tags.add('scaling');
        break;
      case 'GOLD':
        tags.add('economy');
        break;
      case 'DAMAGE_REDUCTION':
      case 'LOSE_HP_PER_TURN':
        tags.add('block');
        tags.add('scaling');
        break;
    }
  }

  return [...tags];
};

export const getDeckBuildProfile = (deck: Card[]): BuildProfile => {
  const tags = new Map<BuildTag, number>();
  let totalCost = 0;
  let attackCount = 0;
  let blockCount = 0;

  for (const card of deck) {
    totalCost += card.energyCost || 0;
    if (card.type === CardType.ATTACK) attackCount += 1;
    const cardTags = getCardBuildTags(card);
    if (cardTags.includes('block')) blockCount += 1;
    for (const tag of cardTags) {
      tags.set(tag, (tags.get(tag) || 0) + 1);
    }
  }

  return {
    tags,
    cardCount: deck.length,
    attackCount,
    blockCount,
    averageCost: deck.length > 0 ? totalCost / deck.length : 1,
  };
};

export const getDeckBuildSummary = (deck: Card[]) => {
  const profile = getDeckBuildProfile(deck);
  const topTags = [...profile.tags.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag]) => tag);

  const primaryTag = topTags[0];
  const missingPieces: BuildTag[] = [];
  if (profile.blockCount < 4) missingPieces.push('block');
  if (profile.attackCount < 5) missingPieces.push('attack');
  if (profile.averageCost > 1.35) missingPieces.push('energy');
  if (!profile.tags.has('scaling')) missingPieces.push('scaling');

  return {
    title: primaryTag ? buildTagLabels[primaryTag] : 'Flexible escape plan',
    tags: topTags,
    tagLabels: topTags.map(tag => buildTagLabels[tag]),
    missingPieces,
    missingLabels: missingPieces.map(tag => buildTagLabels[tag]),
    averageCost: profile.averageCost,
  };
};

export const explainCardFit = (card: Card, deck: Card[]) => {
  const cardTags = getCardBuildTags(card);
  const summary = getDeckBuildSummary(deck);
  const matchingTags = cardTags.filter(tag => summary.tags.includes(tag));
  const gapTags = cardTags.filter(tag => summary.missingPieces.includes(tag));

  if (matchingTags.length > 0) {
    return `Fits your ${buildTagLabels[matchingTags[0]]} plan.`;
  }
  if (gapTags.length > 0) {
    return `Fills a gap: ${buildTagLabels[gapTags[0]]}.`;
  }
  if ((card.energyCost || 0) === 0 && summary.averageCost > 1.35) {
    return 'Lowers your average energy pressure.';
  }
  return 'Flexible pick for this run.';
};

const scoreCardForDeck = (card: Card, profile: BuildProfile, characterId?: string) => {
  const tags = getCardBuildTags(card);
  let score = rarityScore[card.rarity] || 0;

  if (!card.characterId) score += 1;
  if (card.characterId === characterId) score += 3;
  if (card.characterId && card.characterId !== characterId) score -= 4;

  for (const tag of tags) {
    score += Math.min(4, (profile.tags.get(tag) || 0) * 0.8);
  }

  if (profile.cardCount >= 10 && profile.blockCount < 4 && tags.includes('block')) score += 3;
  if (profile.cardCount >= 10 && profile.attackCount < 5 && tags.includes('attack')) score += 2;
  if (profile.averageCost > 1.35 && (tags.includes('energy') || (card.energyCost || 0) === 0)) score += 2;
  if (profile.averageCost < 1 && (card.energyCost || 0) >= 2) score += 1;
  if (tags.includes('draw') || tags.includes('cardFlow')) score += 1.25;

  return score + Math.random() * 1.5;
};

const byUniqueName = (cards: Card[]) => {
  const seen = new Set<string>();
  return cards.filter(card => {
    if (seen.has(card.name)) return false;
    seen.add(card.name);
    return true;
  });
};

export const getBuildAwareCardOptions = (
  candidateCards: Card[],
  deck: Card[],
  characterId: string | undefined,
  count = 3,
): Card[] => {
  const profile = getDeckBuildProfile(deck);
  const uniqueCandidates = byUniqueName(candidateCards)
    .filter(card => card.rarity !== CardRarity.STARTER)
    .filter(card => !deck.some(deckCard => deckCard.name === card.name) || card.rarity === CardRarity.COMMON);
  const fallbackCandidates = byUniqueName(candidateCards).filter(card => card.rarity !== CardRarity.STARTER);

  const scored = uniqueCandidates
    .length > 0 ? uniqueCandidates : fallbackCandidates;

  const ranked = scored
    .map(card => ({ card, score: scoreCardForDeck(card, profile, characterId) }))
    .sort((a, b) => b.score - a.score);

  const picks: Card[] = [];
  const takeFirst = (cards: Card[]) => {
    const card = cards.find(candidate => !picks.some(pick => pick.name === candidate.name));
    if (card) picks.push(card);
  };

  takeFirst(ranked.slice(0, Math.max(4, Math.ceil(ranked.length * 0.25))).map(entry => entry.card));

  const gapTags: BuildTag[] = [];
  if (profile.blockCount < 4) gapTags.push('block', 'heal');
  if (profile.attackCount < 5) gapTags.push('attack');
  if (profile.averageCost > 1.35) gapTags.push('energy', 'draw');
  if (!profile.tags.has('scaling')) gapTags.push('scaling');

  takeFirst(ranked
    .filter(entry => getCardBuildTags(entry.card).some(tag => gapTags.includes(tag)))
    .map(entry => entry.card));

  if (count >= 3) {
    const topTags = [...profile.tags.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([tag]) => tag);
    const wildcardCandidates = ranked
      .map(entry => {
        const tags = getCardBuildTags(entry.card);
        const overlap = tags.filter(tag => topTags.includes(tag)).length;
        const gapCoverage = tags.filter(tag => gapTags.includes(tag)).length;
        return { ...entry, overlap, gapCoverage };
      })
      .sort((a, b) => a.overlap - b.overlap || a.gapCoverage - b.gapCoverage || Math.random() - 0.5)
      .map(entry => entry.card);

    const beforeWildcard = picks.length;
    takeFirst(wildcardCandidates);
    if (picks.length > beforeWildcard) {
      picks[picks.length - 1] = {
        ...picks[picks.length - 1],
        rewardRole: 'Wildcard',
      };
    }
  }

  if (picks.length < count) {
    takeFirst(ranked
      .filter(entry => entry.card.rarity === CardRarity.UNCOMMON || entry.card.rarity === CardRarity.RARE)
      .map(entry => entry.card));
  }

  while (picks.length < count && ranked.length > 0) {
    takeFirst(ranked.map(entry => entry.card));
    if (picks.length >= ranked.length) break;
  }

  return picks.slice(0, count);
};
