import React from 'react';
import type { Floor, MapNode, Room, RoomChoice } from '../../game/core/types';
import { EncounterType } from '../../game/core/types';
import { encounterIcons, routeIcons } from '../../game/assets/artPaths';
import './RunPathMap.css';

interface RunPathMapProps {
  currentFloor?: Floor;
  mapUnlocked?: boolean;
}

const getDominantEncounter = (room: Room, index: number, currentFloor?: Floor) => {
  const choices = room.choices || [];
  if (index === (currentFloor?.rooms.length || 1) - 1 || choices.some(choice => choice.encounterType === EncounterType.BOSS)) {
    return EncounterType.BOSS;
  }
  if (choices.some(choice => choice.encounterType === EncounterType.SHOP)) return EncounterType.SHOP;
  if (choices.some(choice => choice.encounterType === EncounterType.REST)) return EncounterType.REST;
  if (choices.some(choice => choice.encounterType === EncounterType.TREASURE)) return EncounterType.TREASURE;
  if (choices.some(choice => choice.encounterType === EncounterType.ELITE)) return EncounterType.ELITE;
  if (choices.some(choice => choice.encounterType === EncounterType.BATTLE)) return EncounterType.BATTLE;
  return EncounterType.EVENT;
};

const getRouteIntentCounts = (choices: RoomChoice[]) => choices.reduce<Record<string, number>>((counts, choice) => {
  const intent = choice.routeIntent || (choice.encounterType === EncounterType.BATTLE ? 'danger' : 'forward');
  counts[intent] = (counts[intent] || 0) + 1;
  return counts;
}, {});

const getNodeLabel = (encounter: EncounterType) => {
  switch (encounter) {
    case EncounterType.BATTLE:
      return 'Fight';
    case EncounterType.ELITE:
      return 'Elite';
    case EncounterType.SHOP:
      return 'Shop';
    case EncounterType.REST:
      return 'Rest';
    case EncounterType.TREASURE:
      return 'Cache';
    case EncounterType.BOSS:
      return 'Boss';
    case EncounterType.EVENT:
    default:
      return 'Event';
  }
};

