import type { GameState, Relic, GameEvent } from '../core/types';
import { CardRarity, EncounterType } from '../core/types';
import { v4 as uuidv4 } from 'uuid';
import { gameEvents } from '../data/events';

// Interface for special interactions
export interface RelicInteraction {
  id: string;
  relicId: string;
  name: string;
  description: string;
  triggerChance: number;
  triggerCondition: (state: GameState) => boolean;
  effect: (state: GameState) => GameState; // Effects should now modify GameState more directly
  // hasTriggered?: boolean; // This will be managed dynamically in GameState for "once per run"
  cooldown?: number; // For interactions with cooldowns (e.g., once per floor)
  requiredGameStateFlags?: string[]; // Flags that must be active in GameState
  setsGameStateFlags?: string[]; // Flags to set in GameState upon successful interaction
  unlocksLoreEntryId?: string; // ID of a lore entry unlocked by this interaction
  // Consider adding:
  // - requiredAlly?: string; // ID of a specific ally required
  // - triggersUniqueEventId?: string; // ID of a unique event to trigger
}

// Interface for hidden character unlocks
export interface HiddenCharacterUnlock {
  characterId: string;
  characterName: string;
  requiredRelics: string[]; // IDs of relics needed to unlock
  requiredEvents: string[]; // IDs of specific past events that must have been completed/choices made
  requiredGameStateFlags?: string[]; // Flags that must be active in GameState
  unlockSequenceEventId: string; // ID of a unique event that starts the character unlock narrative
  // isUnlocked: boolean; // This will be determined by checking GameState.unlockedCharacters
}

