import { v4 as uuidv4 } from 'uuid';
import type { Floor, MapNode } from '../core/types';
import { EncounterType } from '../core/types';
import { floorOneBoss, floorTwoBoss, floorThreeBoss, floorFourBoss } from './enemies';
import { getRoomsForFloor } from './rooms';

// Helper function to create a map node
const createNode = (
  type: EncounterType,
  x: number,
  y: number,
  connections: string[] = [],
  available: boolean = false,
  metadata: any = {}
): MapNode => ({
  id: uuidv4(),
  type,
  x,
  y,
  connections,
  completed: false,
  available,
  metadata
});

// Helper function to randomly determine if a node should be an event node
const getRandomNodeType = (floor: number, position: number): { type: EncounterType, metadata?: any } => {
  // Base chance for an event node
  let eventChance = 0.2; // 20% chance for an event
  
  // Increase chance on later floors
  if (floor === 2) eventChance = 0.25;
  if (floor === 3) eventChance = 0.3;
  if (floor === 4) eventChance = 0.35; // Even more events on the final floor
  
  // Character unlock events are rarer and only appear on specific positions
  const characterUnlockChance = 0.1; // 10% chance for character unlock event
  
  // Only allow character unlock events on floor 2 or on specific positions of floor 1
  const canHaveCharacterUnlock = (floor === 2) || (floor === 1 && position > 2) || (floor === 3 && position > 1);
  
  if (Math.random() < eventChance) {
    // It's an event node
    if (canHaveCharacterUnlock && Math.random() < characterUnlockChance) {
      // It's a character unlock event
      return { 
        type: EncounterType.EVENT, 
        metadata: { 
          isCharacterUnlock: true,
          characterId: 'char_2' // The Warden character ID
        } 
      };
    }
    return { type: EncounterType.EVENT };
  }
  
  // Default to battle
  return { type: EncounterType.BATTLE };
};

// Create a south-to-north floor 1 map - Prison Cell Block
export const createFloorOneMap = (): Floor => {
  // Create nodes - starting from the bottom (south) and going up (north)
  // Y coordinates increase as we go north (bottom to top)
  
  // Start node (bottom of the map) - Your Prison Cell
  const startNode = createNode(EncounterType.EVENT, 2, 0, [], true, { roomName: 'Your Prison Cell' });
  
  // First row above start (Row 1) - Cell Block Corridor
  const node1A = createNode(EncounterType.BATTLE, 0, 1, [startNode.id], false, { roomName: 'Cell Block Corridor' });
  const node1B = createNode(EncounterType.EVENT, 2, 1, [startNode.id], false, { roomName: 'Cell Block Corridor' });
  const node1C = createNode(EncounterType.EVENT, 4, 1, [startNode.id], false, { roomName: 'Cell Block Corridor' });
  
  // Second row (Row 2) - Prison Junction
  const node2A = createNode(EncounterType.BATTLE, 1, 2, [node1A.id, node1B.id], false, { roomName: 'Prison Junction' });
  const node2B = createNode(EncounterType.SHOP, 3, 2, [node1B.id, node1C.id], false, { roomName: 'Prison Junction' });
  
  // Third row (Row 3) - Abandoned Guard Post & Mysterious Cell
  const node3A = createNode(EncounterType.EVENT, 0, 3, [node2A.id], false, { roomName: 'Mysterious Cell' });
  const node3B = createNode(EncounterType.TREASURE, 2, 3, [node2A.id, node2B.id], false, { roomName: 'Abandoned Guard Post' });
  const node3C = createNode(EncounterType.REST, 4, 3, [node2B.id], false, { roomName: 'Abandoned Guard Post' });
  
  // Fourth row (Row 4) - Block A Security Checkpoint
  const node4A = createNode(EncounterType.EVENT, 1, 4, [node3A.id, node3B.id], false, { roomName: 'Block A Security Checkpoint' });
  const node4B = createNode(EncounterType.BATTLE, 3, 4, [node3B.id, node3C.id], false, { roomName: 'Block A Security Checkpoint' });
  
  // Boss node (top of the map) - Block A Warden's Office
  const bossNode = createNode(EncounterType.BOSS, 2, 5, [node4A.id, node4B.id], false, { roomName: 'Block A Warden\'s Office' });
  
  // Update connections for the start node
  startNode.connections = [node1A.id, node1B.id, node1C.id];
  
  // Create the floor
  return {
    id: 'floor_1',
    name: 'Prison Cell Block A',
    level: 1,
    nodes: [
      startNode,
      node1A, node1B, node1C,
      node2A, node2B,
      node3A, node3B, node3C,
      node4A, node4B,
      bossNode
    ],
    bossId: floorOneBoss.id,
    completed: false,
    currentRoomIndex: 0,
    rooms: getRoomsForFloor(1)
  };
};

