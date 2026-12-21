import React, { useMemo } from 'react';
import { useGameStore } from '../../../game/state/gameStore';
import { encounterIcons, routeIcons } from '../../../game/assets/artPaths';
import type { MapNode, RoomChoice } from '../../../game/core/types';
import { EncounterType } from '../../../game/core/types';
import './RoomChoiceView.css';

interface RoomChoiceViewProps {
  onRoomSelected: (encounterType: string) => void;
}

// Icons, colors, and risk/reward cues for each encounter type
const encounterConfig: Record<string, { icon: string; color: string; description: string; risk: string; reward: string }> = {
  [EncounterType.BATTLE]: {
    icon: encounterIcons.BATTLE,
    color: '#e05050',
    description: 'Fight enemies for rewards',
    risk: 'Medium danger',
    reward: 'Gold + card choice'
  },
  [EncounterType.EVENT]: {
    icon: encounterIcons.EVENT,
    color: '#9060c0',
    description: 'A mysterious encounter awaits',
    risk: 'Unknown outcome',
    reward: 'Story choice'
  },
  [EncounterType.ELITE]: {
    icon: encounterIcons.ELITE,
    color: '#ff8a40',
    description: 'A dangerous elite enemy',
    risk: 'High danger',
    reward: 'Better loot'
  },
  [EncounterType.SHOP]: {
    icon: encounterIcons.SHOP,
    color: '#e0c040',
    description: 'Buy cards and relics',
    risk: 'No combat',
    reward: 'Spend gold for control'
  },
  [EncounterType.TREASURE]: {
    icon: encounterIcons.TREASURE,
    color: '#40c0e0',
    description: 'Discover valuable loot',
    risk: 'Safe reward',
    reward: 'Gold, relic, or card'
  },
  [EncounterType.BOSS]: {
    icon: encounterIcons.BOSS,
    color: '#ff4040',
    description: 'Face a powerful enemy',
    risk: 'High danger',
    reward: 'Major reward + floor progress'
  },
  [EncounterType.REST]: {
    icon: encounterIcons.REST,
    color: '#60a060',
    description: 'Rest and heal',
    risk: 'No reward loot',
    reward: 'Heal or upgrade'
  },
};

