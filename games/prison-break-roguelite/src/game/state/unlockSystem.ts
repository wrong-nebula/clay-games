/**
 * Unlock System - Manages persistent progression and unlockable content
 * 
 * This system tracks:
 * - Unlocked characters (both base and hidden)
 * - Discovered cards
 * - Discovered relics
 * - Discovered lore entries
 * - Run statistics for unlocks
 */

import type { Card, Relic } from '../core/types';
import { CardRarity } from '../core/types';

// ============================================
// TYPES AND INTERFACES
// ============================================

export type UnlockConditionType = 
  | 'BOSS_DEFEAT'
  | 'FLOOR_COMPLETE'
  | 'EVENT_CHOICE'
  | 'RELIC_COMBO'
  | 'RUNS_COMPLETED'
  | 'CHARACTER_WIN'
  | 'TOTAL_GOLD_EARNED'
  | 'ENEMIES_DEFEATED'
  | 'CARDS_PLAYED'
  | 'DAMAGE_DEALT'
  | 'LORE_DISCOVERED';

export interface UnlockCondition {
  type: UnlockConditionType;
  value: string | number;
  description: string;
}

export interface UnlockableCharacter {
  id: string;
  name: string;
  unlocked: boolean;
  condition: UnlockCondition;
  discoveredAt?: number; // Timestamp when unlocked
}

export interface UnlockableCard {
  id: string;
  name: string;
  characterId?: string; // Which character this card belongs to
  unlocked: boolean;
  condition: UnlockCondition;
  discoveredAt?: number;
}

export interface DiscoverableRelic {
  id: string;
  name: string;
  discovered: boolean;
  condition?: UnlockCondition; // Some relics may need to be found first
  discoveredAt?: number;
}

export interface LoreEntry {
  id: string;
  title: string;
  content: string;
  category: 'prison' | 'character' | 'conspiracy' | 'timeloop';
  discovered: boolean;
  discoveredAt?: number;
  relatedRelicId?: string;
  relatedCharacterId?: string;
}

export interface RunStatistics {
  totalRuns: number;
  successfulEscapes: number;
  totalFloorsCompleted: number;
  totalBossesDefeated: number;
  totalGoldEarned: number;
  totalEnemiesDefeated: number;
  totalCardsPlayed: number;
  totalDamageDealt: number;
  characterWins: { [characterId: string]: number };
  furthestFloor: number;
  lastRunDate?: number;
}

export interface UnlockProgress {
  characters: UnlockableCharacter[];
  cards: UnlockableCard[];
  relics: DiscoverableRelic[];
  lore: LoreEntry[];
  statistics: RunStatistics;
  newDiscoveries: string[]; // IDs of content discovered this session
}

// ============================================
// LOCAL STORAGE KEYS
// ============================================

const UNLOCK_STORAGE_KEY = 'prison-break-unlocks';
const STATISTICS_STORAGE_KEY = 'prison-break-statistics';
const LORE_STORAGE_KEY = 'prison-break-lore';
const NEW_DISCOVERIES_KEY = 'prison-break-new-discoveries';

const getCardUnlockId = (name: string): string =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

// ============================================
// DEFAULT DATA
// ============================================

const defaultStatistics: RunStatistics = {
  totalRuns: 0,
  successfulEscapes: 0,
  totalFloorsCompleted: 0,
  totalBossesDefeated: 0,
  totalGoldEarned: 0,
  totalEnemiesDefeated: 0,
  totalCardsPlayed: 0,
  totalDamageDealt: 0,
  characterWins: {},
  furthestFloor: 0,
};

