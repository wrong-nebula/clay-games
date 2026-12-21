import type { Room, RoomChoice, CompletedRoom } from '../core/types';
import { EncounterType } from '../core/types';
import { v4 as uuidv4 } from 'uuid';

// Helper function to create a unique ID
const createId = () => uuidv4();

type RouteIntent = 'forward' | 'side' | 'setup' | 'danger';
const FLOOR_ROUTE_ROOM_COUNT_RANGES: Record<number, { min: number; max: number }> = {
  1: { min: 5, max: 6 },
  2: { min: 5, max: 7 },
  3: { min: 5, max: 7 },
  4: { min: 5, max: 7 },
};

const rollRouteLength = (floor: number) => {
  const range = FLOOR_ROUTE_ROOM_COUNT_RANGES[floor] || { min: 5, max: 7 };
  return range.min + Math.floor(Math.random() * (range.max - range.min + 1));
};

const inferRouteIntent = (choice: RoomChoice): RouteIntent => {
  const tags = choice.narrativeContext || [];
  if (choice.encounterType === EncounterType.BOSS || tags.some(tag => ['combat', 'direct', 'escape', 'access', 'speed', 'final'].includes(tag))) {
    return choice.encounterType === EncounterType.BATTLE ? 'danger' : 'forward';
  }
  if (tags.some(tag => ['diversion', 'distraction', 'information', 'planning', 'technical', 'security', 'sabotage', 'surveillance'].includes(tag))) {
    return 'setup';
  }
  if (tags.some(tag => ['stealth', 'hiding', 'alternative', 'allies', 'deception', 'disguise', 'patience'].includes(tag))) {
    return 'side';
  }
  if (choice.encounterType === EncounterType.BATTLE) {
    return 'danger';
  }
  return 'forward';
};

const getRouteHintForChoice = (choice: RoomChoice): string => {
  switch (inferRouteIntent(choice)) {
    case 'setup':
      return 'Creates leverage for the next room instead of simply looping back to the same choice.';
    case 'side':
      return 'Branches sideways for safety, allies, or information before returning to the escape line.';
    case 'danger':
      return 'Forces progress through resistance and raises the pressure around the route.';
    case 'forward':
    default:
      return 'Moves the escape route closer to the floor exit.';
  }
};

const floorExitNames: Record<number, string> = {
  1: 'Cell Block Captain',
  2: 'Lockdown Commander',
  3: 'Yard Response Chief',
  4: 'Warden\'s Last Detail',
};

const getLastRouteIntent = (choice?: RoomChoice): RouteIntent | undefined => {
  if (!choice) return undefined;
  return choice.routeIntent || inferRouteIntent(choice);
};

const getRouteMemoryChoice = (lastChoice: RoomChoice, floor: number): RoomChoice => {
  const intent = getLastRouteIntent(lastChoice);
  const routeName = lastChoice.description.toLowerCase();

  if (intent === 'setup') {
    return {
      id: createId(),
      description: 'Cash in the plan before the guards adapt',
      encounterType: EncounterType.TREASURE,
      flavorText: `The work you did around "${routeName}" creates a brief opening. You can turn preparation into supplies before the floor changes shape.`,
      narrativeContext: ['planning', 'payoff', 'resources', 'forward'],
      routeIntent: 'forward',
      routeHint: 'Pays off your setup with resources, then moves the escape line forward.',
    };
  }

  if (intent === 'side') {
    return {
      id: createId(),
      description: 'Follow the side route until it reconnects with the main escape',
      encounterType: EncounterType.EVENT,
      flavorText: `The detour from "${routeName}" has not looped you backward. It reveals a different angle on the same floor.`,
      narrativeContext: ['side', 'stealth', 'alternative', 'continuity'],
      routeIntent: 'side',
      routeHint: 'Extends the side path into a new event before reconnecting with the main route.',
    };
  }

  if (intent === 'danger') {
    return {
      id: createId(),
      description: 'Push through the response team before they lock the route',
      encounterType: EncounterType.BATTLE,
      flavorText: `The noise from "${routeName}" brings backup fast. Winning the fight keeps the route from collapsing behind you.`,
      narrativeContext: ['combat', 'guards', 'pressure', 'forward'],
      routeIntent: 'danger',
      routeHint: 'Turns the alarm response into a dangerous but direct way forward.',
    };
  }

  return {
    id: createId(),
    description: 'Press toward the next floor marker',
    encounterType: EncounterType.EVENT,
    flavorText: `The momentum from "${routeName}" carries you deeper into Floor ${floor}, but the next choice determines whether you keep speed or buy safety.`,
    narrativeContext: ['forward', 'momentum', 'escape'],
    routeIntent: 'forward',
    routeHint: 'Keeps the story moving forward while offering a new tradeoff.',
  };
};

const addRouteMemoryChoices = (rooms: Room[], floor: number, lastChoice?: RoomChoice): Room[] => {
  if (!lastChoice || rooms.length < 3) return rooms;

  const targetIndex = Math.min(2, rooms.length - 2);
  return rooms.map((room, index) => {
    if (index !== targetIndex || room.choices.some(choice => choice.id.startsWith('route-memory-'))) {
      return room;
    }

    const memoryChoice = getRouteMemoryChoice(lastChoice, floor);
    return {
      ...room,
      choices: [
        ...room.choices,
        {
          ...memoryChoice,
          id: `route-memory-${memoryChoice.id}`,
        },
      ],
    };
  });
};

const floorPressureForks: Record<number, Omit<RoomChoice, 'id'>> = {
  1: {
    description: 'Cut through the laundry chute before the block seals',
    encounterType: EncounterType.EVENT,
    flavorText: 'The chute drops toward service corridors that were never meant for inmates, but the metal is slick and loud.',
    narrativeContext: ['side', 'maintenance', 'stealth', 'escape'],
    routeIntent: 'side',
    routeHint: 'Adds a floor-specific side branch that avoids repeating the same cell-block options.',
  },
  2: {
    description: 'Plant a false transfer order in the admin queue',
    encounterType: EncounterType.EVENT,
    flavorText: 'A forged order can move guards, prisoners, and doors without anyone realizing you touched the system.',
    narrativeContext: ['setup', 'administration', 'deception', 'security'],
    routeIntent: 'setup',
    routeHint: 'Creates administrative leverage instead of another generic records search.',
  },
  3: {
    description: 'Hijack the yard work crew route',
    encounterType: EncounterType.BATTLE,
    flavorText: 'The work crew has tools, cover, and a path near the wall. The guards assigned to them will not give it up quietly.',
    narrativeContext: ['danger', 'yard', 'tools', 'combat'],
    routeIntent: 'danger',
    routeHint: 'Turns the exterior floor into a contested physical route toward the wall.',
  },
  4: {
    description: 'Burn the last checkpoint schedule',
    encounterType: EncounterType.EVENT,
    flavorText: 'At this depth, information is more valuable destroyed than stolen. If the schedule burns, the response becomes confused.',
    narrativeContext: ['setup', 'final', 'sabotage', 'escape'],
    routeIntent: 'setup',
    routeHint: 'Adds a final-floor sabotage branch before the last confrontation.',
  },
};

const addFloorPressureFork = (rooms: Room[], floor: number): Room[] => {
  const fork = floorPressureForks[floor];
  if (!fork || rooms.length < 4) return rooms;

  const targetIndex = Math.min(3, rooms.length - 2);
  return rooms.map((room, index) => {
    if (index !== targetIndex || room.choices.some(choice => choice.id.startsWith('floor-pressure-'))) {
      return room;
    }

    return {
      ...room,
      choices: [
        ...room.choices,
        {
          ...fork,
          id: `floor-pressure-${floor}-${createId()}`,
        },
      ],
    };
  });
};