const RunPathMap: React.FC<RunPathMapProps> = ({ currentFloor, mapUnlocked = false }) => {
  if (!currentFloor?.rooms?.length) return null;

  const currentIndex = currentFloor.currentRoomIndex || 0;
  const graphNodes = (currentFloor.nodes || []).filter(node => typeof node.metadata?.roomIndex === 'number');
  const graphRows = graphNodes.reduce<Record<number, MapNode[]>>((rows, node) => {
    const rowIndex = node.metadata.roomIndex as number;
    rows[rowIndex] = [...(rows[rowIndex] || []), node];
    return rows;
  }, {});
  const routeRows = Object.entries(graphRows)
    .map(([rowIndex, nodes]) => ({
      rowIndex: Number(rowIndex),
      nodes: nodes.slice().sort((a, b) => a.x - b.x),
    }))
    .sort((a, b) => a.rowIndex - b.rowIndex);
  const routeNodeById = new Map(graphNodes.map(node => [node.id, node]));
  const rowPositionByIndex = new Map(routeRows.map((row, index) => [row.rowIndex, index]));
  const routeRowCount = Math.max(1, routeRows.length - 1);
  const getNodeX = (node: MapNode) => 10 + (Math.max(0, Math.min(4, node.x)) * 20);
  const getNodeY = (node: MapNode) => {
    const rowIndex = typeof node.metadata?.roomIndex === 'number' ? node.metadata.roomIndex : node.y;
    return 6 + ((rowPositionByIndex.get(rowIndex) || 0) / routeRowCount) * 88;
  };
  const routeEdges = routeRows.flatMap(row => row.nodes.flatMap(node => (
    node.connections
      .map(connectionId => routeNodeById.get(connectionId))
      .filter((target): target is MapNode => Boolean(target))
      .map(target => ({
        id: `${node.id}-${target.id}`,
        x1: getNodeX(node),
        y1: getNodeY(node),
        x2: getNodeX(target),
        y2: getNodeY(target),
        className: [
          node.completed && target.completed ? 'completed' : '',
          node.completed && target.available && !target.completed ? 'reachable' : '',
          row.rowIndex >= currentIndex ? 'future' : '',
        ].filter(Boolean).join(' ') || 'locked',
      }))
  )));
  const visibleRooms = mapUnlocked
    ? currentFloor.rooms
    : currentFloor.rooms.slice(0, Math.min(currentFloor.rooms.length, currentIndex + 1));

  if (routeRows.length > 0) {
    return (
      <div className="run-path-map" aria-label="Current route map">
        <div className="run-map-header">
          <div>
            <span className="phase-kicker">{mapUnlocked ? 'Route Map' : 'Map Locked'}</span>
            <h2>{mapUnlocked ? currentFloor.name : 'Learning The Prison'}</h2>
          </div>
          <p>
            {mapUnlocked
              ? 'The route graph shows committed paths, reachable nodes, and branches now locked out.'
              : 'Finish one run to unlock advance route planning. For now, only your reached path is reliable.'}
          </p>
        </div>

        <div className="run-map-graph">
          <svg className="run-map-connection-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {routeEdges.map(edge => (
              <line
                key={edge.id}
                className={`run-map-connection ${edge.className}`}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
              />
            ))}
          </svg>
          {routeRows.map(row => {
            const rowVisible = mapUnlocked || row.rowIndex <= currentIndex;
            if (!rowVisible) return null;
            return (
              <div
                key={`graph-row-${row.rowIndex}`}
                className={`run-map-graph-row ${row.rowIndex < currentIndex ? 'past' : ''} ${row.rowIndex === currentIndex ? 'current' : ''}`}
              >
                {row.nodes.map(node => {
                  const isFuture = row.rowIndex > currentIndex;
                  const isMystery = isFuture && !node.available;
                  return (
                    <div
                      key={node.id}
                      className={`run-map-graph-node ${node.type.toLowerCase()} ${node.completed ? 'completed' : ''} ${node.available ? 'available' : ''} ${isMystery ? 'mystery' : ''}`}
                      style={{ gridColumn: `${node.x + 1}` }}
                      title={node.metadata?.choiceDescription || node.metadata?.roomName || node.type}
                    >
                      {isMystery ? (
                        <strong>?</strong>
                      ) : (
                        <img src={encounterIcons[node.type]} alt="" aria-hidden="true" />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="run-map-legend">
          <span><i className="legend-dot current" /> Reachable</span>
          <span><i className="legend-dot completed" /> Chosen</span>
          <span><i className="legend-dot future" /> Locked/Future</span>
        </div>
      </div>
    );
  }

  return (
    <div className="run-path-map" aria-label="Current route map">
      <div className="run-map-header">
        <div>
          <span className="phase-kicker">{mapUnlocked ? 'Route Map' : 'Map Locked'}</span>
          <h2>{mapUnlocked ? currentFloor.name : 'Learning The Prison'}</h2>
        </div>
        <p>
          {mapUnlocked
            ? 'Your completed runs reveal the route shape. Future rooms stay marked until you clear or reach them.'
            : 'Finish one run to unlock advance route planning. For now, you only know the ground under your feet.'}
        </p>
      </div>

      <div className="run-map-track">
        {visibleRooms.map((room, index) => {
          const encounter = getDominantEncounter(room, index, currentFloor);
          const isCompleted = index < currentIndex || room.completed;
          const isCurrent = index === currentIndex;
          const isMystery = mapUnlocked && index > currentIndex;
          const routeCounts = getRouteIntentCounts(room.choices || []);
          const nextRoom = visibleRooms[index + 1];

          return (
            <div
              key={`${room.id}-${index}`}
              className={`run-map-node-wrap ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${isMystery ? 'mystery' : ''}`}
            >
              <div className="run-map-node-card">
                <div className={`run-map-node ${isMystery ? 'mystery' : encounter.toLowerCase()}`}>
                  {isMystery ? (
                    <strong aria-hidden="true">?</strong>
                  ) : (
                    <img src={encounterIcons[encounter]} alt="" aria-hidden="true" />
                  )}
                  <span>{index + 1}</span>
                </div>
                <div className="run-map-node-copy">
                  <strong>{isMystery ? 'Unknown Route' : `${isCurrent ? 'Now: ' : ''}${room.name}`}</strong>
                  <small>
                    {isMystery
                      ? 'Uncleared path intel'
                      : `${getNodeLabel(encounter)} · ${room.choices.length} route${room.choices.length === 1 ? '' : 's'}`}
                  </small>
                </div>
                {isMystery ? (
                  <div className="run-map-intents mystery-intel">
                    <span title="Reach or clear this room to reveal its exact routes.">?</span>
                  </div>
                ) : (
                  <div className="run-map-intents" aria-label="Route options">
                    {Object.entries(routeCounts).slice(0, 4).map(([intent, count]) => (
                      <span key={intent} title={`${count} ${intent} route${count === 1 ? '' : 's'}`}>
                        <img src={routeIcons[intent as keyof typeof routeIcons] || routeIcons.forward} alt="" aria-hidden="true" />
                        {count}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {nextRoom && <div className="run-map-connector" aria-hidden="true" />}
            </div>
          );
        })}
      </div>

      <div className="run-map-legend">
        <span><i className="legend-dot current" /> Current</span>
        <span><i className="legend-dot completed" /> Cleared</span>
        <span><i className="legend-dot future" /> {mapUnlocked ? 'Unknown Ahead' : 'Locked Ahead'}</span>
      </div>
    </div>
  );
};

export default RunPathMap;
