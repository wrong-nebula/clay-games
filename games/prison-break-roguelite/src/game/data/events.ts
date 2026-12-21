import type { GameEvent, GameEventChoiceOption, GameEventOutcome } from '../core/types';

/**
 * Game Events Data
 * 
 * This file contains all story events in the game, including:
 * - Hidden character unlock events
 * - Lore discovery events
 * - Special relic interaction events
 * - Floor-specific narrative events
 */

// ============================================
// HIDDEN CHARACTER UNLOCK EVENTS
// ============================================

const architectUnlockEvent: GameEvent = {
  id: 'event_architect_unlock',
  title: 'The Secret Blueprints',
  description: 'As you examine the strange construction notes more closely, you notice a repeated symbol hidden in the margins. The markings lead to a secluded cell where an elderly man sits surrounded by architectural drawings. He looks up with recognition in his eyes. "So someone finally learned to read between the lines."',
  choices: [
    {
      id: 'architect_join',
      text: 'Ask him to join your escape',
      tooltip: 'A new prisoner may join future escape attempts.',
      outcome: {
        description: 'The Architect rises slowly, gathering his most important drawings. "I designed this prison to be inescapable. But I also designed the escape - hidden in plain sight." He hands you a bundle of detailed schematics. "I\'ve been trapped here too long. It\'s time to leave through the doors I created."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'architect_unlocked' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'The Architect is ready for the next attempt.' },
          { type: 'GAIN_GOLD', value: 25 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'architect_info',
      text: 'Ask about the prison\'s secrets',
      outcome: {
        description: 'He shares knowledge of the prison\'s construction - weak points in the walls, timing of automated systems, and most importantly, the truth about the temporal anomaly beneath the foundation. "The prison was built on something ancient," he whispers. "Something that doesn\'t want us to leave."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_prison_secrets_discovered' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'You learned valuable secrets about the prison\'s construction.' },
          { type: 'ADD_XP', value: 50 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'architect_leave',
      text: 'Leave quietly',
      outcome: {
        description: 'You decide not to disturb the old man. As you turn to leave, he calls out: "The answers are in the blueprints. When you\'re ready to see them, come find me again."',
        effects: [
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredRelics: ['prison_blueprint'],
  requiredFlags: ['secret_passage_discovery'],
  isUnique: true
};

const hackerUnlockEvent: GameEvent = {
  id: 'event_hacker_unlock',
  title: 'The Encrypted Signal',
  description: 'The signal returns in fragments: coordinates, passwords, and a name that keeps deleting itself. Following the trail brings you to a hidden server room where a young woman works between jury-rigged screens. "Took you long enough to find me," she says without looking up. "Time gets weird in here, doesn\'t it?"',
  choices: [
    {
      id: 'hacker_join',
      text: 'Ask for her help with the escape',
      tooltip: 'A new prisoner may join future escape attempts.',
      outcome: {
        description: '"Finally, someone who gets it." She spins around with a grin. "I\'ve been mapping the prison\'s digital architecture across multiple timeline iterations. With your relics and my skills, we might actually break out of this temporal prison." She starts unplugging equipment. "Let\'s crash this system for good."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'hacker_unlocked' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'The Hacker is ready for the next attempt.' },
          { type: 'GAIN_GOLD', value: 30 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'hacker_info',
      text: 'Ask what she knows about the time loop',
      outcome: {
        description: '"The loop isn\'t a bug - it\'s a feature," she explains, pulling up data on her screens. "The prison was built to exploit a natural temporal anomaly. Every failed escape feeds the system. But I\'ve found patterns, weaknesses in the code. There\'s a way to break the loop, but it requires getting to the core beneath the prison."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_timeloop_mechanics_discovered' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'You learned about the prison\'s temporal mechanics.' },
          { type: 'ADD_XP', value: 50 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'hacker_leave',
      text: 'Wish her luck and continue alone',
      outcome: {
        description: 'She shrugs. "Your choice. But keep that radio on - I\'ll keep sending what I learn. Maybe in the next iteration, you\'ll be ready to work together."',
        effects: [
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredRelics: ['makeshift_radio', 'security_override'],
  requiredFlags: ['encrypted_message_decoded'],
  isUnique: true
};

const subjectUnlockEvent: GameEvent = {
  id: 'event_subject_unlock',
  title: 'Project Rebirth',
  description: 'The unfinished records lead to a concealed laboratory. Inside, medical equipment hums beside holding cells that should be empty. One cell contains a figure that seems to shift between solid and translucent. They look at you with eyes that have seen too much. "Do you understand what they did to us?"',
  choices: [
    {
      id: 'subject_join',
      text: 'Free them and offer partnership',
      tooltip: 'A new prisoner may join future escape attempts.',
      outcome: {
        description: 'As you unlock the cell, they step forward, their form stabilizing. "I was the first success of Project Rebirth. I remember every death, every reset. The serum made me part of the loop itself." They flex fingers that crackle with unstable energy. "I\'ve been waiting for someone to use. Let me show you what they made me into."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'subject_unlocked' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'The Subject is ready for the next attempt.' },
          { type: 'GAIN_HEALTH', value: 10 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'subject_info',
      text: 'Ask about the experiments',
      outcome: {
        description: 'They describe horrors: prisoners injected with temporal particles, forced to die and resurrect thousands of times. "They wanted to create unkillable soldiers. Instead, they created ghosts trapped between moments." Their voice cracks. "The warden knows. He\'s been using us to test security measures across timelines."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_project_rebirth_discovered' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'You discovered the truth about Project Rebirth.' },
          { type: 'ADD_XP', value: 75 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'subject_leave',
      text: 'This is too dangerous - leave',
      outcome: {
        description: 'You back away from the cell. The Subject watches you go with ancient, tired eyes. "You\'ll be back. Everyone comes back. That\'s what they don\'t understand - we\'re all subjects now."',
        effects: [
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredRelics: ['experimental_serum', 'wardens_ledger'],
  requiredFlags: ['project_rebirth_discovery'],
  isUnique: true
};

const oracleUnlockEvent: GameEvent = {
  id: 'event_oracle_unlock',
  title: 'The Ancient Ritual',
  description: 'The old symbols pull you toward a chamber that should not exist on any map. A prisoner sits in meditation at its center, surrounded by light that feels familiar from another run. "You brought back the missing piece," they say without opening their eyes. "I wondered which version of you would arrive."',
  choices: [
    {
      id: 'oracle_join',
      text: 'Complete the ritual together',
      tooltip: 'A new prisoner may join future escape attempts.',
      outcome: {
        description: 'You place the amulet in the center of the symbols. The Oracle\'s eyes open, revealing depths of swirling starlight. "I can see it now - the true path to freedom. Not just escaping these walls, but breaking the temporal prison itself." They rise, the symbols fading around them. "I\'ve seen every possible future. In the ones where we succeed, we work together."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'oracle_unlocked' },
          { type: 'SET_GAME_FLAG', value: 'ancient_ritual_completed' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'The Oracle is ready for the next attempt.' },
          { type: 'ADD_XP', value: 100 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'oracle_vision',
      text: 'Ask to see the future',
      outcome: {
        description: 'The Oracle touches your forehead, and visions flood your mind: countless escape attempts, deaths, resets, and... something else. A thread of possibility that leads beyond the loop. "This is the only timeline where we break free," they whisper. "But you must make the right choices. Listen to your instincts - they\'re memories of futures that haven\'t happened yet."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_oracle_vision_received' },
          { type: 'ADD_PLAYER_MESSAGE', value: 'The Oracle granted you a vision of possible futures.' },
          { type: 'ADD_XP', value: 50 },
          { type: 'GAIN_GOLD', value: 20 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'oracle_leave',
      text: 'The power here feels wrong - leave',
      outcome: {
        description: 'You pocket the amulet and back away. The Oracle sighs with infinite patience. "The loop will bring you back to this moment. It always does. When you\'re ready to embrace your destiny, the door will be open."',
        effects: [
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredRelics: ['freedom_amulet'],
  requiredFlags: [],
  isUnique: true
};

// ============================================
// SPECIAL RELIC INTERACTION EVENTS
// ============================================

const guardBlindSpotEvent: GameEvent = {
  id: 'event_guard_blind_spot',
  title: 'Guard Blind Spot',
  description: 'Thanks to your Guard Schedule, you notice a gap in the patrol timing. For the next few minutes, this corridor will be completely unmonitored.',
  choices: [
    {
      id: 'bypass_quietly',
      text: 'Slip through unnoticed',
      outcome: {
        description: 'You move silently through the blind spot, avoiding what would have been a dangerous encounter.',
        effects: [
          { type: 'GAIN_GOLD', value: 10 },
          { type: 'ADD_PLAYER_MESSAGE', value: 'You bypassed a patrol using the Guard Schedule!' },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'search_area',
      text: 'Search the unguarded area',
      outcome: {
        description: 'Taking advantage of the blind spot, you thoroughly search the area and find some contraband hidden by other inmates.',
        effects: [
          { type: 'GAIN_GOLD', value: 25 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredFlags: ['guard_blind_spot_available'],
  isUnique: false
};

const hiddenTreasureRoomEvent: GameEvent = {
  id: 'event_hidden_treasure_room',
  title: 'Hidden Cache',
  description: 'A radio transmission you intercepted mentioned a hidden stash in this area. After some searching, you find a loose panel concealing a secret compartment.',
  choices: [
    {
      id: 'take_treasure',
      text: 'Collect the hidden goods',
      outcome: {
        description: 'The cache contains gold, medical supplies, and what appears to be contraband from multiple inmates who never returned for it.',
        effects: [
          { type: 'GAIN_GOLD', value: 50 },
          { type: 'GAIN_HEALTH', value: 10 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'leave_trap',
      text: 'Leave a trap for guards',
      outcome: {
        description: 'You take what you need and rig the rest as a distraction for any pursuing guards.',
        effects: [
          { type: 'GAIN_GOLD', value: 30 },
          { type: 'SET_GAME_FLAG', value: 'trap_set_for_guards' },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredFlags: ['hidden_treasure_revealed'],
  isUnique: false
};

const keycardAccessEvent: GameEvent = {
  id: 'event_keycard_access',
  title: 'Restricted Access',
  description: 'Your copied Warden\'s Keycard works! A door marked "AUTHORIZED PERSONNEL ONLY" clicks open, revealing a supply room normally off-limits to inmates.',
  choices: [
    {
      id: 'raid_supplies',
      text: 'Raid the supply room',
      outcome: {
        description: 'You find medical supplies, guard equipment, and a safe containing emergency funds.',
        effects: [
          { type: 'GAIN_GOLD', value: 40 },
          { type: 'GAIN_HEALTH', value: 15 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'copy_documents',
      text: 'Search for documents',
      outcome: {
        description: 'Among the supplies, you find classified documents about prison operations that could prove valuable.',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'classified_documents_obtained' },
          { type: 'ADD_XP', value: 50 },
          { type: 'GAIN_GOLD', value: 20 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredFlags: ['keycard_access_available'],
  isUnique: false
};

const architectPassageEvent: GameEvent = {
  id: 'event_architect_passage',
  title: 'Secret Passage',
  description: 'The Prison Blueprint revealed a hidden maintenance shaft in this area. Behind a false wall, you find a narrow passage that winds through the prison\'s infrastructure.',
  choices: [
    {
      id: 'explore_passage',
      text: 'Explore the passage',
      outcome: {
        description: 'The passage leads through areas that bypass normal security checkpoints. You emerge ahead of where you expected, with valuable intel about the prison\'s layout.',
        effects: [
          { type: 'GAIN_GOLD', value: 35 },
          { type: 'ADD_XP', value: 30 },
          { type: 'SET_GAME_FLAG', value: 'secret_passage_discovery' },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'mark_for_later',
      text: 'Mark location and continue normally',
      outcome: {
        description: 'You note the passage location for future reference. Knowing about this route could prove useful later.',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'passage_location_known' },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredFlags: ['architect_passage_available'],
  isUnique: false
};

// ============================================
// LORE DISCOVERY EVENTS
// ============================================

const timekeeperEvent: GameEvent = {
  id: 'event_timekeeper',
  title: 'The Timekeeper',
  description: 'In a forgotten maintenance room, you encounter an elderly man you\'ve never seen before. He wears a guard\'s uniform that looks decades out of date. "Ah, there you are," he says, as if he\'s been expecting you. "Another attempt, another cycle. Do you remember me this time?"',
  choices: [
    {
      id: 'ask_cycle',
      text: 'Ask what he means by "another cycle"',
      outcome: {
        description: '"You\'re caught in a temporal anomaly. Every time you fail to escape, you wake up back in your cell on the same day. I\'m the only one who exists outside the loop." He shows you a journal filled with tallies. "This is your 147th attempt."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_timeloop_explained' },
          { type: 'ADD_XP', value: 100 },
          { type: 'GAIN_GOLD', value: 50 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'ask_break_loop',
      text: 'Ask how to break the time loop',
      outcome: {
        description: '"The loop is tied to this prison," he explains. "It was built on an ancient site. The only way to break free is to truly escape - not just the prison, but its influence." He hands you a strange artifact.',
        effects: [
          { type: 'GAIN_RELIC', value: 'timekeeper_artifact' },
          { type: 'SET_GAME_FLAG', value: 'timekeeper_met' },
          { type: 'ADD_XP', value: 50 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'ask_others',
      text: 'Ask if others are aware of the loop',
      outcome: {
        description: '"Some sense it subconsciously - déjà vu, dreams of other timelines. A few with special qualities remember more. Find them. Together, you might succeed where individually you\'ve failed."',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'others_remember_loop' },
          { type: 'ADD_XP', value: 75 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  isUnique: true
};

const wardenSecretEvent: GameEvent = {
  id: 'event_warden_secret',
  title: 'The Warden\'s Truth',
  description: 'Hidden in the Warden\'s private quarters, you find a journal written in his hand. The entries span what appears to be centuries, documenting thousands of escape attempts and the measures taken to prevent them. The final entry chills you: "They don\'t understand. I\'m not their jailer - I\'m as trapped as they are. The prison won\'t let any of us leave."',
  choices: [
    {
      id: 'read_more',
      text: 'Search for more information',
      outcome: {
        description: 'Deeper in the quarters, you find records of the Warden\'s own escape attempts - all failures. He\'s been trying to break free for longer than anyone. The prison itself seems to be the true captor.',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'lore_warden_truth_discovered' },
          { type: 'ADD_XP', value: 75 },
          { type: 'GAIN_GOLD', value: 40 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    },
    {
      id: 'take_journal',
      text: 'Take the journal',
      outcome: {
        description: 'The journal contains maps of every security system iteration, notes on failed escape methods, and crucially - theories about how to break the temporal prison. This information is invaluable.',
        effects: [
          { type: 'SET_GAME_FLAG', value: 'warden_journal_obtained' },
          { type: 'ADD_XP', value: 50 },
          { type: 'COMPLETE_ROOM_AND_ADVANCE' }
        ]
      }
    }
  ],
  requiredRelics: ['wardens_ledger'],
  isUnique: true
};

// ============================================
// EXPORT ALL EVENTS
// ============================================

export const gameEvents: GameEvent[] = [
  // Hidden character unlocks
  architectUnlockEvent,
  hackerUnlockEvent,
  subjectUnlockEvent,
  oracleUnlockEvent,
  
  // Relic interactions
  guardBlindSpotEvent,
  hiddenTreasureRoomEvent,
  keycardAccessEvent,
  architectPassageEvent,
  
  // Lore events
  timekeeperEvent,
  wardenSecretEvent,
];

// Get event by ID
export function getEventById(eventId: string): GameEvent | undefined {
  return gameEvents.find(e => e.id === eventId);
}

// Get events available for current game state
export function getAvailableEvents(
  playerRelicIds: string[],
  activeFlags: string[],
  completedEventIds: string[]
): GameEvent[] {
  return gameEvents.filter(event => {
    // Skip if already completed and unique
    if (event.isUnique && completedEventIds.includes(event.id)) {
      return false;
    }
    
    // Check required relics
    if (event.requiredRelics && event.requiredRelics.length > 0) {
      const hasAllRelics = event.requiredRelics.every(relicId => 
        playerRelicIds.includes(relicId)
      );
      if (!hasAllRelics) return false;
    }
    
    // Check required flags
    if (event.requiredFlags && event.requiredFlags.length > 0) {
      const hasAllFlags = event.requiredFlags.every(flag => 
        activeFlags.includes(flag)
      );
      if (!hasAllFlags) return false;
    }
    
    return true;
  });
}

// Get hidden character unlock events
export function getHiddenCharacterEvents(): GameEvent[] {
  return [
    architectUnlockEvent,
    hackerUnlockEvent,
    subjectUnlockEvent,
    oracleUnlockEvent
  ];
}