// Character unlock definitions
const characterUnlockDefinitions: UnlockableCharacter[] = [
  {
    id: 'prisoner',
    name: 'The Prisoner',
    unlocked: true, // Starting character
    condition: { type: 'RUNS_COMPLETED', value: 0, description: 'Starting character' }
  },
  {
    id: 'brawler',
    name: 'The Brawler',
    unlocked: false,
    condition: { type: 'BOSS_DEFEAT', value: 1, description: 'Prove yourself in a serious fight' }
  },
  {
    id: 'shadow',
    name: 'The Shadow',
    unlocked: false,
    condition: { type: 'FLOOR_COMPLETE', value: 2, description: 'Reach deeper parts of the prison' }
  },
  // Hidden characters
  {
    id: 'architect',
    name: 'The Architect',
    unlocked: false,
    condition: { type: 'RELIC_COMBO', value: 'prison_blueprint+secret_passage_discovery', description: 'Follow old construction clues through the walls' }
  },
  {
    id: 'hacker',
    name: 'The Hacker',
    unlocked: false,
    condition: { type: 'RELIC_COMBO', value: 'makeshift_radio+security_override+encrypted_message_decoded', description: 'Listen when prison technology starts answering back' }
  },
  {
    id: 'subject',
    name: 'The Subject',
    unlocked: false,
    condition: { type: 'RELIC_COMBO', value: 'experimental_serum+wardens_ledger+project_rebirth_discovery', description: 'Keep following the unfinished experiment records' }
  },
  {
    id: 'oracle',
    name: 'The Oracle',
    unlocked: false,
    condition: { type: 'RELIC_COMBO', value: 'freedom_amulet+ancient_ritual_completed', description: 'Trust the old symbols when the prison feels familiar' }
  }
];