// Special interaction registry
export const relicInteractions: RelicInteraction[] = [
  // Uncommon Relic Interactions
  {
    id: uuidv4(),
    relicId: 'guard_schedule',
    name: 'Guard Blind Spot',
    description: 'Your knowledge of the guard schedule reveals a momentary blind spot.',
    triggerChance: 0.15,
    triggerCondition: (state: GameState) => 
      state.currentNode?.type === EncounterType.BATTLE && 
      !state.currentNode?.isElite &&
      (!state.relicInteractionFlags || !state.relicInteractionFlags['guard_schedule_used_this_combat']),
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Guard Blind Spot interaction triggered');
      // Actual implementation:
      // newState.currentCombat.enemies.forEach(e => e.applyStatus('stunned', 1));
      // newState.playerMessages.push("You exploit a blind spot, stunning the guards!");
      
      if (!newState.relicInteractionFlags) newState.relicInteractionFlags = {};
      newState.relicInteractionFlags['guard_schedule_used_this_combat'] = true; 
      // This flag would need to be cleared at the end of combat by a separate system.
      return newState;
    },
    setsGameStateFlags: ['lore_guard_corruption_hint']
  },
  {
    id: uuidv4(),
    relicId: 'makeshift_radio',
    name: 'Intercepted Transmission',
    description: 'Your makeshift radio crackles, picking up a garbled transmission hinting at a nearby hidden cache.',
    triggerChance: 0.10,
    triggerCondition: (state: GameState) => 
      state.currentFloor.level !== state.previousFloor?.level, // Trigger on new floor entry
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Intercepted Transmission interaction triggered');
      // Actual implementation:
      // newState.currentFloor.addHiddenNode({type: EncounterType.TREASURE, eventId: 'radio_cache'});
      // newState.playerMessages.push("The radio reveals a hidden treasure nearby!");
      return newState;
    },
    unlocksLoreEntryId: 'hacker_existence_rumor'
  },
  {
    id: uuidv4(),
    relicId: 'medical_supplies',
    name: 'Emergency Self-Treatment',
    description: 'Critically injured, you remember the medical supplies and manage a hasty patch-up.',
    triggerChance: 0.20,
    triggerCondition: (state: GameState) => 
      !!(state.currentCharacter.stats.currentHealth < state.currentCharacter.stats.maxHealth * 0.25 &&
      state.inCombat === true),
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Emergency Treatment interaction triggered');
      const healAmount = Math.floor(newState.currentCharacter.stats.maxHealth * 0.15);
      newState.currentCharacter.stats.currentHealth = Math.min(newState.currentCharacter.stats.maxHealth, newState.currentCharacter.stats.currentHealth + healAmount);
      // newState.playerMessages.push('You use your medical supplies to heal for ${healAmount} HP!');
      return newState;
    },
    setsGameStateFlags: ['lore_unethical_experiments_hint']
  },
  
  // Rare Relic Interactions
  {
    id: 'relic_interaction_architect_insight', // Static ID
    relicId: 'prison_blueprint', 
    name: 'Architect\'s Insight',
    description: 'Studying the blueprints, you spot an undocumented maintenance shaft.',
    triggerChance: 0.75, 
    triggerCondition: (state: GameState) => {
      if (state.currentFloor.level < 2) return false; 
      if (state.runData.triggeredRelicInteractionIdsThisRun?.includes('relic_interaction_architect_insight')) { 
        return false;
      }
      return true;
    },
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Architect\'s Insight interaction triggered');
      if (!newState.playerMessages) newState.playerMessages = []; // Ensure array exists
      newState.playerMessages.push("The intricate details of the Prison Blueprint reveal a hidden maintenance shaft nearby!");
      return newState;
    },
    setsGameStateFlags: ['architect_passage_available'],
    unlocksLoreEntryId: 'architect_character_intro'
  },
  {
    id: uuidv4(),
    relicId: 'experimental_serum',
    name: 'Controlled Serum Reaction',
    description: 'Drawing on faint memories or a desperate guess, you manage to stabilize the experimental serum\'s effects for a short burst of power.',
    triggerChance: 0.10, // Low chance, high impact
    triggerCondition: (state: GameState) => 
      !!(state.inCombat === true && state.currentTurn === 1 &&
      state.currentCharacter.stats.currentHealth < state.currentCharacter.stats.maxHealth * 0.5),
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Controlled Serum Reaction interaction triggered');
      // Actual implementation:
      // newState.currentCharacter.applyTemporaryBuff({ type: 'strength', value: 3, duration: 3 });
      // newState.currentCharacter.applyTemporaryBuff({ type: 'dexterity', value: 3, duration: 3 });
      // newState.playerMessages.push("The serum grants you a burst of controlled power!");
      return newState;
    },
    unlocksLoreEntryId: 'alchemist_notes_fragment'
  },
  // Elite Relic Interactions
  {
    id: 'relic_interaction_deciphered_ledger', // Static ID
    relicId: 'wardens_ledger',
    name: 'Deciphered Ledger Entry',
    description: 'A particular entry in the Warden\'s Ledger, when cross-referenced with another clue you found, points to something significant.',
    triggerChance: 1.0, 
    triggerCondition: (state: GameState) => {
      if (!state.activeGameStateFlags?.includes('found_cipher_key')) return false;
      if (state.runData.triggeredRelicInteractionIdsThisRun?.includes('relic_interaction_deciphered_ledger')) { 
        return false;
      }
      return true;
    },
    effect: (state: GameState) => {
      let newState = { ...state };
      console.log('Deciphered Ledger Entry interaction triggered');
      return newState;
    },
    setsGameStateFlags: ['wardens_secret_info_obtained', 'project_rebirth_knowledge_level_1'],
    unlocksLoreEntryId: 'wardens_secrets_deep_dive'
  }
];

// Hidden character registry
export const hiddenCharacters: HiddenCharacterUnlock[] = [
  {
    characterId: 'architect',
    characterName: 'The Architect',
    requiredRelics: ['prison_blueprint'],
    requiredEvents: ['discovered_maintenance_shaft_event'], // Event triggered by Architect's Insight
    requiredGameStateFlags: ['architect_character_intro_seen'], // A flag set by viewing the Architect's lore
    unlockSequenceEventId: 'architect_encounter_event'
  },
  {
    characterId: 'hacker',
    characterName: 'The Hacker',
    requiredRelics: ['makeshift_radio', 'security_override_relic'], // 'security_override_relic' is a hypothetical new relic
    requiredEvents: ['intercepted_coded_message_event'],
    requiredGameStateFlags: ['hacker_existence_rumor_confirmed'],
    unlockSequenceEventId: 'hacker_rendezvous_event'
  },
  {
    characterId: 'subject',
    characterName: 'The Subject',
    requiredRelics: ['experimental_serum', 'wardens_ledger'],
    requiredEvents: ['wardens_secret_room_event'], // Event from deciphered ledger
    requiredGameStateFlags: ['project_rebirth_knowledge_level_1'],
    unlockSequenceEventId: 'subject_discovery_event'
  },
  {
    characterId: 'oracle',
    characterName: 'The Oracle',
    requiredRelics: ['freedom_amulet'], // Assumes this is an existing Elite relic
    requiredEvents: ['ancient_ritual_site_found_event'], // A new unique event
    requiredGameStateFlags: ['amulet_true_power_hinted'],
    unlockSequenceEventId: 'oracle_communion_event'
  }
];