// Create a south-to-north floor 2 map - Administrative Wing
export const createFloorTwoMap = (): Floor => {
  // Create nodes - starting from the bottom (south) and going up (north)
  
  // Start node (bottom of the map) - Administrative Wing Entrance
  const startNode = createNode(EncounterType.EVENT, 2, 0, [], true, { roomName: 'Administrative Wing Entrance' });
  
  // First row above start (Row 1) - Communications Center
  const node1A = createNode(EncounterType.EVENT, 0, 1, [startNode.id], false, { roomName: 'Communications Center' });
  const node1B = createNode(EncounterType.BATTLE, 2, 1, [startNode.id], false, { roomName: 'Communications Center' });
  const node1C = createNode(EncounterType.EVENT, 4, 1, [startNode.id], false, { roomName: 'Communications Center' });
  
  // Second row (Row 2) - Security Control Room
  const node2A = createNode(EncounterType.BATTLE, 1, 2, [node1A.id, node1B.id], false, { roomName: 'Security Control Room' });
  const node2B = createNode(EncounterType.TREASURE, 3, 2, [node1B.id, node1C.id], false, { roomName: 'Security Control Room' });
  
  // Third row (Row 3) - Staff Quarters
  const node3A = createNode(EncounterType.REST, 0, 3, [node2A.id], false, { roomName: 'Staff Quarters' });
  const node3B = createNode(EncounterType.SHOP, 2, 3, [node2A.id, node2B.id], false, { roomName: 'Staff Quarters' });
  const node3C = createNode(EncounterType.EVENT, 4, 3, [node2B.id], false, { roomName: 'Staff Quarters' });
  
  // Fourth row (Row 4) - Prison Archives
  const node4A = createNode(EncounterType.EVENT, 1, 4, [node3A.id, node3B.id], false, { roomName: 'Prison Archives' });
  const node4B = createNode(EncounterType.TREASURE, 3, 4, [node3B.id, node3C.id], false, { roomName: 'Prison Archives' });
  
  // Boss node (top of the map) - Main Warden's Office
  const bossNode = createNode(EncounterType.BOSS, 2, 5, [node4A.id, node4B.id], false, { roomName: 'Main Warden\'s Office' });
  
  // Update connections for the start node
  startNode.connections = [node1A.id, node1B.id, node1C.id];
  
  // Create the floor
  return {
    id: 'floor_2',
    name: 'Administrative Wing',
    level: 2,
    nodes: [
      startNode,
      node1A, node1B, node1C,
      node2A, node2B,
      node3A, node3B, node3C,
      node4A, node4B,
      bossNode
    ],
    bossId: floorTwoBoss.id,
    completed: false,
    currentRoomIndex: 0,
    rooms: getRoomsForFloor(2)
  };
};