// Card unlock definitions (cards beyond starter decks)
const cardUnlockDefinitions: UnlockableCard[] = [
  // Mastermind cards
  { id: 'calculated_strike', name: 'Calculated Strike', characterId: 'prisoner', unlocked: true, condition: { type: 'RUNS_COMPLETED', value: 0, description: 'Starting card' } },
  { id: 'exploit_weakness', name: 'Exploit Weakness', characterId: 'prisoner', unlocked: false, condition: { type: 'BOSS_DEFEAT', value: 1, description: 'Defeat any boss' } },
  { id: 'analyze', name: 'Analyze', characterId: 'prisoner', unlocked: false, condition: { type: 'FLOOR_COMPLETE', value: 2, description: 'Complete Floor 2' } },
  { id: 'formulate_plan', name: 'Formulate Plan', characterId: 'prisoner', unlocked: false, condition: { type: 'CARDS_PLAYED', value: 100, description: 'Play 100 cards total' } },
  { id: 'perfect_strategy', name: 'Perfect Strategy', characterId: 'prisoner', unlocked: false, condition: { type: 'CHARACTER_WIN', value: 'prisoner', description: 'Win a run with The Prisoner' } },
  { id: 'contingency_plan', name: 'Contingency Plan', characterId: 'prisoner', unlocked: false, condition: { type: 'TOTAL_GOLD_EARNED', value: 500, description: 'Earn 500 gold total' } },
  
  // Brawler cards
  { id: 'heavy_blow', name: 'Heavy Blow', characterId: 'brawler', unlocked: false, condition: { type: 'BOSS_DEFEAT', value: 1, description: 'Defeat any boss' } },
  { id: 'takedown', name: 'Takedown', characterId: 'brawler', unlocked: false, condition: { type: 'ENEMIES_DEFEATED', value: 50, description: 'Defeat 50 enemies' } },
  { id: 'pummel', name: 'Pummel', characterId: 'brawler', unlocked: false, condition: { type: 'DAMAGE_DEALT', value: 500, description: 'Deal 500 damage total' } },
  { id: 'intimidate', name: 'Intimidate', characterId: 'brawler', unlocked: false, condition: { type: 'FLOOR_COMPLETE', value: 2, description: 'Complete Floor 2' } },
  { id: 'flex', name: 'Flex', characterId: 'brawler', unlocked: false, condition: { type: 'CARDS_PLAYED', value: 50, description: 'Play 50 cards' } },
  { id: 'defensive_stance', name: 'Defensive Stance', characterId: 'brawler', unlocked: false, condition: { type: 'RUNS_COMPLETED', value: 3, description: 'Complete 3 runs' } },
  { id: 'unstoppable', name: 'Unstoppable', characterId: 'brawler', unlocked: false, condition: { type: 'CHARACTER_WIN', value: 'brawler', description: 'Win with The Brawler' } },
  { id: 'adrenaline_rush', name: 'Adrenaline Rush', characterId: 'brawler', unlocked: false, condition: { type: 'BOSS_DEFEAT', value: 3, description: 'Defeat 3 bosses' } },
  
  // Shadow/Infiltrator cards
  { id: 'silent_strike', name: 'Silent Strike', characterId: 'shadow', unlocked: false, condition: { type: 'FLOOR_COMPLETE', value: 2, description: 'Complete Floor 2' } },
  { id: 'vital_strike', name: 'Vital Strike', characterId: 'shadow', unlocked: false, condition: { type: 'ENEMIES_DEFEATED', value: 30, description: 'Defeat 30 enemies' } },
  { id: 'backstab', name: 'Backstab', characterId: 'shadow', unlocked: false, condition: { type: 'DAMAGE_DEALT', value: 300, description: 'Deal 300 damage' } },
  { id: 'vanish', name: 'Vanish', characterId: 'shadow', unlocked: false, condition: { type: 'RUNS_COMPLETED', value: 5, description: 'Complete 5 runs' } },
  { id: 'pickpocket', name: 'Pickpocket', characterId: 'shadow', unlocked: false, condition: { type: 'TOTAL_GOLD_EARNED', value: 300, description: 'Earn 300 gold' } },
  { id: 'prepare_trap', name: 'Prepare Trap', characterId: 'shadow', unlocked: false, condition: { type: 'FLOOR_COMPLETE', value: 3, description: 'Complete Floor 3' } },
  { id: 'shadow_form', name: 'Shadow Form', characterId: 'shadow', unlocked: false, condition: { type: 'CHARACTER_WIN', value: 'shadow', description: 'Win with The Shadow' } },
  { id: 'heightened_senses', name: 'Heightened Senses', characterId: 'shadow', unlocked: false, condition: { type: 'BOSS_DEFEAT', value: 4, description: 'Defeat 4 bosses' } },
  
  // Neutral cards (available to all)
  { id: 'throw_object', name: 'Throw Object', unlocked: false, condition: { type: 'RUNS_COMPLETED', value: 2, description: 'Complete 2 runs' } },
  { id: 'dodge', name: 'Dodge', unlocked: false, condition: { type: 'FLOOR_COMPLETE', value: 1, description: 'Complete Floor 1' } },
  { id: 'scavenge', name: 'Scavenge', unlocked: false, condition: { type: 'TOTAL_GOLD_EARNED', value: 200, description: 'Earn 200 gold' } },
  { id: 'determination', name: 'Determination', unlocked: false, condition: { type: 'BOSS_DEFEAT', value: 2, description: 'Defeat 2 bosses' } },
  { id: 'decoy_route', name: 'Decoy Route', unlocked: false, condition: { type: 'EVENT_CHOICE', value: 'event_choice:event-pursuit-misdirect', description: 'Send pursuit toward the wrong route' } },
  { id: 'smuggled_battery', name: 'Smuggled Battery', unlocked: false, condition: { type: 'EVENT_CHOICE', value: 'event_choice:event-vehicle-hotwire', description: 'Strip useful parts from a vehicle route' } },
  { id: 'guard_uniform', name: 'Guard Uniform', unlocked: false, condition: { type: 'EVENT_CHOICE', value: 'event_choice:event-stealth-cache', description: 'Find gear while moving quietly' } },
  { id: 'safehouse_rhythm', name: 'Safehouse Rhythm', unlocked: false, condition: { type: 'EVENT_CHOICE', value: 'event_choice:event-service-lighten', description: 'Use a side route to drop what slows you down' } },
  { id: 'last_burst', name: 'Last Burst', unlocked: false, condition: { type: 'EVENT_CHOICE', value: 'event_choice:event-direct-press', description: 'Keep moving under heavy pressure' } },
];