// Check if a relic interaction should trigger
export const checkRelicInteractions = (state: GameState): GameState => {
  if (!state.relics || state.relics.length === 0) return state;
  
  const playerRelicIds = state.relics.map(relic => relic.id);
  let newState = { ...state }; // Work with a mutable copy

  // Ensure necessary arrays/objects exist on newState
  if (!newState.runData) {
    newState.runData = { triggeredRelicInteractionIdsThisRun: [], completedUniqueEventIds: [] };
  }
  if (!newState.runData.triggeredRelicInteractionIdsThisRun) {
    newState.runData.triggeredRelicInteractionIdsThisRun = [];
  }
  if (!newState.relicInteractionCooldowns) {
    newState.relicInteractionCooldowns = {};
  }
  if (!newState.activeGameStateFlags) {
    newState.activeGameStateFlags = [];
  }
  if (!newState.discoveredLoreIds) {
    newState.discoveredLoreIds = [];
  }
  if (!newState.eventLog) {
    newState.eventLog = [];
  }
  if (!newState.relicInteractionFlags) { // Ensure relicInteractionFlags is initialized
    newState.relicInteractionFlags = {};
  }

  relicInteractions.forEach(interaction => {
    // Skip if player doesn't have the relic
    if (!playerRelicIds.includes(interaction.relicId)) return;
    
    // Skip if already triggered this run (for "once per run" interactions)
    // This check is now implicitly handled if effect adds to triggeredRelicInteractionIdsThisRun
    // and the interaction definition itself doesn't have a specific "once per run" flag.
    // For true "once per run", the triggerCondition itself should check a persistent GameState flag or this list.
    // For now, we assume the effect logs it.
    
    if (newState.runData.triggeredRelicInteractionIdsThisRun?.includes(interaction.id)) return;
    
    // Skip if on cooldown
    if (interaction.cooldown && newState.relicInteractionCooldowns?.[interaction.id] > 0) return;

    // Check required game state flags
    if (interaction.requiredGameStateFlags) {
      const hasAllFlags = interaction.requiredGameStateFlags.every(flag => newState.activeGameStateFlags?.includes(flag));
      if (!hasAllFlags) return;
    }
    
    // Check trigger condition against the current state
    if (!interaction.triggerCondition(newState)) return;
    
    if (Math.random() <= interaction.triggerChance) {
      console.log(`Triggering interaction: ${interaction.name}`);
      
      // The effect function itself should handle modifying newState and adding to event log, etc.
      // We pass a reference to the specific interaction to the effect if it needs its own properties (like setsGameStateFlags).
      // However, the current RelicInteraction interface effect signature is (state: GameState) => GameState.
      // For simplicity, we'll make the effect responsible for its own logging/flag setting based on its definition.
      // The effect should now take the interaction definition to access its specific flags/lore to set.
      // Modifying interface for effect: effect: (state: GameState, interaction: RelicInteraction) => GameState;
      // For now, we'll keep the effect simple and do the common logic here.
      
      newState = interaction.effect(newState); // The effect function modifies and returns the state
      
      // Mark as triggered this run
      newState.runData.triggeredRelicInteractionIdsThisRun.push(interaction.id);
      
      // Set cooldown if applicable
      if (interaction.cooldown) {
        newState.relicInteractionCooldowns[interaction.id] = interaction.cooldown;
      }

      // Set any game state flags
      if (interaction.setsGameStateFlags) {
        interaction.setsGameStateFlags.forEach(flag => {
          if (!newState.activeGameStateFlags.includes(flag)) {
            newState.activeGameStateFlags.push(flag);
          }
        });
      }

      // Unlock lore entry
      if (interaction.unlocksLoreEntryId) {
        if (!newState.discoveredLoreIds.includes(interaction.unlocksLoreEntryId)) {
          newState.discoveredLoreIds.push(interaction.unlocksLoreEntryId);
          // Consider adding a player message about new lore: 
          // newState.playerMessages.push(`New lore discovered: ${interaction.unlocksLoreEntryId}!`);
        }
      }
      
      // Add to event log
      newState.eventLog.push({
        type: 'RELIC_INTERACTION',
        name: interaction.name,
        description: interaction.description,
        timestamp: Date.now()
      });
    }
  });
  
  return newState;
};

