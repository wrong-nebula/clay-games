import type { Card } from '../core/types';

// Keys for localStorage
const PERSISTENT_GOLD_KEY = 'prison-break-persistent-gold';
const PERSISTENT_CARDS_KEY = 'prison-break-persistent-cards';

// Interface for persistent data
export interface PersistentData {
  gold: number;
  cards: Card[];
}

// Default persistent data
const defaultPersistentData: PersistentData = {
  gold: 0,
  cards: []
};

// Save persistent gold
export const savePersistentGold = (gold: number): void => {
  try {
    localStorage.setItem(PERSISTENT_GOLD_KEY, gold.toString());
  } catch (error) {
    console.error('Failed to save persistent gold:', error);
  }
};

// Get persistent gold
export const getPersistentGold = (): number => {
  try {
    const gold = localStorage.getItem(PERSISTENT_GOLD_KEY);
    return gold ? parseInt(gold, 10) : 0;
  } catch (error) {
    console.error('Failed to get persistent gold:', error);
    return 0;
  }
};

// Save persistent cards
export const savePersistentCards = (cards: Card[]): void => {
  try {
    localStorage.setItem(PERSISTENT_CARDS_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Failed to save persistent cards:', error);
  }
};

// Get persistent cards
export const getPersistentCards = (): Card[] => {
  try {
    const cardsJson = localStorage.getItem(PERSISTENT_CARDS_KEY);
    return cardsJson ? JSON.parse(cardsJson) : [];
  } catch (error) {
    console.error('Failed to get persistent cards:', error);
    return [];
  }
};

// Add a card to persistent cards
export const addPersistentCard = (card: Card): void => {
  const cards = getPersistentCards();
  cards.push(card);
  savePersistentCards(cards);
};

// Clear all persistent data
export const clearPersistentData = (): void => {
  try {
    localStorage.removeItem(PERSISTENT_GOLD_KEY);
    localStorage.removeItem(PERSISTENT_CARDS_KEY);
  } catch (error) {
    console.error('Failed to clear persistent data:', error);
  }
};

// Get all persistent data
export const getPersistentData = (): PersistentData => {
  return {
    gold: getPersistentGold(),
    cards: getPersistentCards()
  };
}; 