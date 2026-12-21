import type { Character } from '../core/types';

// Keys for localStorage
const PLAYER_LEVEL_KEY = 'prison-break-player-level';
const PLAYER_XP_KEY = 'prison-break-player-xp';
const FLOORS_COMPLETED_KEY = 'prison-break-floors-completed';
const BOSSES_DEFEATED_KEY = 'prison-break-bosses-defeated';

// Interface for leveling data
export interface LevelingData {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  floorsCompleted: number;
  bossesDefeated: number;
  perks: LevelPerks;
}

export interface LevelPerks {
  maxHealthBonus: number;
  startingGoldBonus: number;
  persistentCardSlots: number;
  summary: string[];
}

// Default leveling data
const defaultLevelingData: LevelingData = {
  level: 1,
  currentXP: 0,
  xpToNextLevel: 100,
  floorsCompleted: 0,
  bossesDefeated: 0,
  perks: {
    maxHealthBonus: 0,
    startingGoldBonus: 0,
    persistentCardSlots: 5,
    summary: ['+0 max HP', 'Base starting gold', '5 carry-over card slots'],
  }
};

// Calculate XP required for next level
const calculateXPForLevel = (level: number): number => {
  return Math.floor(100 * Math.pow(1.5, level - 1));
};

export const getLevelPerks = (level = getPlayerLevel()): LevelPerks => {
  const maxHealthBonus = Math.max(0, level - 1) * 5;
  const startingGoldBonus = Math.floor(Math.max(0, level - 1) / 2) * 10;
  const persistentCardSlots = Math.min(8, 5 + Math.floor(Math.max(0, level - 1) / 3));

  return {
    maxHealthBonus,
    startingGoldBonus,
    persistentCardSlots,
    summary: [
      `+${maxHealthBonus} max HP`,
      startingGoldBonus > 0 ? `+${startingGoldBonus} starting gold` : 'Base starting gold',
      `${persistentCardSlots} carry-over card slot${persistentCardSlots === 1 ? '' : 's'}`,
    ],
  };
};

// Save player level
export const savePlayerLevel = (level: number): void => {
  try {
    localStorage.setItem(PLAYER_LEVEL_KEY, level.toString());
  } catch (error) {
    console.error('Failed to save player level:', error);
  }
};

// Get player level
export const getPlayerLevel = (): number => {
  try {
    const level = localStorage.getItem(PLAYER_LEVEL_KEY);
    return level ? parseInt(level, 10) : 1;
  } catch (error) {
    console.error('Failed to get player level:', error);
    return 1;
  }
};

// Save player XP
export const savePlayerXP = (xp: number): void => {
  try {
    localStorage.setItem(PLAYER_XP_KEY, xp.toString());
  } catch (error) {
    console.error('Failed to save player XP:', error);
  }
};

// Get player XP
export const getPlayerXP = (): number => {
  try {
    const xp = localStorage.getItem(PLAYER_XP_KEY);
    return xp ? parseInt(xp, 10) : 0;
  } catch (error) {
    console.error('Failed to get player XP:', error);
    return 0;
  }
};

// Save floors completed
export const saveFloorsCompleted = (floors: number): void => {
  try {
    localStorage.setItem(FLOORS_COMPLETED_KEY, floors.toString());
  } catch (error) {
    console.error('Failed to save floors completed:', error);
  }
};

// Get floors completed
export const getFloorsCompleted = (): number => {
  try {
    const floors = localStorage.getItem(FLOORS_COMPLETED_KEY);
    return floors ? parseInt(floors, 10) : 0;
  } catch (error) {
    console.error('Failed to get floors completed:', error);
    return 0;
  }
};

// Save bosses defeated
export const saveBossesDefeated = (bosses: number): void => {
  try {
    localStorage.setItem(BOSSES_DEFEATED_KEY, bosses.toString());
  } catch (error) {
    console.error('Failed to save bosses defeated:', error);
  }
};

// Get bosses defeated
export const getBossesDefeated = (): number => {
  try {
    const bosses = localStorage.getItem(BOSSES_DEFEATED_KEY);
    return bosses ? parseInt(bosses, 10) : 0;
  } catch (error) {
    console.error('Failed to get bosses defeated:', error);
    return 0;
  }
};

// Get all leveling data
export const getLevelingData = (): LevelingData => {
  const level = getPlayerLevel();
  return {
    level,
    currentXP: getPlayerXP(),
    xpToNextLevel: calculateXPForLevel(level),
    floorsCompleted: getFloorsCompleted(),
    bossesDefeated: getBossesDefeated(),
    perks: getLevelPerks(level)
  };
};

// Add XP and level up if necessary
export const addXP = (xp: number): LevelingData => {
  let level = getPlayerLevel();
  let currentXP = getPlayerXP() + xp;
  let xpToNextLevel = calculateXPForLevel(level);
  
  // Check for level up
  while (currentXP >= xpToNextLevel) {
    currentXP -= xpToNextLevel;
    level++;
    xpToNextLevel = calculateXPForLevel(level);
  }
  
  // Save updated values
  savePlayerLevel(level);
  savePlayerXP(currentXP);
  
  return {
    level,
    currentXP,
    xpToNextLevel,
    floorsCompleted: getFloorsCompleted(),
    bossesDefeated: getBossesDefeated(),
    perks: getLevelPerks(level)
  };
};

// Record floor completion
export const completeFloor = (floorLevel: number): LevelingData => {
  const floorsCompleted = getFloorsCompleted() + 1;
  saveFloorsCompleted(floorsCompleted);
  
  // Award XP for completing a floor
  const xpGained = floorLevel * 50;
  return addXP(xpGained);
};

// Record boss defeat
export const defeatBoss = (bossLevel: number): LevelingData => {
  const bossesDefeated = getBossesDefeated() + 1;
  saveBossesDefeated(bossesDefeated);
  
  // Award XP for defeating a boss
  const xpGained = bossLevel * 100;
  return addXP(xpGained);
};

// Apply level bonuses to character
export const applyLevelBonuses = (character: Character): Character => {
  const level = getPlayerLevel();
  const updatedCharacter = {
    ...character,
    stats: { ...character.stats }
  };
  
  // Increase max health based on level (5 HP per level)
  const perks = getLevelPerks(level);
  updatedCharacter.stats.maxHealth += perks.maxHealthBonus;
  updatedCharacter.stats.currentHealth += perks.maxHealthBonus;
  
  // Runs use a fixed 4-energy turn economy. Cards can create temporary energy during a turn.
  updatedCharacter.stats.maxEnergy = 4;
  updatedCharacter.stats.energy = 4;
  
  return updatedCharacter;
}; 