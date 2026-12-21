import React, { useEffect, useRef } from 'react';
import type { CompletedRoom } from '../../game/core/types';
import './JourneyMap.css';

interface JourneyMapProps {
  completedRooms: CompletedRoom[];
}

// Define room types
type RoomType = 'combat' | 'shop' | 'treasure' | 'rest' | 'event' | 'boss' | 'default';

// Define colors for different room types
const roomColors: Record<RoomType, string> = {
  'combat': '#d13438', // Red for combat
  'shop': '#4a7c59',   // Green for shop
  'treasure': '#c45c24', // Orange for treasure
  'rest': '#2a7fff',   // Blue for rest
  'event': '#9370db',  // Purple for events
  'boss': '#8b0000',   // Dark red for boss
  'default': '#666666' // Gray for unknown
};

const JourneyMap: React.FC<JourneyMapProps> = ({ completedRooms }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Helper function to determine room type from eventId
  const getRoomType = (eventId: string): RoomType => {
    if (!eventId) return 'default';
    if (eventId.startsWith('combat-')) return 'combat';
    if (eventId.startsWith('shop-')) return 'shop';
    if (eventId.startsWith('treasure-')) return 'treasure';
    if (eventId.startsWith('rest-')) return 'rest';
    if (eventId.startsWith('boss-')) return 'boss';
    return 'event';
  };
  
  // Helper function to get floor number from room name
  const getFloorNumber = (roomName: string | undefined): number => {
    if (!roomName) return 1;
    const match = roomName.match(/Floor (\d+)/i);
    return match ? parseInt(match[1]) : 1;
  };
  
  // Helper function to get color for room type
  const getRoomColor = (eventId: string): string => {
    const roomType = getRoomType(eventId);
    return roomColors[roomType];
  };
  
  useEffect(() => {
    if (!canvasRef.current || completedRooms.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Group rooms by floor
    const roomsByFloor: { [key: number]: CompletedRoom[] } = {};
    let maxFloor = 1;
    
    completedRooms.forEach(room => {
      const floor = getFloorNumber(room.name);
      if (!roomsByFloor[floor]) roomsByFloor[floor] = [];
      roomsByFloor[floor].push(room);
      maxFloor = Math.max(maxFloor, floor);
    });
    
    // Calculate dimensions
    const padding = 40;
    const floorHeight = (canvas.height - padding * 2) / maxFloor;
    const nodeRadius = 10;
    const nodeSpacing = Math.min(80, (canvas.width - padding * 2) / 
      (Math.max(...Object.values(roomsByFloor).map(rooms => rooms.length))));
    
    // Draw floor labels
    ctx.font = '14px Arial';
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    
    for (let floor = 1; floor <= maxFloor; floor++) {
      const y = padding + (maxFloor - floor) * floorHeight + floorHeight / 2;
      ctx.fillText(`Floor ${floor}`, padding - 10, y + 5);
    }
    
    // Draw nodes and connections
    let prevX = 0;
    let prevY = 0;
    
    completedRooms.forEach((room, index) => {
      const floor = getFloorNumber(room.name);
      const floorRooms = roomsByFloor[floor];
      const roomIndexInFloor = floorRooms.indexOf(room);
      
      // Calculate position
      const x = padding + roomIndexInFloor * nodeSpacing + nodeSpacing / 2;
      const y = padding + (maxFloor - floor) * floorHeight + floorHeight / 2;
      
      // Draw connection line from previous node
      if (index > 0) {
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = '#555555';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      
      // Draw node
      ctx.beginPath();
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
      ctx.fillStyle = getRoomColor(room.eventId);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Store current position for next connection
      prevX = x;
      prevY = y;
    });
    
    // Draw legend
    const legendX = canvas.width - 150;
    const legendY = 30;
    const legendSpacing = 25;
    
    ctx.font = '14px Arial';
    ctx.textAlign = 'left';
    
    Object.entries(roomColors).forEach(([type, color], index) => {
      if (type === 'default') return; // Skip default color in legend
      
      const y = legendY + index * legendSpacing;
      
      // Draw color box
      ctx.fillStyle = color;
      ctx.fillRect(legendX, y - 10, 15, 15);
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(legendX, y - 10, 15, 15);
      
      // Draw label
      ctx.fillStyle = '#ffffff';
      ctx.fillText(type.charAt(0).toUpperCase() + type.slice(1), legendX + 25, y);
    });
    
  }, [completedRooms]);
  
  return (
    <div className="journey-map-container">
      <h3>Your Journey Map</h3>
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        className="journey-map-canvas"
      />
      <p className="journey-map-help">This map shows your path through the prison. Each node represents a room you visited.</p>
    </div>
  );
};

export default JourneyMap; 