// Lore entries
const loreDefinitions: LoreEntry[] = [
  {
    id: 'lore_prison_history',
    title: 'Prison Origins',
    content: 'This maximum-security facility was built on an ancient site with unusual properties. The original architects knew something about this place...',
    category: 'prison',
    discovered: false,
    relatedRelicId: 'prison_blueprint'
  },
  {
    id: 'lore_time_anomaly',
    title: 'Temporal Anomaly',
    content: 'The prison exists in a temporal anomaly. Those who die here don\'t stay dead - they wake up back in their cell, destined to try again.',
    category: 'timeloop',
    discovered: false,
    relatedRelicId: 'timekeeper_artifact'
  },
  {
    id: 'lore_project_rebirth',
    title: 'Project Rebirth',
    content: 'Classified documents reveal experiments conducted on inmates. The goal: create soldiers who could survive any wound by exploiting the temporal properties of the prison.',
    category: 'conspiracy',
    discovered: false,
    relatedRelicId: 'experimental_serum'
  },
  {
    id: 'lore_warden_corruption',
    title: 'Warden\'s Secret',
    content: 'The warden knows about the time loop. He\'s been using it to his advantage, testing new security measures across countless iterations.',
    category: 'conspiracy',
    discovered: false,
    relatedRelicId: 'wardens_ledger'
  },
  {
    id: 'lore_architect_story',
    title: 'The Architect\'s Regret',
    content: 'The prison\'s original architect discovered the temporal properties too late. Consumed by guilt, he hid secret passages throughout, hoping someone would find them and escape.',
    category: 'character',
    discovered: false,
    relatedCharacterId: 'architect'
  },
  {
    id: 'lore_hacker_mission',
    title: 'Digital Ghost',
    content: 'The Hacker was imprisoned for discovering evidence of the time loop. She\'s been sending encrypted messages, trying to coordinate a mass escape across multiple timelines.',
    category: 'character',
    discovered: false,
    relatedCharacterId: 'hacker'
  },
  {
    id: 'lore_subject_origin',
    title: 'Test Subject Zero',
    content: 'The Subject was the first successful result of Project Rebirth. They remember every death, every attempt. The experiments granted them abilities but at a terrible cost.',
    category: 'character',
    discovered: false,
    relatedCharacterId: 'subject'
  },
  {
    id: 'lore_oracle_prophecy',
    title: 'The Oracle\'s Vision',
    content: 'The Oracle has seen every possible escape attempt. They know that true freedom requires more than leaving the prison walls - it requires breaking the temporal prison itself.',
    category: 'character',
    discovered: false,
    relatedCharacterId: 'oracle'
  },
  {
    id: 'lore_freedom_amulet',
    title: 'Ancient Power',
    content: 'The Freedom Amulet predates the prison itself. It was found during construction and contains a fragment of the original temporal anomaly. It may be the key to breaking the loop.',
    category: 'timeloop',
    discovered: false,
    relatedRelicId: 'freedom_amulet'
  },
  {
    id: 'lore_outside_world',
    title: 'The Outside Contact',
    content: 'Someone outside the prison knows about the loop. They\'ve been communicating with inmates across timelines, gathering information for the ultimate escape plan.',
    category: 'conspiracy',
    discovered: false,
    relatedRelicId: 'outside_contact'
  }
];