const proceduralEventSpaces: Record<number, Omit<Room, 'id' | 'completed'>[]> = {
  1: [
    {
      name: 'Inmate Workshop',
      description: 'A few prisoners have turned a maintenance alcove into a quiet workshop. Nothing here is free, but almost everything can be made useful.',
      choices: [
        {
          id: createId(),
          description: 'Pay the tinker to improve a card',
          encounterType: EncounterType.EVENT,
          flavorText: 'A careful hand can turn one rough tactic into something reliable.',
          narrativeContext: ['trade', 'upgrade', 'workshop', 'cost', 'tools'],
          routeIntent: 'setup',
          routeHint: 'A cost-based event space that can upgrade your deck before the route continues.',
        },
        {
          id: createId(),
          description: 'Trade blood for emergency contraband',
          encounterType: EncounterType.EVENT,
          flavorText: 'The inmates do not need gold if you can create the distraction they want.',
          narrativeContext: ['trade', 'hp_cost', 'contraband', 'risk', 'resources'],
          routeIntent: 'danger',
          routeHint: 'Spend health for a stronger immediate reward.',
        },
        {
          id: createId(),
          description: 'Let them strip dead weight from your kit',
          encounterType: EncounterType.EVENT,
          flavorText: 'Some cards are habits. Some habits get people caught.',
          narrativeContext: ['trade', 'remove', 'deck_fix', 'side', 'tools'],
          routeIntent: 'side',
          routeHint: 'A cleanup event that can remove weak cards from the deck.',
        },
      ],
    },
  ],
  2: [
    {
      name: 'Contraband Broker',
      description: 'A clerk with too many keys and not enough loyalty runs a trade desk out of an abandoned records cage.',
      choices: [
        {
          id: createId(),
          description: 'Buy a sealed relic from the broker',
          encounterType: EncounterType.EVENT,
          flavorText: 'The price is high because the broker knows you do not have time to haggle.',
          narrativeContext: ['trade', 'gold_cost', 'relic', 'broker', 'contraband'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Sell a route secret for a new tactic',
          encounterType: EncounterType.EVENT,
          flavorText: 'Information is currency in the administrative wing.',
          narrativeContext: ['trade', 'card_reward', 'information', 'cost'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Burn a bad file from your record',
          encounterType: EncounterType.EVENT,
          flavorText: 'The record room can erase more than paperwork if you know what to destroy.',
          narrativeContext: ['trade', 'remove', 'records', 'deck_fix'],
          routeIntent: 'setup',
        },
      ],
    },
  ],
  3: [
    {
      name: 'Yard Deal Circle',
      description: 'Under the noise of lockdown, inmates, workers, and crooked guards barter around a tipped tool cart.',
      choices: [
        {
          id: createId(),
          description: 'Trade gold for a cleaner combat trick',
          encounterType: EncounterType.EVENT,
          flavorText: 'The yard has taught people how to survive fights. They will teach you for a price.',
          narrativeContext: ['trade', 'gold_cost', 'upgrade', 'combat', 'yard'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Take a risky job for a relic',
          encounterType: EncounterType.EVENT,
          flavorText: 'The job hurts, but the payoff might carry the rest of the floor.',
          narrativeContext: ['trade', 'hp_cost', 'relic', 'risk', 'yard'],
          routeIntent: 'danger',
        },
        {
          id: createId(),
          description: 'Swap a weak habit for a sharper route',
          encounterType: EncounterType.EVENT,
          flavorText: 'The deal circle knows what slows runners down.',
          narrativeContext: ['trade', 'remove', 'card_reward', 'deck_fix'],
          routeIntent: 'side',
        },
      ],
    },
  ],
  4: [
    {
      name: 'Last-Chance Exchange',
      description: 'Past the outer wall, an emergency cache and a frightened contact offer one final chance to rebuild your plan before the last pursuit closes.',
      choices: [
        {
          id: createId(),
          description: 'Spend gold on one final upgrade',
          encounterType: EncounterType.EVENT,
          flavorText: 'No one discounts supplies this close to freedom.',
          narrativeContext: ['trade', 'gold_cost', 'upgrade', 'final'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Take the painful stimulant cache',
          encounterType: EncounterType.EVENT,
          flavorText: 'It gets you moving now. You can worry about the cost if you live.',
          narrativeContext: ['trade', 'hp_cost', 'energy', 'card_reward', 'final'],
          routeIntent: 'danger',
        },
        {
          id: createId(),
          description: 'Drop everything that slows the final sprint',
          encounterType: EncounterType.EVENT,
          flavorText: 'Freedom has a weight limit.',
          narrativeContext: ['trade', 'remove', 'final', 'escape'],
          routeIntent: 'side',
        },
      ],
    },
  ],
};

const createProceduralEventSpace = (floor: number): Room | undefined => {
  const spaces = proceduralEventSpaces[floor];
  if (!spaces?.length) return undefined;
  const space = spaces[Math.floor(Math.random() * spaces.length)];
  return JSON.parse(JSON.stringify({
    ...space,
    id: `procedural-event-${floor}-${createId()}`,
    completed: false,
  }));
};

const insertProceduralEventSpaces = (rooms: Room[], floor: number): Room[] => {
  if (rooms.length < 4) return rooms;
  const eventSpace = createProceduralEventSpace(floor);
  if (!eventSpace) return rooms;

  const bossRoom = rooms[rooms.length - 1];
  const routeRooms = rooms.slice(0, -1);
  const insertionIndex = Math.max(1, Math.min(routeRooms.length, 2 + Math.floor(Math.random() * Math.max(1, routeRooms.length - 1))));

  return [
    ...routeRooms.slice(0, insertionIndex),
    eventSpace,
    ...routeRooms.slice(insertionIndex),
    bossRoom,
  ];
};

const eliteRouteChoices: Record<number, Omit<RoomChoice, 'id'>> = {
  1: {
    description: 'Challenge the armored block enforcer',
    encounterType: EncounterType.ELITE,
    flavorText: 'A stronger guard blocks a dangerous shortcut.',
    narrativeContext: ['elite', 'combat', 'guards', 'danger', 'relic_reward'],
    routeIntent: 'danger',
    routeHint: 'Optional elite fight: harder combat for better rewards.',
  },
  2: {
    description: 'Break through the security response captain',
    encounterType: EncounterType.ELITE,
    flavorText: 'The administrative wing sends its best-trained response team.',
    narrativeContext: ['elite', 'combat', 'security', 'danger', 'relic_reward'],
    routeIntent: 'danger',
    routeHint: 'Optional elite fight: harder combat for better rewards.',
  },
  3: {
    description: 'Ambush the yard suppression squad',
    encounterType: EncounterType.ELITE,
    flavorText: 'Heavy shields and dogs guard the fastest route across the yard.',
    narrativeContext: ['elite', 'combat', 'yard', 'animals', 'danger', 'relic_reward'],
    routeIntent: 'danger',
    routeHint: 'Optional elite fight: harder combat for better rewards.',
  },
  4: {
    description: 'Face the pursuit kill-team head-on',
    encounterType: EncounterType.ELITE,
    flavorText: 'The last response unit is hunting for anyone close to freedom.',
    narrativeContext: ['elite', 'combat', 'police', 'final', 'danger', 'relic_reward'],
    routeIntent: 'danger',
    routeHint: 'Optional elite fight: harder combat for better rewards.',
  },
};

const insertEliteChoice = (rooms: Room[], floor: number): Room[] => {
  const eliteChoice = eliteRouteChoices[floor];
  if (!eliteChoice || rooms.length < 4) return rooms;
  const targetIndex = Math.max(1, Math.min(rooms.length - 2, 1 + Math.floor(Math.random() * Math.max(1, rooms.length - 2))));

  return rooms.map((room, index) => {
    if (index !== targetIndex || room.choices.some(choice => choice.encounterType === EncounterType.ELITE)) {
      return room;
    }
    return {
      ...room,
      choices: [
        ...room.choices,
        {
          ...eliteChoice,
          id: `elite-${floor}-${createId()}`,
        },
      ],
    };
  });
};

const compactRoomsForRouteLength = (rooms: Room[], floor: number): Room[] => {
  const routeLength = rollRouteLength(floor);
  if (rooms.length <= routeLength) return rooms;
  const [firstRoom, ...remainingRooms] = rooms;
  return [firstRoom, ...shuffleArray(remainingRooms).slice(0, routeLength - 1)];
};

const addStrategicRouteChoices = (rooms: Room[], floor: number): Room[] => {
  if (rooms.length === 0) return rooms;

  return rooms.map((room, index) => {
    const isFinalRoom = index === rooms.length - 1;
    const choices = [...room.choices];

    if (isFinalRoom) {
      const bossName = floorExitNames[floor] || 'Floor Commander';
      return {
        ...room,
        description: `${room.description} The route has narrowed: clearing this room means breaking through ${bossName}.`,
        choices: [
          {
            id: `${room.id}-boss-forward`,
            description: `Force the floor exit and confront ${bossName}`,
            encounterType: EncounterType.BOSS,
            flavorText: 'A direct breach ends the floor quickly, but there is no backing out once the alarm answers.',
            narrativeContext: ['boss', 'final', 'combat', 'forward', 'exit'],
            routeIntent: 'danger',
            routeHint: 'Fastest route to the boss. No setup advantage, but you keep maximum momentum.',
          },
          {
            id: `${room.id}-boss-setup`,
            description: `Set a trap before facing ${bossName}`,
            encounterType: EncounterType.BOSS,
            flavorText: 'You use the room itself as leverage, turning preparation into a cleaner confrontation.',
            narrativeContext: ['boss', 'final', 'setup', 'planning', 'trap'],
            routeIntent: 'setup',
            routeHint: 'You enter the boss fight with a trap prepared, softening the boss before combat begins.',
          },
          {
            id: `${room.id}-boss-side`,
            description: `Take the side route into ${bossName}'s blind spot`,
            encounterType: EncounterType.BOSS,
            flavorText: 'The longer path changes the angle of the fight and makes this run feel like your route mattered.',
            narrativeContext: ['boss', 'final', 'side', 'stealth', 'flanking'],
            routeIntent: 'side',
            routeHint: 'You flank the boss, making them Vulnerable at the start of the fight.',
          },
        ],
      };
    }

    if (index === 1 && !choices.some(choice => choice.encounterType === EncounterType.REST)) {
      choices.push({
        id: `${room.id}-safe-cell-rest`,
        description: 'Barricade a quiet side room and catch your breath',
        encounterType: EncounterType.REST,
        flavorText: 'A safe pause lets you heal or improve the deck, but it costs momentum.',
        narrativeContext: ['rest', 'recovery', 'side', 'preparation'],
      });
    }

    if (index === 2 && !choices.some(choice => choice.encounterType === EncounterType.SHOP)) {
      choices.push({
        id: `${room.id}-contraband-shop`,
        description: 'Follow whispers to a contraband exchange',
        encounterType: EncounterType.SHOP,
        flavorText: 'A black-market contact can turn gold into cards and relics before the floor locks down.',
        narrativeContext: ['shop', 'contraband', 'side', 'resources'],
      });
    }

    return { ...room, choices };
  });
};

// Floor 1 Rooms - Prison Cell Block
const floor1StartingRooms: Room[] = [
  {
    id: createId(),
    name: 'Prison Riot Outbreak',
    description: 'The prison erupts into chaos as a riot breaks out in the mess hall. Alarms blare and guards rush to contain the situation. Your cell block\'s electronic doors malfunction, sliding open during the power fluctuation. This unexpected opportunity might be your only chance at freedom.',
    choices: [
      {
        id: createId(),
        description: 'Use the riot as cover to slip away',
        encounterType: EncounterType.EVENT,
        flavorText: 'The guards are distracted by the main riot - perfect timing to make your escape unnoticed.',
        narrativeContext: ['stealth', 'riot', 'opportunity', 'timing']
      },
      {
        id: createId(),
        description: 'Join the rioting prisoners',
        encounterType: EncounterType.EVENT,
        flavorText: 'Safety in numbers - joining the riot might provide protection and allies for your escape.',
        narrativeContext: ['riot', 'allies', 'prisoners', 'chaos']
      },
      {
        id: createId(),
        description: 'Take down a guard and steal their uniform',
        encounterType: EncounterType.BATTLE,
        flavorText: 'A guard uniform would let you move through the prison freely, but you\'ll need to overpower someone first.',
        narrativeContext: ['disguise', 'guards', 'combat', 'deception']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Medical Wing Emergency',
    description: 'You\'re in the prison infirmary recovering from an injury when the power goes out. The medical staff evacuate, forgetting to secure your restraints in the confusion. Emergency lights cast an eerie red glow across the abandoned medical wing.',
    choices: [
      {
        id: createId(),
        description: 'Gather medical supplies before leaving',
        encounterType: EncounterType.TREASURE,
        flavorText: 'Bandages, painkillers, and other supplies could prove invaluable during your escape.',
        narrativeContext: ['medical', 'preparation', 'supplies', 'resourceful']
      },
      {
        id: createId(),
        description: 'Check on other patients for potential allies',
        encounterType: EncounterType.EVENT,
        flavorText: 'Some of the other patients might be willing to join your escape attempt.',
        narrativeContext: ['allies', 'medical', 'cooperation', 'recruitment']
      },
      {
        id: createId(),
        description: 'Sneak through the medical staff exit',
        encounterType: EncounterType.EVENT,
        flavorText: 'The staff exit leads to less heavily guarded areas of the prison.',
        narrativeContext: ['stealth', 'medical', 'planning', 'shortcuts']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Prison Transfer Gone Wrong',
    description: 'The prison transport vehicle you\'re in crashes during an attempted ambush. With the guards distracted by the attackers outside, your restraints have come loose in the chaos. Through the cracked window, you can see you\'re just outside the prison perimeter.',
    choices: [
      {
        id: createId(),
        description: 'Slip away during the firefight',
        encounterType: EncounterType.EVENT,
        flavorText: 'With bullets flying, no one will notice one prisoner making their escape.',
        narrativeContext: ['stealth', 'opportunity', 'chaos', 'escape']
      },
      {
        id: createId(),
        description: 'Free the other prisoners to cause a distraction',
        encounterType: EncounterType.EVENT,
        flavorText: 'More escapees means the guards will be too overwhelmed to focus on you.',
        narrativeContext: ['chaos', 'distraction', 'prisoners', 'strategy']
      },
      {
        id: createId(),
        description: 'Grab a weapon from a fallen guard',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Armed, you\'d stand a better chance, but you\'ll have to fight for it.',
        narrativeContext: ['combat', 'weapons', 'direct', 'risk']
      }
    ],
    completed: false
  }
];

// Floor 1 Regular Rooms
const floor1Rooms: Room[] = [
  {
    id: createId(),
    name: 'Cell Block Corridor',
    description: 'The main corridor of the cell block is littered with debris from the riot. Alarm lights flash red, casting eerie shadows on the walls. Some cells are open, others remain locked.',
    choices: [
      {
        id: createId(),
        description: 'Search for keys on a fallen guard',
        encounterType: EncounterType.TREASURE,
        flavorText: 'A guard lies unconscious nearby. Their keyring might open doors throughout the prison.',
        narrativeContext: ['guards', 'opportunity', 'keys', 'access']
      },
      {
        id: createId(),
        description: 'Help a trapped prisoner',
        encounterType: EncounterType.EVENT,
        flavorText: 'A prisoner in a locked cell is begging for help. They promise to return the favor.',
        narrativeContext: ['prisoners', 'allies', 'compassion', 'risk']
      },
      {
        id: createId(),
        description: 'Confront the block guards',
        encounterType: EncounterType.BATTLE,
        flavorText: 'A group of guards is trying to restore order. Taking them down would clear your path.',
        narrativeContext: ['guards', 'combat', 'direct', 'violence']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Prison Cafeteria',
    description: 'The cafeteria is where the riot began. Overturned tables provide cover, and food is splattered across the floor. A few prisoners are still fighting with guards in the corner.',
    choices: [
      {
        id: createId(),
        description: 'Gather food supplies',
        encounterType: EncounterType.TREASURE,
        flavorText: 'You might need sustenance for the long escape ahead.',
        narrativeContext: ['food', 'preparation', 'supplies', 'practical']
      },
      {
        id: createId(),
        description: 'Use the kitchen exit',
        encounterType: EncounterType.EVENT,
        flavorText: 'The staff entrance through the kitchen might lead to less guarded areas.',
        narrativeContext: ['kitchen', 'stealth', 'alternative', 'clever']
      },
      {
        id: createId(),
        description: 'Join the ongoing fight',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Adding your strength to the riot might create more chaos to cover your escape.',
        narrativeContext: ['riot', 'combat', 'chaos', 'opportunistic']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Guard Checkpoint',
    description: 'A security checkpoint separates the cell blocks from the rest of the facility. The electronic door is malfunctioning, opening and closing at random intervals. Two guards are trying to fix the control panel.',
    choices: [
      {
        id: createId(),
        description: 'Time your passage between door cycles',
        encounterType: EncounterType.EVENT,
        flavorText: 'With careful timing, you might slip through without confrontation.',
        narrativeContext: ['timing', 'patience', 'observation', 'stealth']
      },
      {
        id: createId(),
        description: 'Sabotage the control panel further',
        encounterType: EncounterType.EVENT,
        flavorText: 'Making the malfunction worse might create an opportunity to slip past.',
        narrativeContext: ['sabotage', 'technical', 'chaos', 'indirect']
      },
      {
        id: createId(),
        description: 'Overpower the guards',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Taking control of the checkpoint would give you access to the entire facility.',
        narrativeContext: ['guards', 'combat', 'control', 'direct']
      }
    ],
    completed: false
  }
];

// Floor 2 Rooms - Administrative Wing
const floor2StartingRooms: Room[] = [
  {
    id: createId(),
    name: 'Security Control Room',
    description: 'You\'ve managed to infiltrate the prison\'s security control room. Dozens of monitors display different areas of the facility, and the main control panel gives access to doors, cameras, and alarms throughout the prison. A security guard lies unconscious at your feet.',
    choices: [
      {
        id: createId(),
        description: 'Disable the security systems',
        encounterType: EncounterType.EVENT,
        flavorText: 'Shutting down cameras and alarms would make your continued escape much easier.',
        narrativeContext: ['technical', 'security', 'planning', 'advantage']
      },
      {
        id: createId(),
        description: 'Use the cameras to scout ahead',
        encounterType: EncounterType.EVENT,
        flavorText: 'Knowledge is power - seeing guard positions could help you avoid them.',
        narrativeContext: ['information', 'planning', 'surveillance', 'caution']
      },
      {
        id: createId(),
        description: 'Trigger alarms in a distant part of the prison',
        encounterType: EncounterType.EVENT,
        flavorText: 'Creating a diversion would draw guards away from your escape route.',
        narrativeContext: ['diversion', 'strategy', 'chaos', 'manipulation']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Warden\'s Office',
    description: 'You\'ve broken into the warden\'s private office. Luxurious furnishings contrast sharply with the spartan conditions in the rest of the prison. The warden\'s computer is still logged in, and several important-looking files are spread across the desk.',
    choices: [
      {
        id: createId(),
        description: 'Search for blackmail material',
        encounterType: EncounterType.TREASURE,
        flavorText: 'The warden surely has secrets that could be leveraged to aid your escape.',
        narrativeContext: ['information', 'leverage', 'corruption', 'opportunity']
      },
      {
        id: createId(),
        description: 'Look for prison blueprints',
        encounterType: EncounterType.EVENT,
        flavorText: 'Detailed layouts of the facility would be invaluable for planning your route.',
        narrativeContext: ['planning', 'information', 'navigation', 'preparation']
      },
      {
        id: createId(),
        description: 'Steal the warden\'s security credentials',
        encounterType: EncounterType.EVENT,
        flavorText: 'With the warden\'s ID and passwords, many doors would open for you - literally.',
        narrativeContext: ['security', 'access', 'impersonation', 'opportunity']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Administrative Records Room',
    description: 'You\'ve found your way to the records room, where the prison keeps files on every inmate, guard, and facility procedure. The room is a maze of filing cabinets and shelves, with a few computer terminals for accessing digital records.',
    choices: [
      {
        id: createId(),
        description: 'Look up your own file',
        encounterType: EncounterType.EVENT,
        flavorText: 'Your file might contain information about why you were imprisoned and who put you here.',
        narrativeContext: ['personal', 'information', 'identity', 'revelation']
      },
      {
        id: createId(),
        description: 'Search for guard rotation schedules',
        encounterType: EncounterType.EVENT,
        flavorText: 'Knowing when and where guards patrol would help you avoid them.',
        narrativeContext: ['planning', 'guards', 'schedules', 'stealth']
      },
      {
        id: createId(),
        description: 'Find files on other prisoners who might help',
        encounterType: EncounterType.EVENT,
        flavorText: 'Some inmates have special skills or knowledge that could aid your escape.',
        narrativeContext: ['allies', 'recruitment', 'information', 'strategy']
      }
    ],
    completed: false
  }
];

// Floor 2 Regular Rooms
const floor2Rooms: Room[] = [
  {
    id: createId(),
    name: 'Staff Break Room',
    description: 'The prison staff\'s break room is deserted, with half-finished coffee cups and personal belongings left behind in the rush to respond to the riot. A TV in the corner shows news coverage of the prison situation.',
    choices: [
      {
        id: createId(),
        description: 'Check staff lockers',
        encounterType: EncounterType.TREASURE,
        flavorText: 'The staff lockers might contain useful items or disguises.',
        narrativeContext: ['search', 'disguise', 'opportunity', 'preparation']
      },
      {
        id: createId(),
        description: 'Watch the news coverage',
        encounterType: EncounterType.EVENT,
        flavorText: 'Understanding how the outside world is responding might help plan your escape.',
        narrativeContext: ['information', 'planning', 'awareness', 'caution']
      },
      {
        id: createId(),
        description: 'Ambush returning staff',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Setting up an ambush for staff returning to the break room could be advantageous.',
        narrativeContext: ['ambush', 'guards', 'combat', 'preparation']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Administrative Hallway',
    description: 'The hallway connecting various administrative offices is eerily quiet. Plaques on doors indicate the offices of various prison officials. A security camera in the corner swivels back and forth.',
    choices: [
      {
        id: createId(),
        description: 'Disable the security camera',
        encounterType: EncounterType.EVENT,
        flavorText: 'Taking out the camera would prevent security from tracking your movements.',
        narrativeContext: ['security', 'technical', 'caution', 'preparation']
      },
      {
        id: createId(),
        description: 'Check the deputy warden\'s office',
        encounterType: EncounterType.TREASURE,
        flavorText: 'The deputy might have valuable items or information in their office.',
        narrativeContext: ['search', 'information', 'opportunity', 'administrative']
      },
      {
        id: createId(),
        description: 'Confront the security team',
        encounterType: EncounterType.BATTLE,
        flavorText: 'A security team is patrolling the hallway. Dealing with them would secure this area.',
        narrativeContext: ['guards', 'security', 'combat', 'control']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Computer Server Room',
    description: 'The prison\'s central server room hums with the sound of cooling fans. Racks of computers control everything from security doors to inmate records. A technician is working at a terminal, unaware of your presence.',
    choices: [
      {
        id: createId(),
        description: 'Hack the security systems',
        encounterType: EncounterType.EVENT,
        flavorText: 'With access to the main servers, you could disable security throughout the prison.',
        narrativeContext: ['hacking', 'technical', 'security', 'control']
      },
      {
        id: createId(),
        description: 'Download prison blueprints',
        encounterType: EncounterType.TREASURE,
        flavorText: 'The servers likely contain detailed maps of the entire facility.',
        narrativeContext: ['information', 'planning', 'technical', 'preparation']
      },
      {
        id: createId(),
        description: 'Subdue the technician',
        encounterType: EncounterType.BATTLE,
        flavorText: 'The technician has high-level access that could be extremely valuable.',
        narrativeContext: ['combat', 'technical', 'access', 'opportunity']
      }
    ],
    completed: false
  }
];

// Floor 3 Rooms - Prison Exterior
const floor3StartingRooms: Room[] = [
  {
    id: createId(),
    name: 'Prison Yard During Lockdown',
    description: 'You\'ve reached the main prison yard, but it\'s in full lockdown. Searchlights sweep across the open space, and armed guards patrol the perimeter. The yard is eerily empty, with riot equipment abandoned by guards who rushed to contain the situation elsewhere.',
    choices: [
      {
        id: createId(),
        description: 'Use the shadows between searchlight sweeps',
        encounterType: EncounterType.EVENT,
        flavorText: 'Timing your movements between searchlight passes could get you across unseen.',
        narrativeContext: ['stealth', 'timing', 'patience', 'observation']
      },
      {
        id: createId(),
        description: 'Create a distraction to clear a path',
        encounterType: EncounterType.EVENT,
        flavorText: 'Setting off the abandoned riot equipment might draw guards away from your route.',
        narrativeContext: ['distraction', 'chaos', 'opportunity', 'creativity']
      },
      {
        id: createId(),
        description: 'Confront the yard guards directly',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Sometimes the direct approach is best - overwhelm the guards before they can raise the alarm.',
        narrativeContext: ['combat', 'direct', 'aggression', 'speed']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Delivery Bay Ambush',
    description: 'You\'ve made it to the prison\'s delivery bay just as a supply truck is being unloaded. Guards and workers are distracted by an argument over missing inventory. The loading dock door is open, revealing the outside world tantalizingly close.',
    choices: [
      {
        id: createId(),
        description: 'Hide in a shipping container',
        encounterType: EncounterType.EVENT,
        flavorText: 'If you can sneak into one of the empty containers, you might be carried out of the prison.',
        narrativeContext: ['stealth', 'hiding', 'patience', 'smuggling']
      },
      {
        id: createId(),
        description: 'Steal a delivery worker\'s uniform',
        encounterType: EncounterType.EVENT,
        flavorText: 'Dressed as a worker, you could walk right out with the delivery team.',
        narrativeContext: ['disguise', 'deception', 'impersonation', 'blending']
      },
      {
        id: createId(),
        description: 'Hijack the delivery truck',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Taking the truck by force would be risky but could provide a fast escape vehicle.',
        narrativeContext: ['vehicles', 'direct', 'speed', 'desperation']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Guard Tower Blind Spot',
    description: 'You\'ve discovered a section of the prison perimeter where two guard tower spotlights don\'t quite overlap. A maintenance ladder leads up to an old section of wall that looks climbable. The distant sound of alarms suggests the prison is still in chaos.',
    choices: [
      {
        id: createId(),
        description: 'Time your climb between spotlight sweeps',
        encounterType: EncounterType.EVENT,
        flavorText: 'With careful timing, you could scale the wall without being spotted.',
        narrativeContext: ['climbing', 'timing', 'stealth', 'precision']
      },
      {
        id: createId(),
        description: 'Sabotage one of the spotlights',
        encounterType: EncounterType.EVENT,
        flavorText: 'Disabling a spotlight would create an even larger blind spot for your escape.',
        narrativeContext: ['sabotage', 'technical', 'darkness', 'preparation']
      },
      {
        id: createId(),
        description: 'Signal to someone on the outside',
        encounterType: EncounterType.EVENT,
        flavorText: 'If you could attract the attention of someone beyond the walls, they might help your escape.',
        narrativeContext: ['allies', 'outside help', 'communication', 'coordination']
      }
    ],
    completed: false
  }
];

// Floor 3 Regular Rooms
const floor3Rooms: Room[] = [
  {
    id: createId(),
    name: 'Guard Barracks',
    description: 'The exterior guard barracks are mostly empty, with most personnel responding to the riot. Bunks line the walls, and lockers contain personal belongings and equipment.',
    choices: [
      {
        id: createId(),
        description: 'Search for weapons',
        encounterType: EncounterType.TREASURE,
        flavorText: 'The guards might keep personal weapons in their lockers.',
        narrativeContext: ['weapons', 'search', 'preparation', 'combat']
      },
      {
        id: createId(),
        description: 'Find guard schedules',
        encounterType: EncounterType.EVENT,
        flavorText: 'Duty rosters would show when and where guards are stationed.',
        narrativeContext: ['information', 'planning', 'guards', 'schedules']
      },
      {
        id: createId(),
        description: 'Prepare an ambush',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Guards will eventually return to the barracks. You could be waiting for them.',
        narrativeContext: ['ambush', 'combat', 'guards', 'preparation']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Exterior Maintenance Shed',
    description: 'A large shed houses maintenance equipment for the prison grounds. Tools line the walls, and a small office contains maintenance logs and schedules.',
    choices: [
      {
        id: createId(),
        description: 'Gather tools',
        encounterType: EncounterType.TREASURE,
        flavorText: 'Maintenance tools could be useful for breaking through barriers or as weapons.',
        narrativeContext: ['tools', 'preparation', 'practical', 'resourceful']
      },
      {
        id: createId(),
        description: 'Check maintenance tunnels',
        encounterType: EncounterType.EVENT,
        flavorText: 'Maintenance access tunnels might provide a hidden route out of the prison.',
        narrativeContext: ['tunnels', 'exploration', 'alternative', 'stealth']
      },
      {
        id: createId(),
        description: 'Confront maintenance staff',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Some maintenance workers are still here. They might have access to restricted areas.',
        narrativeContext: ['combat', 'staff', 'access', 'information']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Perimeter Fence',
    description: 'The prison\'s outer fence is topped with razor wire and monitored by cameras. A section appears damaged, possibly from the earlier chaos or a previous escape attempt.',
    choices: [
      {
        id: createId(),
        description: 'Cut through the damaged section',
        encounterType: EncounterType.EVENT,
        flavorText: 'The damaged area could be widened enough to slip through with the right tools.',
        narrativeContext: ['escape', 'direct', 'tools', 'opportunity']
      },
      {
        id: createId(),
        description: 'Look for blind spots',
        encounterType: EncounterType.EVENT,
        flavorText: 'There might be areas not covered by cameras or guard towers.',
        narrativeContext: ['observation', 'stealth', 'planning', 'patience']
      },
      {
        id: createId(),
        description: 'Eliminate the patrol guard',
        encounterType: EncounterType.BATTLE,
        flavorText: 'A single guard patrols this section. Taking them out would secure your escape route.',
        narrativeContext: ['combat', 'guards', 'direct', 'elimination']
      }
    ],
    completed: false
  }
];

// Floor 4 Rooms - Final Escape
const floor4StartingRooms: Room[] = [
  {
    id: createId(),
    name: 'Perimeter Breach',
    description: 'You\'ve made it through the main prison walls, but you\'re not free yet. The outer perimeter is a maze of fences, checkpoints, and patrol routes. Sirens wail as the prison goes into full lockdown - they know someone has escaped the inner compound.',
    choices: [
      {
        id: createId(),
        description: 'Cut through the perimeter fence',
        encounterType: EncounterType.EVENT,
        flavorText: 'With the right tools, you could create your own exit point away from the checkpoints.',
        narrativeContext: ['tools', 'direct', 'physical', 'determination']
      },
      {
        id: createId(),
        description: 'Bluff your way through a checkpoint',
        encounterType: EncounterType.EVENT,
        flavorText: 'With confidence and the right story, you might convince the guards to let you pass.',
        narrativeContext: ['deception', 'social', 'confidence', 'disguise']
      },
      {
        id: createId(),
        description: 'Wait for the shift change',
        encounterType: EncounterType.EVENT,
        flavorText: 'During the confusion of a guard shift change, security might be momentarily lax.',
        narrativeContext: ['timing', 'patience', 'observation', 'opportunity']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Helicopter Pad Opportunity',
    description: 'A medical evacuation helicopter has landed on the prison\'s helipad, responding to injuries from the riot. The pilot is completing paperwork while medical staff prepare to transport patients. The helicopter\'s blades are still spinning, ready for a quick departure.',
    choices: [
      {
        id: createId(),
        description: 'Hijack the helicopter',
        encounterType: EncounterType.BATTLE,
        flavorText: 'If you can overpower the pilot, you could fly right out of here - assuming you can fly a helicopter.',
        narrativeContext: ['vehicles', 'air', 'direct', 'desperation']
      },
      {
        id: createId(),
        description: 'Pose as an injured prisoner needing evacuation',
        encounterType: EncounterType.EVENT,
        flavorText: 'With a convincing injury, you might be flown out of the prison legitimately.',
        narrativeContext: ['deception', 'medical', 'acting', 'opportunity']
      },
      {
        id: createId(),
        description: 'Use the helicopter as a distraction',
        encounterType: EncounterType.EVENT,
        flavorText: 'Causing a problem with the helicopter would draw attention away from other escape routes.',
        narrativeContext: ['distraction', 'chaos', 'strategy', 'misdirection']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Prison Transport Depot',
    description: 'You\'ve reached the vehicle depot where prison transport buses and guard vehicles are kept. A transport bus is being prepared for an emergency prisoner relocation due to the riot. Drivers are checking engines while guards organize prisoner manifests.',
    choices: [
      {
        id: createId(),
        description: 'Stow away under a transport bus',
        encounterType: EncounterType.EVENT,
        flavorText: 'If you can hide underneath or inside the bus, you\'ll be driven right out of the prison.',
        narrativeContext: ['hiding', 'vehicles', 'stealth', 'patience']
      },
      {
        id: createId(),
        description: 'Steal a guard vehicle',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Taking a smaller, faster vehicle might be your best chance for a clean getaway.',
        narrativeContext: ['vehicles', 'speed', 'direct', 'theft']
      },
      {
        id: createId(),
        description: 'Impersonate a transfer guard',
        encounterType: EncounterType.EVENT,
        flavorText: 'With the right uniform and attitude, you could pretend to be part of the transfer team.',
        narrativeContext: ['disguise', 'deception', 'impersonation', 'confidence']
      }
    ],
    completed: false
  }
];

// Floor 4 Regular Rooms
const floor4Rooms: Room[] = [
  {
    id: createId(),
    name: 'Outer Checkpoint',
    description: 'The final checkpoint before leaving prison grounds is heavily guarded despite the chaos inside. Guards check all vehicles and personnel leaving the facility.',
    choices: [
      {
        id: createId(),
        description: 'Hide in a supply truck',
        encounterType: EncounterType.EVENT,
        flavorText: 'A supply truck is being loaded nearby. You might be able to hide inside.',
        narrativeContext: ['hiding', 'vehicles', 'stealth', 'patience']
      },
      {
        id: createId(),
        description: 'Create a diversion',
        encounterType: EncounterType.EVENT,
        flavorText: 'Setting off an alarm elsewhere might draw guards away from the checkpoint.',
        narrativeContext: ['diversion', 'strategy', 'chaos', 'indirect']
      },
      {
        id: createId(),
        description: 'Fight your way through',
        encounterType: EncounterType.BATTLE,
        flavorText: 'Sometimes the direct approach is the only option left.',
        narrativeContext: ['combat', 'direct', 'desperation', 'final']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Emergency Response Area',
    description: 'Police and emergency vehicles have gathered outside the prison in response to the riot. The area is chaotic, with responders rushing to prepare for deployment inside.',
    choices: [
      {
        id: createId(),
        description: 'Steal an emergency vehicle',
        encounterType: EncounterType.EVENT,
        flavorText: 'In the chaos, you might be able to take a police car or ambulance.',
        narrativeContext: ['vehicles', 'theft', 'escape', 'opportunity']
      },
      {
        id: createId(),
        description: 'Disguise as emergency personnel',
        encounterType: EncounterType.TREASURE,
        flavorText: 'Emergency responder uniforms would let you move freely outside the prison.',
        narrativeContext: ['disguise', 'deception', 'impersonation', 'clever']
      },
      {
        id: createId(),
        description: 'Confront the police captain',
        encounterType: EncounterType.BATTLE,
        flavorText: 'The captain has the keys to all vehicles and access to police resources.',
        narrativeContext: ['combat', 'police', 'direct', 'high-risk']
      }
    ],
    completed: false
  },
  {
    id: createId(),
    name: 'Forest Edge',
    description: 'Beyond the prison perimeter lies a dense forest. Freedom is just a short sprint away, but the area between the prison and the treeline is exposed and monitored.',
    choices: [
      {
        id: createId(),
        description: 'Make a run for the trees',
        encounterType: EncounterType.EVENT,
        flavorText: 'A direct sprint might be risky, but the forest offers safety and cover.',
        narrativeContext: ['escape', 'direct', 'speed', 'final']
      },
      {
        id: createId(),
        description: 'Wait for nightfall',
        encounterType: EncounterType.EVENT,
        flavorText: 'Darkness would provide better cover for crossing the exposed ground.',
        narrativeContext: ['patience', 'stealth', 'timing', 'caution']
      },
      {
        id: createId(),
        description: 'Confront the perimeter guards',
        encounterType: EncounterType.BATTLE,
        flavorText: 'The final obstacle between you and freedom is this last group of guards.',
        narrativeContext: ['combat', 'guards', 'final', 'freedom']
      }
    ],
    completed: false
  }
];

const extraFloorRooms: Record<number, Room[]> = {
  1: [
    {
      id: createId(),
      name: 'Laundry Intake Tunnel',
      description: 'Industrial washers pound beneath the cell block. Steam turns the tunnel into a shifting fog, and carts of uniforms move between locked doors without much attention.',
      choices: [
        {
          id: createId(),
          description: 'Ride inside a laundry cart',
          encounterType: EncounterType.EVENT,
          flavorText: 'The cart route is cramped and humiliating, but it moves through doors prisoners never touch.',
          narrativeContext: ['stealth', 'hiding', 'maintenance', 'side', 'patience'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Overload the washers to flood the hall',
          encounterType: EncounterType.EVENT,
          flavorText: 'A burst pipe would move guards fast, but wet floors can turn escape routes into traps.',
          narrativeContext: ['sabotage', 'diversion', 'maintenance', 'setup', 'chaos'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Fight through the laundry crew guards',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The guards posted here are used to moving prisoners by force. They will not ask questions.',
          narrativeContext: ['combat', 'guards', 'maintenance', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Chapel During Count',
      description: 'The prison chapel is full of whispers instead of prayers. A count is underway, and every missing body matters more than every confession.',
      choices: [
        {
          id: createId(),
          description: 'Trade favors with the chapel orderly',
          encounterType: EncounterType.EVENT,
          flavorText: 'The orderly knows who can be moved, who can be hidden, and who owes debts.',
          narrativeContext: ['allies', 'information', 'prisoners', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Hide in the choir loft until count passes',
          encounterType: EncounterType.REST,
          flavorText: 'It is not safe, but it is quiet enough to breathe and tighten your plan.',
          narrativeContext: ['rest', 'hiding', 'patience', 'recovery'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Turn the count into a false missing-person alarm',
          encounterType: EncounterType.EVENT,
          flavorText: 'If the guards chase the wrong absence, your real route gets cleaner.',
          narrativeContext: ['deception', 'diversion', 'setup', 'guards'],
          routeIntent: 'setup',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Solitary Access Row',
      description: 'The isolation cells sit behind old steel doors. The air is colder here, and even the riot sounds distant, like the prison itself is holding its breath.',
      choices: [
        {
          id: createId(),
          description: 'Release someone who knows the old tunnels',
          encounterType: EncounterType.EVENT,
          flavorText: 'A voice behind the door offers directions before you even ask.',
          narrativeContext: ['allies', 'secret', 'tunnels', 'information'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Search the confiscated-property cage',
          encounterType: EncounterType.TREASURE,
          flavorText: 'The cage contains everything too useful for prisoners to keep.',
          narrativeContext: ['treasure', 'tools', 'contraband', 'preparation'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Break the isolation lock under pressure',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The lock screams when it gives, and the response team hears it.',
          narrativeContext: ['combat', 'access', 'danger', 'direct'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
  ],
  2: [
    {
      id: createId(),
      name: 'Evidence Processing',
      description: 'Tagged contraband, case files, and sealed bags line the room. This is where the prison turns people into paperwork and evidence into leverage.',
      choices: [
        {
          id: createId(),
          description: 'Swap labels on evidence bags',
          encounterType: EncounterType.EVENT,
          flavorText: 'If the evidence points somewhere else, so will the response.',
          narrativeContext: ['deception', 'sabotage', 'records', 'setup'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Open the confiscated weapons drawer',
          encounterType: EncounterType.TREASURE,
          flavorText: 'Some evidence is more useful in your hand than in a drawer.',
          narrativeContext: ['weapons', 'contraband', 'treasure', 'combat'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Ambush the evidence officer',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The officer has keys and a radio. Both are problems if they stay conscious.',
          narrativeContext: ['combat', 'guards', 'security', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Visitation Booths',
      description: 'Rows of scratched glass booths divide prisoners from the outside world. Phones hang from their cords, and the monitoring equipment is still recording.',
      choices: [
        {
          id: createId(),
          description: 'Call an outside contact from a monitored line',
          encounterType: EncounterType.EVENT,
          flavorText: 'The line is watched, so every word has to mean two things.',
          narrativeContext: ['outside help', 'communication', 'deception', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Loop the visitation recording system',
          encounterType: EncounterType.EVENT,
          flavorText: 'If the monitors replay old footage, the next corridor becomes blind.',
          narrativeContext: ['technical', 'surveillance', 'setup', 'security'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Raid the visitor lockers',
          encounterType: EncounterType.TREASURE,
          flavorText: 'Visitors bring the outside in. Some of it can leave with you.',
          narrativeContext: ['treasure', 'contraband', 'resources', 'opportunity'],
          routeIntent: 'side',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Disciplinary Hearing Room',
      description: 'A small courtroom sits inside the administrative wing. The microphones still work, the recorder still spins, and the guard posted outside looks bored but armed.',
      choices: [
        {
          id: createId(),
          description: 'Broadcast false orders over the hearing system',
          encounterType: EncounterType.EVENT,
          flavorText: 'The right voice over the right speaker can move a whole wing.',
          narrativeContext: ['deception', 'technical', 'diversion', 'setup'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Study the disciplinary files',
          encounterType: EncounterType.EVENT,
          flavorText: 'The files reveal who can be pressured, helped, or avoided.',
          narrativeContext: ['information', 'planning', 'records', 'allies'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Force the bailiff through the side door',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The side door is the fastest path, but the bailiff is blocking it.',
          narrativeContext: ['combat', 'direct', 'access', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
  ],
  3: [
    {
      id: createId(),
      name: 'Kennel Run',
      description: 'The K9 kennels are awake and angry. Handlers shout over barking dogs while floodlights sweep the fenced exercise lanes.',
      choices: [
        {
          id: createId(),
          description: 'Scatter food to confuse the dogs',
          encounterType: EncounterType.EVENT,
          flavorText: 'Dogs follow scent and hunger before orders.',
          narrativeContext: ['food', 'distraction', 'animals', 'setup'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Slip through the handler gate',
          encounterType: EncounterType.EVENT,
          flavorText: 'The gate opens often enough for someone brave and low to the ground.',
          narrativeContext: ['stealth', 'timing', 'animals', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Fight the handler team',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The handlers are the real leash. Drop them and the route opens.',
          narrativeContext: ['combat', 'guards', 'animals', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Drainage Culvert',
      description: 'A concrete culvert carries rainwater under the yard wall. It smells like rust and rot, but the bars at the far end are older than the cameras.',
      choices: [
        {
          id: createId(),
          description: 'Crawl through the culvert',
          encounterType: EncounterType.EVENT,
          flavorText: 'It is filthy, slow, and almost certainly not on the patrol map.',
          narrativeContext: ['stealth', 'tunnels', 'alternative', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Break the grate with maintenance tools',
          encounterType: EncounterType.EVENT,
          flavorText: 'Noise now may buy freedom later.',
          narrativeContext: ['tools', 'maintenance', 'access', 'setup'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Pull guards into the drainage ditch',
          encounterType: EncounterType.BATTLE,
          flavorText: 'Down here, shields and formations matter less.',
          narrativeContext: ['combat', 'ambush', 'terrain', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Radio Dead Zone',
      description: 'Between the towers and the old concrete wall, guard radios crackle into static. Orders arrive late here, and confusion has weight.',
      choices: [
        {
          id: createId(),
          description: 'Exploit the dead zone to vanish',
          encounterType: EncounterType.EVENT,
          flavorText: 'If no one can confirm where you are, every guard wastes time.',
          narrativeContext: ['stealth', 'technical', 'communication', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Feed false radio traffic',
          encounterType: EncounterType.EVENT,
          flavorText: 'Static hides lies beautifully.',
          narrativeContext: ['technical', 'deception', 'diversion', 'setup'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Rush the confused patrol',
          encounterType: EncounterType.BATTLE,
          flavorText: 'They are disorganized for only a few seconds.',
          narrativeContext: ['combat', 'speed', 'guards', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
  ],
  4: [
    {
      id: createId(),
      name: 'Roadblock Assembly',
      description: 'Police are building a roadblock at the service road. Spikes, floodlights, and folding barricades arrive faster than the officers can organize them.',
      choices: [
        {
          id: createId(),
          description: 'Move the spike strips before they deploy',
          encounterType: EncounterType.EVENT,
          flavorText: 'A roadblock aimed the wrong way buys a future escape route.',
          narrativeContext: ['sabotage', 'vehicles', 'setup', 'police'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Blend into emergency traffic',
          encounterType: EncounterType.EVENT,
          flavorText: 'Everyone here is moving fast and looking elsewhere.',
          narrativeContext: ['deception', 'vehicles', 'side', 'confidence'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Fight through the roadblock crew',
          encounterType: EncounterType.BATTLE,
          flavorText: 'The barricade is not finished. Neither are you.',
          narrativeContext: ['combat', 'police', 'final', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Storm Drain Outflow',
      description: 'The prison drainage system spills into a ditch beyond the outer road. Cold water moves through reeds toward the forest.',
      choices: [
        {
          id: createId(),
          description: 'Follow the waterline into the dark',
          encounterType: EncounterType.EVENT,
          flavorText: 'The route is miserable but hidden from headlights.',
          narrativeContext: ['stealth', 'tunnels', 'escape', 'side'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Leave false tracks at the outflow',
          encounterType: EncounterType.EVENT,
          flavorText: 'Pursuit is also a story. You can write the wrong ending.',
          narrativeContext: ['deception', 'tracking', 'setup', 'final'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Scavenge the emergency cache',
          encounterType: EncounterType.TREASURE,
          flavorText: 'Someone planned for disasters here. You can use their plan.',
          narrativeContext: ['treasure', 'supplies', 'final', 'preparation'],
          routeIntent: 'setup',
        },
      ],
      completed: false,
    },
    {
      id: createId(),
      name: 'Media Perimeter',
      description: 'News vans crowd the far road. Cameras point at smoke rising from the prison, not at the prisoner moving through the gaps behind them.',
      choices: [
        {
          id: createId(),
          description: 'Disappear into the camera crews',
          encounterType: EncounterType.EVENT,
          flavorText: 'A stolen jacket and a confident walk can be as useful as a weapon.',
          narrativeContext: ['deception', 'crowd', 'side', 'escape'],
          routeIntent: 'side',
        },
        {
          id: createId(),
          description: 'Use the broadcast to misdirect police',
          encounterType: EncounterType.EVENT,
          flavorText: 'One public mistake can move every patrol car in the wrong direction.',
          narrativeContext: ['information', 'deception', 'setup', 'police'],
          routeIntent: 'setup',
        },
        {
          id: createId(),
          description: 'Seize a news van before police notice',
          encounterType: EncounterType.BATTLE,
          flavorText: 'It has wheels, keys, and panic around it. Good enough.',
          narrativeContext: ['combat', 'vehicles', 'speed', 'danger'],
          routeIntent: 'danger',
        },
      ],
      completed: false,
    },
  ],
};

// Export all floor rooms
export const allRooms = {
  1: [...floor1Rooms, ...extraFloorRooms[1]],
  2: [...floor2Rooms, ...extraFloorRooms[2]],
  3: [...floor3Rooms, ...extraFloorRooms[3]],
  4: [...floor4Rooms, ...extraFloorRooms[4]]
};

// Add narrative context tags to room choices
const addNarrativeContextToRooms = (rooms: Room[]): Room[] => {
  return rooms.map(room => {
    const updatedChoices = room.choices.map(choice => {
      const tags: string[] = [];
      const lowerDesc = choice.description.toLowerCase();
      
      // Add tags based on keywords in description
      if (lowerDesc.includes('guard') || lowerDesc.includes('security')) tags.push('guards');
      if (lowerDesc.includes('prisoner') || lowerDesc.includes('inmate')) tags.push('prisoners');
      if (lowerDesc.includes('medical') || lowerDesc.includes('doctor') || 
          lowerDesc.includes('infirmary') || lowerDesc.includes('health')) tags.push('medical');
      if (lowerDesc.includes('maintenance') || lowerDesc.includes('repair') ||
          lowerDesc.includes('technical') || lowerDesc.includes('engineer')) tags.push('maintenance');
      if (lowerDesc.includes('food') || lowerDesc.includes('cafeteria') ||
          lowerDesc.includes('kitchen') || lowerDesc.includes('mess hall')) tags.push('food');
      if (lowerDesc.includes('fight') || lowerDesc.includes('attack') ||
          lowerDesc.includes('confront') || lowerDesc.includes('challenge')) tags.push('combat');
      if (lowerDesc.includes('stealth') || lowerDesc.includes('sneak') ||
          lowerDesc.includes('quietly') || lowerDesc.includes('hide')) tags.push('stealth');
      if (lowerDesc.includes('ally') || lowerDesc.includes('friend') ||
          lowerDesc.includes('help') || lowerDesc.includes('assist')) tags.push('allies');
      
      const mergedTags = Array.from(new Set([...(choice.narrativeContext || []), ...tags]));

      return {
        ...choice,
        narrativeContext: mergedTags.length > 0 ? mergedTags : undefined,
        routeIntent: choice.routeIntent || inferRouteIntent({ ...choice, narrativeContext: mergedTags }),
        routeHint: choice.routeHint || getRouteHintForChoice({ ...choice, narrativeContext: mergedTags })
      };
    });
    
    return {
      ...room,
      choices: updatedChoices
    };
  });
};

// Function to get rooms for a specific floor with randomization
export const getRoomsForFloor = (floor: number, completedRooms: CompletedRoom[] = [], selectedChoice?: RoomChoice, activeGameStateFlags: string[] = []): Room[] => {
  // Create deep copies to avoid modifying the original arrays
  let roomPool: Room[] = [];
  
  // Get the last completed room and choice to maintain narrative continuity
  const lastCompletedRoom = completedRooms.length > 0 ? completedRooms[completedRooms.length - 1] : null;
  const lastChoice = selectedChoice || (lastCompletedRoom?.choices?.find((c: RoomChoice) => c.id === lastCompletedRoom?.roomId));
  
  switch (floor) {
    case 1: {
      // For floor 1, select a random starting scenario
      const randomStartingRoom = JSON.parse(JSON.stringify(
        floor1StartingRooms[Math.floor(Math.random() * floor1StartingRooms.length)]
      ));
      
      // Get the rest of the floor 1 rooms
      const otherRooms = JSON.parse(JSON.stringify([...floor1Rooms, ...extraFloorRooms[1]]));
      
      // Combine the selected starting room with other rooms
      roomPool = [randomStartingRoom, ...otherRooms];
      break;
    }
      
    case 2: {
      // For floor 2, we want to create a narrative connection from floor 1
      roomPool = JSON.parse(JSON.stringify([...floor2Rooms, ...extraFloorRooms[2]]));
      
      // If we have a last completed room, use it to inform the starting point
      if (lastCompletedRoom && lastChoice) {
        // Select a starting room that makes sense based on the player's path from floor 1
        let selectedStartingRoom: Room | undefined;
        
        // Choose appropriate starting room based on narrative context
        if (lastChoice.narrativeContext) {
          if (lastChoice.narrativeContext.includes('riot')) {
            // If they used the riot, they might enter through a security breach
            selectedStartingRoom = floor2StartingRooms.find(room => room.name.includes('Security Control'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `After navigating through the chaos of the prison riot, you've managed to slip into the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('medical')) {
            // If they came from the medical wing, they might find administrative records
            selectedStartingRoom = floor2StartingRooms.find(room => room.name.includes('Administrative Records'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Following the staff exit from the medical wing, you've found your way to the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('disguise') || lastChoice.narrativeContext.includes('deception')) {
            // If they used disguise, they might access the warden's office
            selectedStartingRoom = floor2StartingRooms.find(room => room.name.includes('Warden'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Your disguise has granted you access to restricted areas, including the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          }
        }
        
        // If no specific starting room was selected based on narrative, choose a random one
        if (!selectedStartingRoom) {
          selectedStartingRoom = JSON.parse(JSON.stringify(
            floor2StartingRooms[Math.floor(Math.random() * floor2StartingRooms.length)]
          ));
          
          // Add a generic transition explanation
          if (selectedStartingRoom) {
            selectedStartingRoom.description = `After escaping from ${lastCompletedRoom.name || "the cell block"}, you've made your way to the administrative section of the prison. ${selectedStartingRoom.description}`;
          }
        } else {
          selectedStartingRoom = JSON.parse(JSON.stringify(selectedStartingRoom));
        }
        
        // Get the rest of the floor 2 rooms
        const otherRooms = JSON.parse(JSON.stringify([...floor2Rooms, ...extraFloorRooms[2]]));
        
        // Combine the selected starting room with other rooms
        if (selectedStartingRoom) {
          roomPool = [selectedStartingRoom, ...otherRooms];
        }
      }
      break;
    }
      
    case 3: {
      // For floor 3, continue the narrative from floor 2
      roomPool = JSON.parse(JSON.stringify([...floor3Rooms, ...extraFloorRooms[3]]));
      
      // If we have a last completed room, use it to inform the starting point
      if (lastCompletedRoom && lastChoice) {
        // Select a starting room that makes sense based on the player's path from floor 2
        let selectedStartingRoom: Room | undefined;
        
        // Choose appropriate starting room based on narrative context
        if (lastChoice.narrativeContext) {
          if (lastChoice.narrativeContext.includes('security') || lastChoice.narrativeContext.includes('technical')) {
            // If they dealt with security systems, they might find a blind spot
            selectedStartingRoom = floor3StartingRooms.find(room => room.name.includes('Guard Tower Blind Spot'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Your knowledge of the prison's security systems has helped you identify ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('information') || lastChoice.narrativeContext.includes('planning')) {
            // If they gathered information, they might know about deliveries
            selectedStartingRoom = floor3StartingRooms.find(room => room.name.includes('Delivery Bay'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `The information you gathered has led you to the ${selectedStartingRoom.name}, a potential way out. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('access') || lastChoice.narrativeContext.includes('warden')) {
            // If they accessed restricted areas, they might reach the yard
            selectedStartingRoom = floor3StartingRooms.find(room => room.name.includes('Prison Yard'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Using the access you've gained, you've reached the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          }
        }
        
        // If no specific starting room was selected based on narrative, choose a random one
        if (!selectedStartingRoom) {
          selectedStartingRoom = JSON.parse(JSON.stringify(
            floor3StartingRooms[Math.floor(Math.random() * floor3StartingRooms.length)]
          ));
          
          // Add a generic transition explanation
          if (selectedStartingRoom) {
            selectedStartingRoom.description = `Having navigated through the administrative section, you've reached the exterior areas of the prison. ${selectedStartingRoom.description}`;
          }
        } else {
          selectedStartingRoom = JSON.parse(JSON.stringify(selectedStartingRoom));
        }
        
        // Get the rest of the floor 3 rooms
        const otherRooms = JSON.parse(JSON.stringify([...floor3Rooms, ...extraFloorRooms[3]]));
        
        // Combine the selected starting room with other rooms
        if (selectedStartingRoom) {
          roomPool = [selectedStartingRoom, ...otherRooms];
        }
      }
      break;
    }
      
    case 4: {
      // For floor 4, the final escape
      roomPool = JSON.parse(JSON.stringify([...floor4Rooms, ...extraFloorRooms[4]]));
      
      // If we have a last completed room, use it to inform the starting point
      if (lastCompletedRoom && lastChoice) {
        // Select a starting room that makes sense based on the player's path from floor 3
        let selectedStartingRoom: Room | undefined;
        
        // Choose appropriate starting room based on narrative context
        if (lastChoice.narrativeContext) {
          if (lastChoice.narrativeContext.includes('climbing') || lastChoice.narrativeContext.includes('stealth')) {
            // If they climbed or used stealth, they might breach the perimeter
            selectedStartingRoom = floor4StartingRooms.find(room => room.name.includes('Perimeter Breach'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `After scaling the prison walls, you find yourself at a ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('vehicles') || lastChoice.narrativeContext.includes('transport')) {
            // If they dealt with vehicles, they might find the transport depot
            selectedStartingRoom = floor4StartingRooms.find(room => room.name.includes('Transport Depot'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Your experience with the prison's vehicles has led you to the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          } else if (lastChoice.narrativeContext.includes('medical') || lastChoice.narrativeContext.includes('emergency')) {
            // If they used medical context, they might find the helicopter
            selectedStartingRoom = floor4StartingRooms.find(room => room.name.includes('Helicopter'));
            
            // Add narrative context to explain the transition
            if (selectedStartingRoom) {
              selectedStartingRoom.description = `Your medical knowledge has brought you to the ${selectedStartingRoom.name}. ${selectedStartingRoom.description}`;
            }
          }
        }
        
        // If no specific starting room was selected based on narrative, choose a random one
        if (!selectedStartingRoom) {
          selectedStartingRoom = JSON.parse(JSON.stringify(
            floor4StartingRooms[Math.floor(Math.random() * floor4StartingRooms.length)]
          ));
          
          // Add a generic transition explanation
          if (selectedStartingRoom) {
            selectedStartingRoom.description = `After making it through ${lastCompletedRoom.name || "the prison exterior"}, you're now at the final stage of your escape. ${selectedStartingRoom.description}`;
          }
        } else {
          selectedStartingRoom = JSON.parse(JSON.stringify(selectedStartingRoom));
        }
        
        // Get the rest of the floor 4 rooms
        const otherRooms = JSON.parse(JSON.stringify([...floor4Rooms, ...extraFloorRooms[4]]));
        
        // Combine the selected starting room with other rooms
        if (selectedStartingRoom) {
          roomPool = [selectedStartingRoom, ...otherRooms];
        }
      }
      break;
    }
  }
  
  // Check for Architect's Passage availability
  if (floor >= 2 && floor <= 3 && activeGameStateFlags.includes('architect_passage_available')) {
    let passageAdded = false;
    for (let i = 0; i < roomPool.length; i++) {
      const room = roomPool[i];
      // Add to a room that offers at least one EVENT choice, is not the first room, and not a boss room.
      if (i > 0 && room.choices.some(c => c.encounterType === EncounterType.EVENT) && (!room.name || !room.name.toLowerCase().includes('boss'))) {
        if (!room.choices.find(c => c.id === 'choice_architect_passage')) {
          const architectChoice: RoomChoice = {
            id: 'choice_architect_passage',
            description: 'Follow the maintenance marks behind the false wall',
            encounterType: EncounterType.EVENT,
            flavorText: 'The blueprint lines do not match the walls in front of you.',
            narrativeContext: ['secret', 'blueprint', 'hidden_path', 'architect_clue']
          };
          room.choices.push(architectChoice);
          passageAdded = true;
          console.log(`Architect's passage choice added to room: ${room.name} (ID: ${room.id}) on floor ${floor}`);
          break; // Added to the first suitable room
        }
      }
    }
    if (!passageAdded) {
      console.log('Architect\'s passage available, but no suitable room found to add the choice on floor ' + floor);
    }
  }

  if (floor >= 3 && activeGameStateFlags.includes('freedom_amulet_path_available')) {
    const targetRoom = roomPool[Math.max(1, roomPool.length - 2)];
    if (targetRoom && !targetRoom.choices.some(choice => choice.id === 'choice_ancient_ritual')) {
      targetRoom.choices.push({
        id: 'choice_ancient_ritual',
        description: 'Follow the Freedom Amulet to the old ritual stones',
        encounterType: EncounterType.EVENT,
        flavorText: 'The amulet pulls toward something older than the prison, a place the walls were built to contain.',
        narrativeContext: ['mystical', 'foresight', 'ancient', 'ritual', 'destiny', 'oracle_clue'],
      });
    }
  }

  if (floor >= 2 && activeGameStateFlags.includes('hacker_signal_available')) {
    const targetRoom = roomPool[Math.max(1, Math.floor(roomPool.length / 2))];
    if (targetRoom && !targetRoom.choices.some(choice => choice.id === 'choice_encrypted_message')) {
      targetRoom.choices.push({
        id: 'choice_encrypted_message',
        description: 'Trace the encrypted radio signal through the security network',
        encounterType: EncounterType.EVENT,
        flavorText: 'The radio and security system are speaking the same coded language. Someone trapped inside the loop is answering.',
        narrativeContext: ['technical', 'hacking', 'radio', 'encrypted', 'hacker_clue', 'systems'],
        routeIntent: 'setup',
        routeHint: 'The signal may reveal who has been moving through the cameras.',
      });
    }
  }

  if (floor >= 3 && activeGameStateFlags.includes('project_rebirth_route_available')) {
    const targetRoom = roomPool[Math.max(1, roomPool.length - 2)];
    if (targetRoom && !targetRoom.choices.some(choice => choice.id === 'choice_project_rebirth')) {
      targetRoom.choices.push({
        id: 'choice_project_rebirth',
        description: 'Cross-reference the serum records with the Warden\'s Ledger',
        encounterType: EncounterType.EVENT,
        flavorText: 'The serum is not just a weapon. The ledger names the people who survived it.',
        narrativeContext: ['experiments', 'ledger', 'serum', 'project_rebirth', 'subject_clue', 'conspiracy'],
        routeIntent: 'setup',
        routeHint: 'The records hint that one experiment is still active.',
      });
    }
  }
  
  // Add narrative context tags to all room choices
  roomPool = addNarrativeContextToRooms(roomPool);
  
  // Randomize room content while preserving narrative continuity
  roomPool = randomizeRoomContentWithNarrativeContinuity(roomPool, floor, lastChoice);
  roomPool = addRouteMemoryChoices(roomPool, floor, lastChoice);
  roomPool = addFloorPressureFork(roomPool, floor);
  roomPool = compactRoomsForRouteLength(roomPool, floor);

  // Add shops/rests and final boss gates after continuity ordering so the floor endpoint remains stable.
  roomPool = addNarrativeContextToRooms(addStrategicRouteChoices(roomPool, floor));
  roomPool = addNarrativeContextToRooms(insertProceduralEventSpaces(roomPool, floor));
  roomPool = addNarrativeContextToRooms(insertEliteChoice(roomPool, floor));
  
  return roomPool;
};

// Enhanced version of randomizeRoomContent that preserves narrative continuity
const randomizeRoomContentWithNarrativeContinuity = (rooms: Room[], floor: number, lastChoice?: RoomChoice): Room[] => {
  // Preserve the first room on each floor to maintain narrative continuity
  const firstRoom = rooms[0];
  const remainingRooms = rooms.slice(1);
  
  // Randomize the remaining rooms
  const randomizedRemainingRooms = shuffleArray(remainingRooms).map((room) => {
    // Randomize room description variants
    const descriptionVariants = [
      room.description,
      addEnvironmentalDetails(room.description, floor),
      addTensionDetails(room.description, floor)
    ];
    
    // Select a random description variant
    const randomDescription = descriptionVariants[Math.floor(Math.random() * descriptionVariants.length)];
    
    // Keep continuity-sensitive rooms readable. If the previous choice already
    // shaped this room, changing labels again can make the route feel circular.
    let shuffledChoices = [...room.choices];
    if (!lastChoice && Math.random() > 0.5) {
      shuffledChoices = shuffleArray([...room.choices]);
    }
    
    // Randomize choice descriptions while keeping encounter types and narrative context
    const enhancedChoices = shuffledChoices.map(choice => {
      // Generate alternative descriptions based on encounter type
      const alternativeDescriptions = getAlternativeChoiceDescriptions(choice.encounterType, floor)
        .filter(alt => alt.description !== lastChoice?.description);
      
      // Use alternatives sparingly. Preserving the room-authored action text
      // makes "setup", "side", and "forward" routes feel intentional.
      if (!lastChoice && Math.random() > 0.8 && alternativeDescriptions.length > 0) {
        const randomAlt = alternativeDescriptions[Math.floor(Math.random() * alternativeDescriptions.length)];
        return {
          ...choice,
          description: randomAlt.description,
          flavorText: randomAlt.flavorText,
          narrativeContext: Array.from(new Set([
            ...(choice.narrativeContext || []),
            ...(randomAlt.narrativeContext || [])
          ])),
          routeIntent: inferRouteIntent({
            ...choice,
            description: randomAlt.description,
            narrativeContext: Array.from(new Set([
              ...(choice.narrativeContext || []),
              ...(randomAlt.narrativeContext || [])
            ]))
          }),
          routeHint: getRouteHintForChoice({
            ...choice,
            description: randomAlt.description,
            narrativeContext: Array.from(new Set([
              ...(choice.narrativeContext || []),
              ...(randomAlt.narrativeContext || [])
            ]))
          })
        };
      }
      
      return {
        ...choice,
        routeIntent: choice.routeIntent || inferRouteIntent(choice),
        routeHint: choice.routeHint || getRouteHintForChoice(choice)
      };
    });
    
    return {
      ...room,
      description: randomDescription,
      choices: enhancedChoices
    };
  });
  
  // If we have a last choice with narrative context, ensure some continuity
  if (lastChoice?.narrativeContext && lastChoice.narrativeContext.length > 0 && randomizedRemainingRooms.length > 0) {
    // Try to find a room with a choice that matches the narrative context
    const matchingRoomIndex = randomizedRemainingRooms.findIndex(room => 
      room.choices.some(choice => 
        choice.narrativeContext?.some(tag => lastChoice.narrativeContext?.includes(tag))
      )
    );
    
    // If we found a matching room, move it to the beginning of the remaining rooms
    if (matchingRoomIndex !== -1) {
      const matchingRoom = randomizedRemainingRooms[matchingRoomIndex];
      randomizedRemainingRooms.splice(matchingRoomIndex, 1);
      randomizedRemainingRooms.unshift(matchingRoom);
    }
  }
  
  // Return the first room (preserved) and the randomized remaining rooms
  return [firstRoom, ...randomizedRemainingRooms];
};

// Add environmental details to a room description based on floor
const addEnvironmentalDetails = (baseDescription: string, floor: number): string => {
  // Floor-specific environmental details
  const floorEnvironmentalDetails = {
    1: [
      "The flickering lights cast eerie shadows on the walls of the cell block.",
      "Water drips from a leaking pipe, creating a rhythmic sound in the background.",
      "The smell of disinfectant barely masks the underlying odor of the prison.",
      "Graffiti covers the walls, messages from prisoners who came before you.",
      "The sound of distant cell doors clanging shut echoes through the corridors."
    ],
    2: [
      "The administrative wing has a sterile, official atmosphere that feels oppressive.",
      "Filing cabinets line the walls, potentially containing valuable information.",
      "The floor is polished and clean, a stark contrast to the cell blocks.",
      "Computer monitors glow in the dim light, displaying security feeds.",
      "The smell of coffee lingers in the air - the guards' break room must be nearby."
    ],
    3: [
      "The exterior areas are exposed to the elements, and a cold wind cuts through your prison clothes.",
      "Searchlights sweep across the yard, creating moving patterns of light and shadow.",
      "The distant sound of guard dogs barking adds to your sense of urgency.",
      "Chain-link fences topped with razor wire remind you of the challenges ahead.",
      "The smell of fresh air is tantalizing after so long inside the prison walls."
    ],
    4: [
      "You can see the outside world through cracks in the walls - freedom is so close.",
      "The emergency exit signs glow faintly, pointing the way to potential escape routes.",
      "The sound of sirens in the distance suggests the prison is on high alert.",
      "The smell of smoke and burning materials suggests a disturbance that might aid your escape.",
      "The final security checkpoint looms ahead, the last barrier between you and freedom."
    ]
  };
  
  // Select appropriate details for the current floor
  const floorDetails = floorEnvironmentalDetails[floor as keyof typeof floorEnvironmentalDetails] || floorEnvironmentalDetails[1];
  
  // Select a random detail
  const detail = floorDetails[Math.floor(Math.random() * floorDetails.length)];
  
  // Combine with base description
  return `${baseDescription} ${detail}`;
};

// Add tension details to a room description based on floor
const addTensionDetails = (baseDescription: string, floor: number): string => {
  // Floor-specific tension details
  const floorTensionDetails = {
    1: [
      "You hear guards discussing a recent escape attempt that failed.",
      "A security camera in the corner swivels in your direction.",
      "Fresh bloodstains on the floor suggest a recent violent encounter between inmates.",
      "The prison PA system announces a routine cell check in progress.",
      "A prisoner in a nearby cell watches you intently, perhaps recognizing your intentions."
    ],
    2: [
      "You hear the rapid typing of a guard at a security console - they might be raising an alarm.",
      "The sound of a radio crackles nearby - administrative staff must be close.",
      "A stack of wanted posters includes your face - they know you're trying to escape.",
      "The warden's voice echoes from a nearby office, discussing increased security measures.",
      "A guard's keycard lies abandoned on a desk - a stroke of luck if you can grab it unnoticed."
    ],
    3: [
      "Guard patrols are more frequent here, moving in coordinated patterns.",
      "The prison PA system announces a lockdown in the exterior sections.",
      "You spot movement in the guard tower - someone has their rifle trained on the yard.",
      "The distant sound of riot shields and batons suggests a disturbance you could use as cover.",
      "A prison transport vehicle is preparing to leave - perhaps an alternative escape route."
    ],
    4: [
      "Alarms blare continuously - they know someone is attempting to escape.",
      "You hear the distinct sound of guard reinforcements being deployed to cut off escape routes.",
      "Emergency protocols have been activated, with security doors beginning to seal automatically.",
      "The warden's voice on the PA system offers a reward for information leading to your capture.",
      "Helicopter sounds from above suggest they're preparing for a potential prison break."
    ]
  };
  
  // Select appropriate details for the current floor
  const floorDetails = floorTensionDetails[floor as keyof typeof floorTensionDetails] || floorTensionDetails[1];
  
  // Select a random detail
  const detail = floorDetails[Math.floor(Math.random() * floorDetails.length)];
  
  // Combine with base description
  return `${baseDescription} ${detail}`;
};

// Get alternative choice descriptions based on encounter type and floor
const getAlternativeChoiceDescriptions = (encounterType: EncounterType, floor: number): { description: string, flavorText: string, narrativeContext?: string[] }[] => {
  // Base alternatives by encounter type
  const baseAlternatives: Record<EncounterType, { description: string, flavorText: string, narrativeContext?: string[] }[]> = {
    [EncounterType.BATTLE]: [
      {
        description: "Confront the guards directly",
        flavorText: "A risky move, but sometimes the direct approach is best.",
        narrativeContext: ["combat", "guards"]
      },
      {
        description: "Challenge the prison enforcers",
        flavorText: "They won't expect a frontal assault - use the element of surprise.",
        narrativeContext: ["combat", "prisoners"]
      },
      {
        description: "Take the heavily patrolled route",
        flavorText: "More dangerous, but might lead to valuable equipment from defeated guards.",
        narrativeContext: ["combat", "guards", "stealth"]
      }
    ],
    [EncounterType.EVENT]: [
      {
        description: "Investigate the unusual sounds",
        flavorText: "Your curiosity might lead to an unexpected opportunity.",
        narrativeContext: ["stealth", "exploration"]
      },
      {
        description: "Take the path less traveled",
        flavorText: "This route seems quieter, but who knows what you'll encounter.",
        narrativeContext: ["stealth", "exploration"]
      },
      {
        description: "Follow the trail of destruction",
        flavorText: "Something happened here recently. It might provide clues or resources.",
        narrativeContext: ["exploration", "riot"]
      }
    ],
    [EncounterType.SHOP]: [
      {
        description: "Seek out the prison black market",
        flavorText: "If you have the coin, you might find valuable contraband.",
        narrativeContext: ["prisoners", "stealth"]
      },
      {
        description: "Find the corrupt guard's stash",
        flavorText: "Rumor has it he sells confiscated items to the highest bidder.",
        narrativeContext: ["guards", "stealth"]
      },
      {
        description: "Look for the prison quartermaster",
        flavorText: "With the right persuasion, he might be willing to part with supplies.",
        narrativeContext: ["guards", "negotiation"]
      }
    ],
    [EncounterType.TREASURE]: [
      {
        description: "Search the abandoned storage room",
        flavorText: "It looks like it hasn't been checked during the chaos.",
        narrativeContext: ["exploration", "stealth"]
      },
      {
        description: "Break into the evidence locker",
        flavorText: "Your confiscated possessions might still be there.",
        narrativeContext: ["stealth", "technical"]
      },
      {
        description: "Raid the warden's personal cache",
        flavorText: "He's known to keep valuable items for himself.",
        narrativeContext: ["stealth", "guards"]
      }
    ],
    [EncounterType.REST]: [
      {
        description: "Find a quiet corner to recover",
        flavorText: "A moment's rest could make all the difference.",
        narrativeContext: ["stealth", "recovery"]
      },
      {
        description: "Secure a temporary safe haven",
        flavorText: "This area seems defensible enough to catch your breath.",
        narrativeContext: ["combat", "recovery"]
      },
      {
        description: "Discover an abandoned medical station",
        flavorText: "You could treat your wounds and prepare for what's ahead.",
        narrativeContext: ["medical", "recovery"]
      }
    ],
    [EncounterType.ELITE]: [
      {
        description: "Challenge the elite patrol",
        flavorText: "This route is dangerous, but the spoils could define the run.",
        narrativeContext: ["elite", "combat", "danger", "relic_reward"]
      },
      {
        description: "Take the high-risk shortcut",
        flavorText: "A brutal fight blocks a faster line toward the boss.",
        narrativeContext: ["elite", "combat", "shortcut", "danger"]
      }
    ],
    [EncounterType.BOSS]: [] // No alternative descriptions for boss encounters
  };
  
  // Floor-specific alternatives to add variety
  type FloorAlternatives = Record<number, Partial<Record<EncounterType, { description: string, flavorText: string, narrativeContext?: string[] }[]>>>;
  
  const floorSpecificAlternatives: FloorAlternatives = {
    1: {
      [EncounterType.BATTLE]: [
        {
          description: "Ambush the cell block guards",
          flavorText: "They're not expecting trouble in this section.",
          narrativeContext: ["combat", "guards", "stealth"]
        }
      ],
      [EncounterType.EVENT]: [
        {
          description: "Help the injured prisoner",
          flavorText: "They might return the favor later.",
          narrativeContext: ["medical", "prisoners", "allies"]
        }
      ]
    },
    2: {
      [EncounterType.BATTLE]: [
        {
          description: "Hack the security system",
          flavorText: "Turning their technology against them could create an advantage.",
          narrativeContext: ["technical", "stealth"]
        }
      ],
      [EncounterType.EVENT]: [
        {
          description: "Access the prison records",
          flavorText: "Information about the facility layout could be invaluable.",
          narrativeContext: ["technical", "exploration"]
        }
      ]
    },
    3: {
      [EncounterType.BATTLE]: [
        {
          description: "Use the environment as cover",
          flavorText: "The exterior areas provide more tactical options than the confined corridors.",
          narrativeContext: ["combat", "stealth"]
        }
      ],
      [EncounterType.EVENT]: [
        {
          description: "Signal to potential allies outside",
          flavorText: "Someone might be watching who could help your escape.",
          narrativeContext: ["allies", "exploration"]
        }
      ]
    },
    4: {
      [EncounterType.BATTLE]: [
        {
          description: "Make a final stand",
          flavorText: "Freedom is just beyond these guards - give it everything you have.",
          narrativeContext: ["combat", "desperation"]
        }
      ],
      [EncounterType.EVENT]: [
        {
          description: "Take a desperate gamble",
          flavorText: "Conventional approaches won't work now - time for something unexpected.",
          narrativeContext: ["desperation", "exploration"]
        }
      ]
    }
  };
  
  // Get base alternatives for this encounter type
  const alternatives = baseAlternatives[encounterType] || [];
  
  // Add floor-specific alternatives if they exist
  const floorAlternatives = floorSpecificAlternatives[floor];
  if (floorAlternatives && floorAlternatives[encounterType]) {
    return [...alternatives, ...(floorAlternatives[encounterType] || [])];
  }
  
  return alternatives;
};

// Helper function to shuffle an array
const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// ============================================
// CHARACTER-SPECIFIC STARTING ROOMS
// ============================================

// Character-specific starting scenarios that provide unique narrative beginnings
const characterSpecificStartingRooms: Record<string, Room[]> = {
  // The Prisoner (Mastermind) - Strategic, planning-focused starts
  prisoner: [
    {
      id: createId(),
      name: 'The Long Game',
      description: 'You\'ve been planning this for months. Every guard rotation memorized, every security weakness noted. Tonight, everything falls into place. A carefully arranged distraction in the East Wing begins right on schedule.',
      choices: [
        {
          id: createId(),
          description: 'Execute your carefully planned route',
          encounterType: EncounterType.EVENT,
          flavorText: 'Months of planning come down to this moment.',
          narrativeContext: ['planning', 'strategy', 'stealth', 'mastermind']
        },
        {
          id: createId(),
          description: 'Meet your inside contact',
          encounterType: EncounterType.EVENT,
          flavorText: 'A guard who owes you favors is waiting at the checkpoint.',
          narrativeContext: ['allies', 'deception', 'contacts', 'mastermind']
        },
        {
          id: createId(),
          description: 'Retrieve your hidden stash',
          encounterType: EncounterType.TREASURE,
          flavorText: 'Tools and supplies you\'ve been hiding for this moment.',
          narrativeContext: ['preparation', 'resourceful', 'mastermind']
        }
      ],
      completed: false
    }
  ],
  
  // The Brawler - Combat-focused, direct approach starts
  brawler: [
    {
      id: createId(),
      name: 'Breaking Point',
      description: 'They pushed you too far this time. As the guards drag you to solitary, something inside you snaps. Time to show them what happens when they corner a fighter.',
      choices: [
        {
          id: createId(),
          description: 'Fight your way out',
          encounterType: EncounterType.BATTLE,
          flavorText: 'Let your fists do the talking.',
          narrativeContext: ['combat', 'direct', 'strength', 'brawler']
        },
        {
          id: createId(),
          description: 'Rally other inmates to your cause',
          encounterType: EncounterType.EVENT,
          flavorText: 'Your reputation precedes you - others will follow.',
          narrativeContext: ['allies', 'intimidation', 'riot', 'brawler']
        },
        {
          id: createId(),
          description: 'Overpower the guards and take their gear',
          encounterType: EncounterType.BATTLE,
          flavorText: 'Their equipment will serve you better than it serves them.',
          narrativeContext: ['combat', 'equipment', 'direct', 'brawler']
        }
      ],
      completed: false
    }
  ],
  
  // The Shadow (Infiltrator) - Stealth and subtlety
  shadow: [
    {
      id: createId(),
      name: 'The Unseen Path',
      description: 'They never even knew you were watching. From your hidden vantage point, you\'ve observed the perfect window of opportunity. The night shift changes in five minutes, and for thirty seconds, the corridor will be completely unmonitored.',
      choices: [
        {
          id: createId(),
          description: 'Move through the shadows',
          encounterType: EncounterType.EVENT,
          flavorText: 'Patience and timing are everything.',
          narrativeContext: ['stealth', 'timing', 'shadows', 'infiltrator']
        },
        {
          id: createId(),
          description: 'Disable the security cameras',
          encounterType: EncounterType.EVENT,
          flavorText: 'Create a larger window for your escape.',
          narrativeContext: ['technical', 'stealth', 'preparation', 'infiltrator']
        },
        {
          id: createId(),
          description: 'Pick the lock on the restricted area',
          encounterType: EncounterType.EVENT,
          flavorText: 'Some doors open to those with the right skills.',
          narrativeContext: ['stealth', 'lockpicking', 'shortcuts', 'infiltrator']
        }
      ],
      completed: false
    }
  ],
  
  // The Architect - Knowledge of prison structure
  architect: [
    {
      id: createId(),
      name: 'The Hidden Passage',
      description: 'You designed this prison. Every blueprint, every maintenance shaft, every secret - they\'re all in your head. The fools who imprisoned you here never suspected you left yourself a way out.',
      choices: [
        {
          id: createId(),
          description: 'Enter the secret maintenance tunnels',
          encounterType: EncounterType.EVENT,
          flavorText: 'Passages that exist on no official blueprint.',
          narrativeContext: ['secrets', 'architecture', 'shortcuts', 'architect']
        },
        {
          id: createId(),
          description: 'Exploit a structural weakness',
          encounterType: EncounterType.EVENT,
          flavorText: 'You know exactly where the walls are thinnest.',
          narrativeContext: ['planning', 'architecture', 'knowledge', 'architect']
        },
        {
          id: createId(),
          description: 'Access the hidden control room',
          encounterType: EncounterType.TREASURE,
          flavorText: 'A backup system you insisted on installing... for emergencies.',
          narrativeContext: ['technical', 'secrets', 'preparation', 'architect']
        }
      ],
      completed: false
    }
  ],
  
  // The Hacker - Technology-focused
  hacker: [
    {
      id: createId(),
      name: 'System Breach',
      description: 'It took weeks to smuggle in the components, but your makeshift terminal is finally working. You\'ve infiltrated the prison\'s network, and now every door, camera, and alarm is just a few keystrokes away from your control.',
      choices: [
        {
          id: createId(),
          description: 'Unlock all the cell doors simultaneously',
          encounterType: EncounterType.EVENT,
          flavorText: 'Chaos is the ultimate cover.',
          narrativeContext: ['technical', 'chaos', 'systems', 'hacker']
        },
        {
          id: createId(),
          description: 'Loop the security footage',
          encounterType: EncounterType.EVENT,
          flavorText: 'They\'ll be watching yesterday while you escape today.',
          narrativeContext: ['technical', 'stealth', 'deception', 'hacker']
        },
        {
          id: createId(),
          description: 'Discover classified information',
          encounterType: EncounterType.EVENT,
          flavorText: 'What secrets is this prison hiding?',
          narrativeContext: ['technical', 'secrets', 'information', 'hacker']
        }
      ],
      completed: false
    }
  ],
  
  // The Subject - Enhanced abilities from experiments
  subject: [
    {
      id: createId(),
      name: 'Awakening',
      description: 'The experiments changed you. As the effects of the latest injection wear off, you feel something different this time. Power surges through your veins. The restraints that held you seem... weaker. Or maybe you\'re stronger.',
      choices: [
        {
          id: createId(),
          description: 'Break free with your new strength',
          encounterType: EncounterType.BATTLE,
          flavorText: 'Let them see what their experiments created.',
          narrativeContext: ['combat', 'power', 'transformation', 'subject']
        },
        {
          id: createId(),
          description: 'Use your enhanced senses to find an escape route',
          encounterType: EncounterType.EVENT,
          flavorText: 'You can hear footsteps two corridors away now.',
          narrativeContext: ['perception', 'abilities', 'exploration', 'subject']
        },
        {
          id: createId(),
          description: 'Find the other test subjects',
          encounterType: EncounterType.EVENT,
          flavorText: 'You\'re not the only one they experimented on.',
          narrativeContext: ['allies', 'experiments', 'rescue', 'subject']
        }
      ],
      completed: false
    }
  ],
  
  // The Oracle - Precognition and foresight
  oracle: [
    {
      id: createId(),
      name: 'The Vision',
      description: 'You\'ve seen it a hundred times - every possible path, every potential outcome. Tonight, for the first time, you see a future where you actually escape. The timeline is fragile, but it exists. You know exactly what you need to do.',
      choices: [
        {
          id: createId(),
          description: 'Follow the path of least resistance',
          encounterType: EncounterType.EVENT,
          flavorText: 'You\'ve foreseen which guards will be distracted.',
          narrativeContext: ['foresight', 'timing', 'prediction', 'oracle']
        },
        {
          id: createId(),
          description: 'Create a diversion you predicted would work',
          encounterType: EncounterType.EVENT,
          flavorText: 'Small actions can cascade into perfect opportunities.',
          narrativeContext: ['planning', 'foresight', 'manipulation', 'oracle']
        },
        {
          id: createId(),
          description: 'Seek the convergence point',
          encounterType: EncounterType.EVENT,
          flavorText: 'All timelines lead to one moment of opportunity.',
          narrativeContext: ['destiny', 'foresight', 'timeloop', 'oracle']
        }
      ],
      completed: false
    }
  ]
};

// ============================================
// RELIC-TRIGGERED NARRATIVE PATHS
// ============================================

// Additional room choices that appear when player has specific relics
export const relicTriggeredChoices: Record<string, RoomChoice> = {
  // Prison Blueprint reveals secret passages
  prison_blueprint: {
    id: createId(),
    description: 'Use the hidden maintenance shaft shown on your blueprint',
    encounterType: EncounterType.EVENT,
    flavorText: 'The blueprint reveals a passage that bypasses the main corridor entirely.',
    narrativeContext: ['architecture', 'secrets', 'shortcuts', 'blueprint']
  },
  
  // Guard Schedule allows bypassing patrols
  guard_schedule: {
    id: createId(),
    description: 'Time your movement with the guard rotation gap',
    encounterType: EncounterType.EVENT,
    flavorText: 'The schedule shows a 3-minute window when this area is unmonitored.',
    narrativeContext: ['timing', 'stealth', 'planning', 'guards']
  },
  
  // Warden\'s Keycard grants access
  wardens_keycard: {
    id: createId(),
    description: 'Use the warden\'s keycard to access the restricted area',
    encounterType: EncounterType.EVENT,
    flavorText: 'High-level access could reveal shortcuts or valuable resources.',
    narrativeContext: ['access', 'warden', 'secrets', 'restricted']
  },
  
  // Security Override allows system manipulation
  security_override: {
    id: createId(),
    description: 'Hack the security panel with your override device',
    encounterType: EncounterType.EVENT,
    flavorText: 'Disable cameras, unlock doors, or trigger false alarms.',
    narrativeContext: ['technical', 'hacking', 'systems', 'control']
  },
  
  // Makeshift Radio reveals hidden information
  makeshift_radio: {
    id: createId(),
    description: 'Follow the intercepted radio transmission',
    encounterType: EncounterType.TREASURE,
    flavorText: 'The transmission mentioned a hidden cache in this area.',
    narrativeContext: ['communication', 'secrets', 'exploration', 'radio']
  },
  
  // Escape Map shows optimal routes
  escape_map: {
    id: createId(),
    description: 'Take the optimal route shown on your escape map',
    encounterType: EncounterType.EVENT,
    flavorText: 'The map reveals the fastest path through this section.',
    narrativeContext: ['planning', 'navigation', 'shortcuts', 'map']
  },
  
  // Freedom Amulet reveals mystical paths
  freedom_amulet: {
    id: createId(),
    description: 'Follow the amulet\'s pull to a hidden passage',
    encounterType: EncounterType.EVENT,
    flavorText: 'The amulet glows brighter when pointed in a specific direction.',
    narrativeContext: ['mystical', 'foresight', 'ancient', 'destiny']
  },
  
  // Experimental Serum grants enhanced options
  experimental_serum: {
    id: createId(),
    description: 'Use your enhanced abilities to force a new path',
    encounterType: EncounterType.BATTLE,
    flavorText: 'The serum\'s effects make the impossible seem achievable.',
    narrativeContext: ['power', 'transformation', 'combat', 'experiments']
  }
};

// Function to get character-specific starting room
export const getCharacterStartingRoom = (characterId: string): Room | undefined => {
  const characterRooms = characterSpecificStartingRooms[characterId];
  if (characterRooms && characterRooms.length > 0) {
    return JSON.parse(JSON.stringify(characterRooms[0]));
  }
  return undefined;
};

// Function to add relic-triggered choices to a room
export const addRelicChoicesToRoom = (room: Room, playerRelicIds: string[]): Room => {
  const modifiedRoom = JSON.parse(JSON.stringify(room));
  
  // Check each relic the player has and add corresponding choices
  playerRelicIds.forEach(relicId => {
    const relicChoice = relicTriggeredChoices[relicId];
    if (relicChoice && !modifiedRoom.choices.some((c: RoomChoice) => c.id === relicChoice.id)) {
      // Add the relic-specific choice to the room
      modifiedRoom.choices.push({
        ...relicChoice,
        id: createId(), // Generate new ID to avoid duplicates
        flavorText: `[${relicId.replace(/_/g, ' ').toUpperCase()}] ${relicChoice.flavorText}`
      });
    }
  });
  
  return modifiedRoom;
};

// Function to get rooms with character-specific and relic modifications
export const getModifiedRoomsForFloor = (
  floor: number, 
  characterId: string,
  playerRelicIds: string[],
  completedRooms: CompletedRoom[] = [],
  selectedChoice?: RoomChoice,
  activeGameStateFlags: string[] = []
): Room[] => {
  // First, check if this is floor 1 and use character-specific starting room
  if (floor === 1) {
    const characterStartRoom = getCharacterStartingRoom(characterId);
    if (characterStartRoom) {
      // Get the rest of the floor 1 rooms
      const otherRooms = getRoomsForFloor(floor, completedRooms, selectedChoice, activeGameStateFlags);
      
      // Replace the first room with the character-specific one
      const modifiedRooms = [characterStartRoom, ...otherRooms.slice(1)];
      
      // Add relic choices to each room
      return modifiedRooms.map(room => addRelicChoicesToRoom(room, playerRelicIds));
    }
  }
  
  // Get standard rooms for the floor
  const rooms = getRoomsForFloor(floor, completedRooms, selectedChoice, activeGameStateFlags);
  
  // Add relic choices to each room
  return rooms.map(room => addRelicChoicesToRoom(room, playerRelicIds));
}; 