// Create a south-to-north floor 3 map - Prison Exterior
export const createFloorThreeMap = (): Floor => {
  // Create nodes - starting from the bottom (south) and going up (north)
  
  // Start node (bottom of the map) - Exterior Courtyard
  const startNode = createNode(EncounterType.EVENT, 2, 0, [], true, { roomName: 'Exterior Courtyard' });
  
  // First row above start (Row 1) - Guard Barracks
  const node1A = createNode(EncounterType.TREASURE, 0, 1, [startNode.id], false, { roomName: 'Guard Barracks' });
  const node1B = createNode(EncounterType.BATTLE, 2, 1, [startNode.id], false, { roomName: 'Guard Barracks' });
  const node1C = createNode(EncounterType.EVENT, 4, 1, [startNode.id], false, { roomName: 'Guard Barracks' });
  
  // Second row (Row 2) - Maintenance Shed
  const node2A = createNode(EncounterType.EVENT, 1, 2, [node1A.id, node1B.id], false, { roomName: 'Maintenance Shed' });
  const node2B = createNode(EncounterType.SHOP, 3, 2, [node1B.id, node1C.id], false, { roomName: 'Maintenance Shed' });
  
  // Third row (Row 3) - Perimeter Fence
  const node3A = createNode(EncounterType.EVENT, 0, 3, [node2A.id], false, { roomName: 'Perimeter Fence' });
  const node3B = createNode(EncounterType.BATTLE, 2, 3, [node2A.id, node2B.id], false, { roomName: 'Perimeter Fence' });
  const node3C = createNode(EncounterType.REST, 4, 3, [node2B.id], false, { roomName: 'Maintenance Shed' });
  
  // Fourth row (Row 4) - Watchtower Blind Spot
  const node4A = createNode(EncounterType.EVENT, 1, 4, [node3A.id, node3B.id], false, { roomName: 'Watchtower Blind Spot' });
  const node4B = createNode(EncounterType.BATTLE, 3, 4, [node3B.id, node3C.id], false, { roomName: 'Watchtower Blind Spot' });
  
  // Boss node (top of the map) - Prison Exterior Wall
  const bossNode = createNode(EncounterType.BOSS, 2, 5, [node4A.id, node4B.id], false, { roomName: 'Prison Exterior Wall' });
  
  // Update connections for the start node
  startNode.connections = [node1A.id, node1B.id, node1C.id];
  
  // Create the floor
  return {
    id: 'floor_3',
    name: 'Prison Exterior',
    level: 3,
    nodes: [
      startNode,
      node1A, node1B, node1C,
      node2A, node2B,
      node3A, node3B, node3C,
      node4A, node4B,
      bossNode
    ],
    bossId: floorThreeBoss.id,
    completed: false,
    currentRoomIndex: 0,
    rooms: getRoomsForFloor(3)
  };
};

// Create a south-to-north floor 4 map - Prison Outskirts
export const createFloorFourMap = (): Floor => {
  // Create nodes - starting from the bottom (south) and going up (north)
  
  // Start node (bottom of the map) - Forest Edge
  const startNode = createNode(EncounterType.EVENT, 2, 0, [], true, { roomName: 'Forest Edge' });
  
  // First row above start (Row 1) - Abandoned Road
  const node1A = createNode(EncounterType.EVENT, 0, 1, [startNode.id], false, { roomName: 'Abandoned Road' });
  const node1B = createNode(EncounterType.BATTLE, 2, 1, [startNode.id], false, { roomName: 'Abandoned Road' });
  const node1C = createNode(EncounterType.TREASURE, 4, 1, [startNode.id], false, { roomName: 'Abandoned Road' });
  
  // Second row (Row 2) - Rural Hideout
  const node2A = createNode(EncounterType.REST, 1, 2, [node1A.id, node1B.id], false, { roomName: 'Rural Hideout' });
  const node2B = createNode(EncounterType.SHOP, 3, 2, [node1B.id, node1C.id], false, { roomName: 'Rural Hideout' });
  
  // Third row (Row 3) - Police Checkpoint
  const node3A = createNode(EncounterType.BATTLE, 0, 3, [node2A.id], false, { roomName: 'Police Checkpoint' });
  const node3B = createNode(EncounterType.EVENT, 2, 3, [node2A.id, node2B.id], false, { roomName: 'Police Checkpoint' });
  const node3C = createNode(EncounterType.TREASURE, 4, 3, [node2B.id], false, { roomName: 'Police Checkpoint' });
  
  // Fourth row (Row 4) - Coastal Path
  const node4A = createNode(EncounterType.EVENT, 1, 4, [node3A.id, node3B.id], false, { roomName: 'Coastal Path' });
  const node4B = createNode(EncounterType.BATTLE, 3, 4, [node3B.id, node3C.id], false, { roomName: 'Coastal Path' });
  
  // Boss node (top of the map) - Harbor Escape
  const bossNode = createNode(EncounterType.BOSS, 2, 5, [node4A.id, node4B.id], false, { roomName: 'Harbor Escape' });
  
  // Update connections for the start node
  startNode.connections = [node1A.id, node1B.id, node1C.id];
  
  // Create the floor
  return {
    id: 'floor_4',
    name: 'Prison Outskirts',
    level: 4,
    nodes: [
      startNode,
      node1A, node1B, node1C,
      node2A, node2B,
      node3A, node3B, node3C,
      node4A, node4B,
      bossNode
    ],
    bossId: floorFourBoss.id,
    completed: false,
    currentRoomIndex: 0,
    rooms: getRoomsForFloor(4)
  };
}; 