const RoomChoiceView: React.FC<RoomChoiceViewProps> = ({ onRoomSelected }) => {
  const {
    currentRoom,
    currentFloor,
    selectRoomChoice,
    completedRooms
  } = useGameStore();

  const currentIndex = currentFloor?.currentRoomIndex || 0;
  const routeRows = useMemo(() => {
    const nodes = currentFloor?.nodes || [];
    const rows = nodes.reduce<Record<number, MapNode[]>>((acc, node) => {
      const rowIndex = typeof node.metadata?.roomIndex === 'number' ? node.metadata.roomIndex : node.y;
      acc[rowIndex] = [...(acc[rowIndex] || []), node];
      return acc;
    }, {});
    return Object.entries(rows)
      .map(([rowIndex, nodesInRow]) => ({
        rowIndex: Number(rowIndex),
        nodes: nodesInRow.slice().sort((a, b) => a.x - b.x),
      }))
      .sort((a, b) => a.rowIndex - b.rowIndex);
  }, [currentFloor?.nodes]);

  const getChoiceForNode = (node: MapNode): RoomChoice | undefined => {
    const roomIndex = typeof node.metadata?.roomIndex === 'number' ? node.metadata.roomIndex : node.y;
    const room = currentFloor?.rooms?.[roomIndex];
    return room?.choices.find(choice => choice.id === node.metadata?.choiceId);
  };

  const currentRowNodes = useMemo(() => (
    routeRows.find(row => row.rowIndex === currentIndex)?.nodes || []
  ), [currentIndex, routeRows]);
  const currentRowHasReachableNode = currentRowNodes.some(node => node.available && !node.completed);
  const routeNodeById = useMemo(() => {
    const nodes = new Map<string, MapNode>();
    routeRows.forEach(row => row.nodes.forEach(node => nodes.set(node.id, node)));
    return nodes;
  }, [routeRows]);
  const routeEdges = useMemo(() => {
    const rowPositionByIndex = new Map(routeRows.map((row, index) => [row.rowIndex, index]));
    const rowCount = Math.max(1, routeRows.length - 1);
    const getX = (node: MapNode) => 10 + (Math.max(0, Math.min(4, node.x)) * 20);
    const getY = (node: MapNode) => {
      const rowIndex = typeof node.metadata?.roomIndex === 'number' ? node.metadata.roomIndex : node.y;
      return 6 + ((rowPositionByIndex.get(rowIndex) || 0) / rowCount) * 88;
    };

    return routeRows.flatMap(row => row.nodes.flatMap(node => (
      node.connections
        .map(connectionId => routeNodeById.get(connectionId))
        .filter((target): target is MapNode => Boolean(target))
        .map(target => ({
          id: `${node.id}-${target.id}`,
          x1: getX(node),
          y1: getY(node),
          x2: getX(target),
          y2: getY(target),
          className: [
            node.completed && target.completed ? 'completed' : '',
            node.completed && target.available && !target.completed ? 'reachable' : '',
            !node.completed && row.rowIndex >= currentIndex ? 'future' : '',
          ].filter(Boolean).join(' ') || 'locked',
        }))
    )));
  }, [currentIndex, routeNodeById, routeRows]);

  // Get the choices for the current room
  const choices = useMemo(() => {
    if (!currentRoom?.choices) {
      // Generate default choices if none exist
      return [
        {
          id: 'battle-1',
          description: 'A guard patrol blocks your path',
          encounterType: EncounterType.BATTLE,
          flavorText: 'They haven\'t noticed you yet...'
        },
        {
          id: 'event-1',
          description: 'A shadowy figure beckons from an alcove',
          encounterType: EncounterType.EVENT,
          flavorText: 'Friend or foe?'
        },
      ] as RoomChoice[];
    }
    const availableNodeChoices = currentRowNodes
      .filter(node => node.available && !node.completed)
      .map(node => currentRoom.choices.find(choice => choice.id === node.metadata?.choiceId))
      .filter((choice): choice is RoomChoice => Boolean(choice));
    return availableNodeChoices.length > 0 ? availableNodeChoices : currentRoom.choices;
  }, [currentRoom, currentRowNodes]);

  // Get progress info
  const roomProgress = useMemo(() => {
    const totalRooms = currentFloor?.rooms?.length || 10;
    const currentIndex = currentFloor?.currentRoomIndex || 0;
    return { current: currentIndex + 1, total: totalRooms };
  }, [currentFloor]);

  const previousRoom = completedRooms.length > 0 ? completedRooms[completedRooms.length - 1] : undefined;
  const isBossGate = choices.some(choice => choice.encounterType === EncounterType.BOSS);

  const handleChoiceSelect = (choice: RoomChoice) => {
    selectRoomChoice(choice.id);
    onRoomSelected(choice.encounterType);
  };

  const handleNodeSelect = (node: MapNode) => {
    const isEmergencyReachable = !currentRowHasReachableNode && node.metadata?.roomIndex === currentIndex && !node.completed;
    if ((!node.available && !isEmergencyReachable) || node.completed) return;
    const choice = getChoiceForNode(node);
    if (!choice) return;
    handleChoiceSelect(choice);
  };

  const getRouteCue = (choice: RoomChoice, index: number) => {
    const tags = choice.narrativeContext || [];
    if (choice.encounterType === EncounterType.BOSS) {
      return { label: 'Floor exit', description: 'Commits to the boss route', icon: routeIcons.boss };
    }
    if (choice.routeIntent === 'setup') {
      return { label: 'Setup route', description: choice.routeHint || 'Changes what opens next', icon: routeIcons.setup };
    }
    if (choice.routeIntent === 'side') {
      return { label: 'Side route', description: choice.routeHint || 'Safer but less direct', icon: routeIcons.side };
    }
    if (choice.routeIntent === 'danger') {
      return { label: 'Danger route', description: choice.routeHint || 'Forces progress under pressure', icon: routeIcons.forward };
    }
    if (choice.routeIntent === 'forward') {
      return { label: 'Forward route', description: choice.routeHint || 'Pushes toward the floor exit', icon: routeIcons.forward };
    }
    if (tags.some(tag => ['diversion', 'distraction', 'information', 'planning', 'technical', 'security', 'sabotage'].includes(tag))) {
      return { label: 'Setup route', description: 'Changes what opens next', icon: routeIcons.setup };
    }
    if (tags.some(tag => ['stealth', 'hiding', 'alternative', 'allies', 'deception', 'disguise'].includes(tag))) {
      return { label: 'Side route', description: 'Safer but less direct', icon: routeIcons.side };
    }
    if (choice.encounterType === EncounterType.BATTLE || choice.encounterType === EncounterType.ELITE || tags.some(tag => ['combat', 'direct', 'access', 'escape'].includes(tag))) {
      return { label: 'Forward route', description: 'Pushes toward the floor exit', icon: routeIcons.forward };
    }
    return index === 0
      ? { label: 'Forward route', description: 'Keeps momentum', icon: routeIcons.forward }
      : { label: 'Side route', description: 'Looks for an angle', icon: routeIcons.side };
  };

  // Get floor-specific narrative
  const getFloorNarrative = () => {
    const floorLevel = currentFloor?.level || 1;
    const narratives = [
      "Cell Block D is the rupture point: noise, open doors, and your first chance to become more than a prisoner.",
      "The administrative wing is where the prison explains itself: records, cameras, schedules, and the people who keep the machine running.",
      "The exterior turns knowledge into execution. Searchlights, dogs, and open ground punish every sloppy route.",
      "Beyond the wall, the prison still reaches for you. This floor is about turning escape into disappearance.",
    ];
    return narratives[floorLevel - 1] || narratives[0];
  };

  const getFloorObjective = () => {
    const floorLevel = currentFloor?.level || 1;
    const objectives = [
      'Objective: get out of the cell block and learn how the prison reacts.',
      'Objective: understand the security machine and bend it toward your escape.',
      'Objective: cross exposed ground using the advantages you earned inside.',
      'Objective: break pursuit and choose what freedom costs.',
    ];
    return objectives[floorLevel - 1] || objectives[0];
  };

  const getStoryBeat = () => {
    const progress = roomProgress.current / roomProgress.total;
    if (progress <= 0.2) return 'Entry';
    if (progress <= 0.45) return 'Pressure';
    if (progress <= 0.7) return 'Complication';
    if (progress < 1) return 'Breach';
    return 'Confrontation';
  };

  const getContinuityText = () => {
    if (!previousRoom?.selectedChoiceDescription) {
      return {
        result: 'The route is still untested.',
        next: 'Choose a node. Details reveal after you commit.',
      };
    }

    return {
      result: previousRoom.routeOutcome || 'Your last route changed the prison response.',
      next: isBossGate
        ? 'The floor has narrowed into a boss gate.'
        : 'The next branch is only partly known.',
    };
  };

  const continuity = getContinuityText();

  const getChoiceNodeTitle = (choice: RoomChoice) => {
    if (choice.encounterType === EncounterType.BOSS) return 'Boss Gate';
    if (choice.encounterType === EncounterType.ELITE) return 'Elite';
    if (choice.encounterType === EncounterType.BATTLE) return 'Fight';
    if (choice.encounterType === EncounterType.SHOP) return 'Shop';
    if (choice.encounterType === EncounterType.REST) return 'Rest';
    if (choice.encounterType === EncounterType.TREASURE) return 'Cache';
    return 'Unknown Event';
  };

  const getChoiceNodeSubtitle = (choice: RoomChoice, index: number) => {
    const cue = getRouteCue(choice, index);
    if (choice.encounterType === EncounterType.BOSS) return cue.label;
    return cue.label.replace(' route', '');
  };

  const getNodeLabel = (node: MapNode) => {
    const choice = getChoiceForNode(node);
    if (!choice) return 'Unknown';
    return getChoiceNodeTitle(choice);
  };

  const getNodeSubtitle = (node: MapNode, index: number) => {
    const choice = getChoiceForNode(node);
    if (!choice) return 'Locked';
    return getChoiceNodeSubtitle(choice, index);
  };

  return (
    <div className="room-choice-view">
      <div className="room-narrative">
        <div className="floor-progress">
          {getStoryBeat()} · Room {roomProgress.current} of {roomProgress.total}
        </div>
        <p className="narrative-text">{getFloorNarrative()}</p>
        <div className="route-continuity">
          <div>{continuity.result}</div>
          <strong>{continuity.next}</strong>
        </div>
        {isBossGate && (
          <div className="boss-gate-warning">
            No side exits remain. Clearing this room means breaking the floor boss.
          </div>
        )}
      </div>

      <div className="current-room-info">
        <h2>{currentRoom?.name || 'Crossroads'}</h2>
        <p className="room-description">
          {isBossGate
            ? 'The final room on this floor is exposed. Pick how you enter the fight.'
            : 'You can read the type of route ahead, but not every consequence. Commit to a path.'}
        </p>
      </div>

      <div className="spire-map-panel">
        <div className="spire-map-header">
          <span>Choose A Path</span>
        </div>
        <div className="spire-map true-route-map">
          <svg className="route-connection-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {routeEdges.map(edge => (
              <line
                key={edge.id}
                className={`route-connection ${edge.className}`}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
              />
            ))}
          </svg>
          {routeRows.map(row => (
            <div
              key={`route-row-${row.rowIndex}`}
              className={`spire-map-row route-graph-row ${row.rowIndex < currentIndex ? 'past-row' : ''} ${row.rowIndex === currentIndex ? 'active-row' : ''} ${row.rowIndex > currentIndex ? 'future-row' : ''}`}
            >
              {row.nodes.map((node, index) => {
                const choice = getChoiceForNode(node);
                const config = encounterConfig[node.type] || encounterConfig[EncounterType.EVENT];
                const isActiveRow = row.rowIndex === currentIndex;
                const isReachable = (node.available || (!currentRowHasReachableNode && isActiveRow)) && !node.completed;
                const isLocked = !node.available && !node.completed;
                const isFuture = row.rowIndex > currentIndex;
                const routeCue = choice ? getRouteCue(choice, index) : undefined;
                const nodeContent = (
                  <>
                    <img
                      className="spire-node-icon"
                      src={isFuture && !node.available ? encounterIcons.EVENT : config.icon}
                      alt=""
                      aria-hidden="true"
                    />
                    <strong>{isFuture && !node.available ? '?' : getNodeLabel(node)}</strong>
                    <small>{isFuture && !node.available ? 'Unknown' : getNodeSubtitle(node, index)}</small>
                    {routeCue && !isFuture && (
                      <img className="spire-route-icon" src={routeCue.icon} alt="" aria-hidden="true" />
                    )}
                  </>
                );

                return isActiveRow && isReachable ? (
                  <button
                    key={node.id}
                    type="button"
                    className={`spire-choice-node route-graph-node reachable ${node.type.toLowerCase()} ${choice?.routeIntent || 'route'}`}
                    style={{ '--choice-color': config.color, '--node-x': node.x, gridColumn: `${node.x + 1}` } as React.CSSProperties}
                    onClick={() => handleNodeSelect(node)}
                    aria-label={`Choose ${getNodeLabel(node)}`}
                  >
                    {nodeContent}
                  </button>
                ) : (
                  <div
                    key={node.id}
                    className={`spire-choice-node route-graph-node static ${node.completed ? 'completed' : ''} ${isLocked ? 'locked' : ''} ${isFuture ? 'future' : ''} ${node.available ? 'available' : ''} ${node.type.toLowerCase()}`}
                    style={{ '--choice-color': config.color, '--node-x': node.x, gridColumn: `${node.x + 1}` } as React.CSSProperties}
                    aria-label={`${getNodeLabel(node)} ${node.completed ? 'completed' : isLocked ? 'locked' : 'future'}`}
                  >
                    {nodeContent}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="path-indicator">
        <div className="path-line" />
        <div className="path-nodes">
          {Array.from({ length: roomProgress.total }, (_, i) => (
            <div 
              key={i}
              className={`path-node ${i < roomProgress.current - 1 ? 'completed' : ''} ${i === roomProgress.current - 1 ? 'current' : ''}`}
            >
              {i === roomProgress.total - 1 && <img className="boss-marker" src={encounterIcons.BOSS} alt="" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomChoiceView;
