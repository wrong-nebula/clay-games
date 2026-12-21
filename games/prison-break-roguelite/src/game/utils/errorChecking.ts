import type { GameState, Room, CompletedRoom, RoomChoice } from '../core/types';

/**
 * Utility functions to check for and fix common errors in the game state
 */

/**
 * Validates the game state and fixes common issues
 * @param state The current game state
 * @returns The fixed game state
 */
export const validateGameState = (state: GameState): GameState => {
  if (!state) return state;
  
  // Create a copy of the state to avoid direct mutations
  const fixedState = { ...state };
  
  // Fix missing arrays
  fixedState.completedRooms = fixedState.completedRooms || [];
  fixedState.relics = fixedState.relics || [];
  fixedState.deck = fixedState.deck || [];
  fixedState.drawPile = fixedState.drawPile || [];
  fixedState.hand = fixedState.hand || [];
  fixedState.discardPile = fixedState.discardPile || [];
  fixedState.unlockedCharacters = fixedState.unlockedCharacters || [];
  fixedState.allies = fixedState.allies || [];
  
  // Fix missing properties
  fixedState.gold = fixedState.gold || 0;
  fixedState.persistentGold = fixedState.persistentGold || 0;
  
  // Fix current character if missing
  if (!fixedState.currentCharacter) {
    console.error('Current character is missing, using first unlocked character');
    if (fixedState.unlockedCharacters && fixedState.unlockedCharacters.length > 0) {
      fixedState.currentCharacter = fixedState.unlockedCharacters[0];
    } else {
      console.error('No unlocked characters found, game state is invalid');
    }
  }
  
  // Fix current floor if missing
  if (!fixedState.currentFloor) {
    console.error('Current floor is missing, game state is invalid');
  } else {
    // Fix missing rooms array
    fixedState.currentFloor.rooms = fixedState.currentFloor.rooms || [];
    
    // Fix current room index if out of bounds
    if (fixedState.currentFloor.currentRoomIndex < 0) {
      fixedState.currentFloor.currentRoomIndex = 0;
    } else if (fixedState.currentFloor.currentRoomIndex >= fixedState.currentFloor.rooms.length) {
      fixedState.currentFloor.currentRoomIndex = fixedState.currentFloor.rooms.length - 1;
    }
    
    // Fix current room if missing
    if (!fixedState.currentRoom && fixedState.currentFloor.rooms.length > 0) {
      fixedState.currentRoom = fixedState.currentFloor.rooms[fixedState.currentFloor.currentRoomIndex];
    }
  }
  
  // Additional validations for relic states
  fixedState.relics = fixedState.relics.filter(relic => relic && relic.id);
  
  return fixedState;
};

/**
 * Validates a room and fixes common issues
 * @param room The room to validate
 * @returns The fixed room
 */
export const validateRoom = (room: Room): Room => {
  if (!room) return room;
  
  // Create a copy of the room to avoid direct mutations
  const fixedRoom = { ...room };
  
  // Fix missing properties
  fixedRoom.id = fixedRoom.id || `room-${Date.now()}`;
  fixedRoom.name = fixedRoom.name || 'Unknown Room';
  fixedRoom.description = fixedRoom.description || 'No description available.';
  
  // Fix missing choices array
  fixedRoom.choices = fixedRoom.choices || [];
  
  // Fix choices
  fixedRoom.choices = fixedRoom.choices.map(validateRoomChoice);
  
  return fixedRoom;
};

/**
 * Validates a room choice and fixes common issues
 * @param choice The room choice to validate
 * @returns The fixed room choice
 */
export const validateRoomChoice = (choice: RoomChoice): RoomChoice => {
  if (!choice) return choice;
  
  // Create a copy of the choice to avoid direct mutations
  const fixedChoice = { ...choice };
  
  // Fix missing properties
  fixedChoice.id = fixedChoice.id || `choice-${Date.now()}`;
  fixedChoice.description = fixedChoice.description || 'No description available.';
  
  return fixedChoice;
};

/**
 * Validates a completed room and fixes common issues
 * @param completedRoom The completed room to validate
 * @returns The fixed completed room
 */
export const validateCompletedRoom = (completedRoom: CompletedRoom): CompletedRoom => {
  if (!completedRoom) return completedRoom;
  
  // Create a copy of the completed room to avoid direct mutations
  const fixedCompletedRoom = { ...completedRoom };
  
  // Fix missing properties
  fixedCompletedRoom.id = fixedCompletedRoom.id || `completed-room-${Date.now()}`;
  fixedCompletedRoom.roomId = fixedCompletedRoom.roomId || fixedCompletedRoom.id;
  fixedCompletedRoom.eventId = fixedCompletedRoom.eventId || '';
  fixedCompletedRoom.name = fixedCompletedRoom.name || 'Unknown Room';
  fixedCompletedRoom.description = fixedCompletedRoom.description || 'No description available.';
  
  // Fix missing choices array
  fixedCompletedRoom.choices = fixedCompletedRoom.choices || [];
  
  return fixedCompletedRoom;
};

/**
 * Removes duplicate completed rooms from the game state
 * @param state The current game state
 * @returns The fixed game state with duplicates removed
 */
export const removeDuplicateCompletedRooms = (state: GameState): GameState => {
  if (!state || !state.completedRooms) return state;
  
  // Create a copy of the state to avoid direct mutations
  const fixedState = { ...state };
  
  // Create a map to track unique room IDs
  const uniqueRooms = new Map<string, CompletedRoom>();
  
  // Add each room to the map, overwriting duplicates
  fixedState.completedRooms.forEach(room => {
    uniqueRooms.set(room.id, room);
  });
  
  // Convert the map back to an array
  fixedState.completedRooms = Array.from(uniqueRooms.values());
  
  return fixedState;
};

/**
 * Applies all validation and error fixing functions to the game state
 * @param state The current game state
 * @returns The fixed game state
 */
export const fixGameState = (state: GameState): GameState => {
  if (!state) return state;
  
  let fixedState = validateGameState(state);
  fixedState = removeDuplicateCompletedRooms(fixedState);
  
  return fixedState;
}; 