// ============================================
// STORAGE FUNCTIONS
// ============================================

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error(`Failed to load ${key} from storage:`, error);
  }
  return defaultValue;
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to save ${key} to storage:`, error);
  }
}

// ============================================
// UNLOCK SYSTEM FUNCTIONS
// ============================================

export function getUnlockProgress(): UnlockProgress {
  const savedUnlocks = loadFromStorage<{ characters?: UnlockableCharacter[], cards?: UnlockableCard[], relics?: DiscoverableRelic[] }>(UNLOCK_STORAGE_KEY, {});
  const savedStats = loadFromStorage<RunStatistics>(STATISTICS_STORAGE_KEY, defaultStatistics);
  const savedLore = loadFromStorage<LoreEntry[]>(LORE_STORAGE_KEY, []);
  const newDiscoveries = loadFromStorage<string[]>(NEW_DISCOVERIES_KEY, []);
  
  // Merge saved data with definitions to handle new content
  const characters = characterUnlockDefinitions.map(def => {
    const saved = savedUnlocks.characters?.find(c => c.id === def.id);
    return saved ? { ...def, ...saved } : def;
  });
  
  const cards = cardUnlockDefinitions.map(def => {
    const saved = savedUnlocks.cards?.find(c => c.id === def.id);
    return saved ? { ...def, ...saved } : def;
  });
  
  const lore = loreDefinitions.map(def => {
    const saved = savedLore.find(l => l.id === def.id);
    return saved ? { ...def, ...saved } : def;
  });
  
  // Relics are discovered through gameplay
  const relics: DiscoverableRelic[] = savedUnlocks.relics || [];
  
  return {
    characters,
    cards,
    relics,
    lore,
    statistics: savedStats,
    newDiscoveries
  };
}

export function saveUnlockProgress(progress: UnlockProgress): void {
  saveToStorage(UNLOCK_STORAGE_KEY, {
    characters: progress.characters,
    cards: progress.cards,
    relics: progress.relics
  });
  saveToStorage(STATISTICS_STORAGE_KEY, progress.statistics);
  saveToStorage(LORE_STORAGE_KEY, progress.lore);
  saveToStorage(NEW_DISCOVERIES_KEY, progress.newDiscoveries);
}

export function clearNewDiscoveries(): void {
  saveToStorage(NEW_DISCOVERIES_KEY, []);
}

// ============================================
// UNLOCK CHECK FUNCTIONS
// ============================================

export function checkUnlockCondition(condition: UnlockCondition, stats: RunStatistics, flags?: string[], relicIds: string[] = []): boolean {
  const progressionKeys = new Set([...(flags || []), ...relicIds]);

  switch (condition.type) {
    case 'RUNS_COMPLETED':
      return stats.totalRuns >= (condition.value as number);
    case 'BOSS_DEFEAT':
      return stats.totalBossesDefeated >= (condition.value as number);
    case 'FLOOR_COMPLETE':
      return stats.totalFloorsCompleted >= (condition.value as number);
    case 'CHARACTER_WIN':
      return (stats.characterWins[condition.value as string] || 0) > 0;
    case 'TOTAL_GOLD_EARNED':
      return stats.totalGoldEarned >= (condition.value as number);
    case 'ENEMIES_DEFEATED':
      return stats.totalEnemiesDefeated >= (condition.value as number);
    case 'CARDS_PLAYED':
      return stats.totalCardsPlayed >= (condition.value as number);
    case 'DAMAGE_DEALT':
      return stats.totalDamageDealt >= (condition.value as number);
    case 'RELIC_COMBO':
      const requiredFlags = (condition.value as string).split('+');
      return requiredFlags.every(flag => progressionKeys.has(flag));
    case 'EVENT_CHOICE':
      return progressionKeys.has(condition.value as string);
    case 'LORE_DISCOVERED':
      // Check if specific lore entry was discovered
      return progressionKeys.has(`lore_${condition.value}`);
    default:
      return false;
  }
}

export function processUnlocks(
  stats: RunStatistics, 
  activeFlags: string[],
  discoveredRelicIds: string[]
): { unlockedCharacters: string[], unlockedCards: string[], discoveredLore: string[] } {
  const progress = getUnlockProgress();
  const newUnlockedCharacters: string[] = [];
  const newUnlockedCards: string[] = [];
  const newDiscoveredLore: string[] = [];
  
  // Check character unlocks
  progress.characters.forEach(char => {
    if (!char.unlocked && checkUnlockCondition(char.condition, stats, activeFlags, discoveredRelicIds)) {
      char.unlocked = true;
      char.discoveredAt = Date.now();
      newUnlockedCharacters.push(char.id);
      progress.newDiscoveries.push(`character:${char.id}`);
    }
  });
  
  // Check card unlocks
  progress.cards.forEach(card => {
    if (!card.unlocked && checkUnlockCondition(card.condition, stats, activeFlags, discoveredRelicIds)) {
      card.unlocked = true;
      card.discoveredAt = Date.now();
      newUnlockedCards.push(card.id);
      progress.newDiscoveries.push(`card:${card.id}`);
    }
  });
  
  // Check lore discovery (based on relics and flags)
  progress.lore.forEach(lore => {
    if (!lore.discovered) {
      let shouldDiscover = false;
      
      if (lore.relatedRelicId && discoveredRelicIds.includes(lore.relatedRelicId)) {
        shouldDiscover = true;
      }
      
      if (lore.relatedCharacterId) {
        const char = progress.characters.find(c => c.id === lore.relatedCharacterId);
        if (char?.unlocked) {
          shouldDiscover = true;
        }
      }
      
      if (activeFlags.includes(`discover_${lore.id}`)) {
        shouldDiscover = true;
      }
      
      if (shouldDiscover) {
        lore.discovered = true;
        lore.discoveredAt = Date.now();
        newDiscoveredLore.push(lore.id);
        progress.newDiscoveries.push(`lore:${lore.id}`);
      }
    }
  });
  
  // Update discovered relics
  discoveredRelicIds.forEach(relicId => {
    if (!progress.relics.some(r => r.id === relicId)) {
      progress.relics.push({
        id: relicId,
        name: relicId, // Would be looked up from relic data
        discovered: true,
        discoveredAt: Date.now()
      });
      progress.newDiscoveries.push(`relic:${relicId}`);
    }
  });
  
  // Update statistics
  progress.statistics = stats;
  
  // Save progress
  saveUnlockProgress(progress);
  
  return {
    unlockedCharacters: newUnlockedCharacters,
    unlockedCards: newUnlockedCards,
    discoveredLore: newDiscoveredLore
  };
}

// ============================================
// STATISTICS UPDATE FUNCTIONS
// ============================================

export function updateRunStatistics(updates: Partial<RunStatistics>): RunStatistics {
  const progress = getUnlockProgress();
  
  progress.statistics = {
    ...progress.statistics,
    ...updates,
    // Accumulate values rather than replace
    totalRuns: progress.statistics.totalRuns + (updates.totalRuns || 0),
    totalFloorsCompleted: progress.statistics.totalFloorsCompleted + (updates.totalFloorsCompleted || 0),
    totalBossesDefeated: progress.statistics.totalBossesDefeated + (updates.totalBossesDefeated || 0),
    totalGoldEarned: progress.statistics.totalGoldEarned + (updates.totalGoldEarned || 0),
    totalEnemiesDefeated: progress.statistics.totalEnemiesDefeated + (updates.totalEnemiesDefeated || 0),
    totalCardsPlayed: progress.statistics.totalCardsPlayed + (updates.totalCardsPlayed || 0),
    totalDamageDealt: progress.statistics.totalDamageDealt + (updates.totalDamageDealt || 0),
    lastRunDate: Date.now()
  };
  
  // Update character wins
  if (updates.characterWins) {
    Object.entries(updates.characterWins).forEach(([charId, wins]) => {
      progress.statistics.characterWins[charId] = 
        (progress.statistics.characterWins[charId] || 0) + wins;
    });
  }
  
  // Track furthest floor
  if (updates.furthestFloor && updates.furthestFloor > progress.statistics.furthestFloor) {
    progress.statistics.furthestFloor = updates.furthestFloor;
  }
  
  saveUnlockProgress(progress);
  
  return progress.statistics;
}

export function recordRunEnd(
  characterId: string,
  victory: boolean,
  floorReached: number,
  goldEarned: number,
  enemiesDefeated: number,
  cardsPlayed: number,
  damageDealt: number,
  bossesDefeated: number,
  discoveredRelicIds: string[],
  activeFlags: string[]
): { statistics: RunStatistics, newUnlocks: ReturnType<typeof processUnlocks> } {
  const completedFloors = victory ? 4 : Math.max(0, floorReached - 1);
  const defeatedBosses = Math.max(bossesDefeated, completedFloors);
  const updates: Partial<RunStatistics> = {
    totalRuns: 1,
    successfulEscapes: victory ? 1 : 0,
    totalFloorsCompleted: completedFloors,
    totalBossesDefeated: defeatedBosses,
    totalGoldEarned: goldEarned,
    totalEnemiesDefeated: enemiesDefeated,
    totalCardsPlayed: cardsPlayed,
    totalDamageDealt: damageDealt,
    furthestFloor: floorReached,
    characterWins: victory ? { [characterId]: 1 } : {}
  };
  
  const statistics = updateRunStatistics(updates);
  const newUnlocks = processUnlocks(statistics, activeFlags, discoveredRelicIds);
  
  return { statistics, newUnlocks };
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function isCharacterUnlocked(characterId: string): boolean {
  const progress = getUnlockProgress();
  const char = progress.characters.find(c => c.id === characterId);
  return char?.unlocked || false;
}

export function isCardUnlocked(cardId: string): boolean {
  const progress = getUnlockProgress();
  const card = progress.cards.find(c => c.id === cardId);
  return card?.unlocked || false;
}

export function isCardAvailableForRewards(card: Card): boolean {
  if (card.rarity === CardRarity.COMMON || card.rarity === CardRarity.STARTER) return true;

  const progress = getUnlockProgress();
  const unlockId = getCardUnlockId(card.name);
  const unlockDefinition = progress.cards.find(progressCard => progressCard.id === unlockId);

  // Cards without a meta-unlock row are part of the baseline pool.
  if (!unlockDefinition) return true;

  return unlockDefinition.unlocked;
}

export function getUnlockedCharacterIds(): string[] {
  const progress = getUnlockProgress();
  return progress.characters.filter(c => c.unlocked).map(c => c.id);
}

export function getUnlockedCardIds(): string[] {
  const progress = getUnlockProgress();
  return progress.cards.filter(c => c.unlocked).map(c => c.id);
}

export function getDiscoveredRelicIds(): string[] {
  const progress = getUnlockProgress();
  return progress.relics.filter(r => r.discovered).map(r => r.id);
}

export function getDiscoveredLore(): LoreEntry[] {
  const progress = getUnlockProgress();
  return progress.lore.filter(l => l.discovered);
}

export function getUnlockProgressPercentage(): number {
  const progress = getUnlockProgress();
  
  const totalItems = 
    progress.characters.length + 
    progress.cards.length + 
    progress.lore.length;
    
  const unlockedItems = 
    progress.characters.filter(c => c.unlocked).length +
    progress.cards.filter(c => c.unlocked).length +
    progress.lore.filter(l => l.discovered).length;
  
  return Math.round((unlockedItems / totalItems) * 100);
}

export function getNextUnlockHint(): { type: string, name: string, hint: string } | null {
  const progress = getUnlockProgress();
  const characterRumors: Record<string, string> = {
    brawler: 'The first real boss fight draws attention from prisoners who respect strength.',
    shadow: 'Higher floors leave signs of someone who never uses the main route.',
    architect: 'Blueprints and hidden walls may point toward the mind that mapped this place.',
    hacker: 'Contraband signals and security hardware sometimes speak to each other.',
    subject: 'Lab records and unstable serum hint at an experiment still moving.',
    oracle: 'The amulet reacts to old stones and memories that do not belong to this run.',
  };
  
  // Find first locked character
  const lockedChar = progress.characters.find(c => !c.unlocked);
  if (lockedChar) {
    return {
      type: 'character',
      name: lockedChar.name,
      hint: characterRumors[lockedChar.id] || 'Explore unusual routes and prison rumors across future escape attempts.'
    };
  }
  
  // Find first locked card
  const lockedCard = progress.cards.find(c => !c.unlocked);
  if (lockedCard) {
    return {
      type: 'card',
      name: lockedCard.name,
      hint: 'Keep pushing deeper and changing how each run plays.'
    };
  }
  
  return null;
}

// Reset all progress (for debugging/testing)
export function resetAllProgress(): void {
  localStorage.removeItem(UNLOCK_STORAGE_KEY);
  localStorage.removeItem(STATISTICS_STORAGE_KEY);
  localStorage.removeItem(LORE_STORAGE_KEY);
  localStorage.removeItem(NEW_DISCOVERIES_KEY);
}