// Check if a hidden character should be unlocked
export const checkHiddenCharacterUnlocks = (state: GameState): GameState => {
  let newState = { ...state };
  if (!newState.unlockedCharacters) newState.unlockedCharacters = [];
  if (!newState.relics) newState.relics = []; 
  if (!newState.runData) newState.runData = { triggeredRelicInteractionIdsThisRun: [], completedUniqueEventIds: [] };
  if (!newState.runData.completedUniqueEventIds) newState.runData.completedUniqueEventIds = [];
  if (!newState.activeGameStateFlags) newState.activeGameStateFlags = [];
  if (!newState.playerMessages) newState.playerMessages = []; // Ensure playerMessages exists

  hiddenCharacters.forEach(characterUnlock => {
    if (newState.unlockedCharacters.some(char => char.id === characterUnlock.characterId)) return;
    // Prevent re-triggering unlock event if already processed (e.g. if it was set as currentEvent but player navigated away)
    if (newState.runData.completedUniqueEventIds?.includes(characterUnlock.unlockSequenceEventId)) return;

    const hasAllRelics = characterUnlock.requiredRelics.every(relicId => 
      newState.relics.some(relic => relic.id === relicId)
    );
    if (!hasAllRelics) return;
    
    const hasCompletedEvents = characterUnlock.requiredEvents.every(eventId => 
      newState.runData.completedUniqueEventIds?.includes(eventId)
    );
    if (!hasCompletedEvents) return;

    if (characterUnlock.requiredGameStateFlags) {
      const hasAllFlags = characterUnlock.requiredGameStateFlags.every(flag => newState.activeGameStateFlags?.includes(flag));
      if (!hasAllFlags) return;
    }
    
    // All conditions met
    console.log(`Conditions met for ${characterUnlock.characterName}. Unlock sequence event: ${characterUnlock.unlockSequenceEventId}`);

    if (newState.currentEvent) {
      console.log(`Unlock for ${characterUnlock.characterName} is pending as another event is active: ${newState.currentEvent.title}`);
    } else {
      const unlockEvent = gameEvents.find((event: GameEvent) => event.id === characterUnlock.unlockSequenceEventId);
      if (unlockEvent) {
        newState.currentEvent = unlockEvent;
        newState.playerMessages.push(`A new path opens... The story of ${characterUnlock.characterName} begins to unfold!`);
        newState.runData.completedUniqueEventIds.push(characterUnlock.unlockSequenceEventId);
        console.log(`Set currentEvent to: ${unlockEvent.title} for ${characterUnlock.characterName} unlock.`);
      } else {
        console.error(`HiddenCharacterUnlock: Event with ID "${characterUnlock.unlockSequenceEventId}" not found for ${characterUnlock.characterName}.`);
      }
    }
  });
  
  return newState;
};

// Reduce cooldowns at the end of each floor
export const reduceRelicInteractionCooldowns = (state: GameState): GameState => {
  let newState = { ...state };
  if (!newState.relicInteractionCooldowns) return newState; // Already initialized in checkRelicInteractions
  
  Object.keys(newState.relicInteractionCooldowns).forEach(interactionId => {
    if (newState.relicInteractionCooldowns![interactionId] > 0) {
      newState.relicInteractionCooldowns![interactionId]--;
    }
    // Remove cooldown entry if it reaches 0 to keep the object clean
    if (newState.relicInteractionCooldowns![interactionId] === 0) {
      delete newState.relicInteractionCooldowns![interactionId];
    }
  });
  return newState;
};

// Main function to process all relic-related systems
// This should be called at appropriate points, e.g., after combat, after room choice, on new floor.
export const processRelicSystems = (state: GameState): GameState => {
  let newState = state;
  newState = checkRelicInteractions(newState);
  newState = checkHiddenCharacterUnlocks(newState); 
  // reduceRelicInteractionCooldowns would be called separately, e.g., on floor transition.
  return newState;
}; 