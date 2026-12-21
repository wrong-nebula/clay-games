import { v4 as uuidv4 } from 'uuid';
import type { Relic, GameState } from '../core/types';
import { CardRarity } from '../core/types';

// Relic trigger types for when effects should activate
export enum RelicTrigger {
  COMBAT_START = 'COMBAT_START',
  TURN_START = 'TURN_START',
  TURN_END = 'TURN_END',
  ON_ATTACK = 'ON_ATTACK',
  ON_DAMAGE_TAKEN = 'ON_DAMAGE_TAKEN',
  ON_CARD_PLAY = 'ON_CARD_PLAY',
  ON_ENEMY_DEFEAT = 'ON_ENEMY_DEFEAT',
  ON_ELITE_DEFEAT = 'ON_ELITE_DEFEAT',
  ON_FLOOR_ENTER = 'ON_FLOOR_ENTER',
  ON_SHOP_ENTER = 'ON_SHOP_ENTER',
  ON_EVENT_ENTER = 'ON_EVENT_ENTER',
  ON_LOW_HEALTH = 'ON_LOW_HEALTH',
  PASSIVE = 'PASSIVE',
}

// Extended relic interface with trigger information
export interface ExtendedRelic extends Relic {
  trigger: RelicTrigger;
  triggerChance?: number; // For probabilistic effects (0-1)
  cooldown?: number; // Cooldown in turns/rooms
  usesPerFloor?: number; // Limited uses per floor
  metadata?: {
    characterUnlock?: string;
    loreHint?: string;
    specialInteraction?: string;
  };
}

// Helper function to apply relic effects
export const applyRelicEffect = (
  relic: ExtendedRelic,
  state: GameState,
  trigger: RelicTrigger
): { state: GameState; message?: string } => {
  // Check if relic trigger matches
  if (relic.trigger !== trigger && relic.trigger !== RelicTrigger.PASSIVE) {
    return { state };
  }

  // Check cooldown
  if (relic.cooldown && state.relicInteractionCooldowns[relic.id] > 0) {
    return { state };
  }

  // Check uses per floor
  if (relic.usesPerFloor !== undefined) {
    const usesKey = `${relic.id}_uses`;
    const currentUses = (state.relicInteractionFlags[usesKey] as number) || 0;
    if (currentUses >= relic.usesPerFloor) {
      return { state };
    }
  }

  // Check trigger chance for probabilistic effects
  if (relic.triggerChance !== undefined && Math.random() > relic.triggerChance) {
    return { state };
  }

  // Apply the effect
  const result = relic.effect(state);
  return { state: result, message: `${relic.name} activated!` };
};

// Process all relics for a given trigger
export const processRelicTriggers = (
  state: GameState,
  trigger: RelicTrigger
): { state: GameState; messages: string[] } => {
  let currentState = state;
  const messages: string[] = [];

  for (const relic of state.relics) {
    const extendedRelic = relic as ExtendedRelic;
    if (extendedRelic.trigger === trigger || extendedRelic.trigger === RelicTrigger.PASSIVE) {
      const result = applyRelicEffect(extendedRelic, currentState, trigger);
      currentState = result.state;
      if (result.message) {
        messages.push(result.message);
      }
    }
  }

  return { state: currentState, messages };
};

// ============================================
// COMMON RELICS
// ============================================

export const skeletonKey: ExtendedRelic = {
  id: 'skeleton_key',
  name: 'Skeleton Key',
  description: 'Crude lockpick that occasionally works. 10% chance to find extra gold after combat.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.ON_ENEMY_DEFEAT,
  triggerChance: 0.1,
  effect: (state: GameState) => {
    const bonusGold = Math.floor(Math.random() * 15) + 5;
    return {
      ...state,
      gold: state.gold + bonusGold,
      playerMessages: [...state.playerMessages, `Skeleton Key found ${bonusGold} hidden gold!`]
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/skeleton_key.webp',
};

export const contrabandMap: ExtendedRelic = {
  id: 'contraband_map',
  name: 'Contraband Map',
  description: 'Partial map of the prison. See room types before entering.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.PASSIVE,
  effect: (state: GameState) => {
    // This is handled by UI logic - reveals room types on map
    return state;
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/contraband_map.webp',
  metadata: {
    loreHint: 'Smuggled from a former guard who knew too much.'
  }
};

export const luckyCoin: ExtendedRelic = {
  id: 'lucky_coin',
  name: 'Lucky Coin',
  description: 'Prisoner\'s lucky charm. Gain 1 extra gold after each combat.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.ON_ENEMY_DEFEAT,
  effect: (state: GameState) => {
    return {
      ...state,
      gold: state.gold + 1
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/lucky_coin.webp',
};

export const smuggledRations: ExtendedRelic = {
  id: 'smuggled_rations',
  name: 'Smuggled Rations',
  description: 'Extra food for emergencies. Heal 3 HP at the start of each floor.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.ON_FLOOR_ENTER,
  effect: (state: GameState) => {
    const newHealth = Math.min(
      state.currentCharacter.stats.maxHealth,
      state.currentCharacter.stats.currentHealth + 3
    );
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          currentHealth: newHealth
        }
      },
      playerMessages: [...state.playerMessages, 'Smuggled Rations restored 3 HP!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/smuggled_rations.webp',
};

export const sharpenedSpoon: ExtendedRelic = {
  id: 'sharpened_spoon',
  name: 'Sharpened Spoon',
  description: 'Classic prison tool/weapon. Your first Attack each combat deals 3 additional damage.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    // Set a flag that will be consumed by first attack
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        sharpened_spoon_active: true
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/sharpened_spoon.webp',
};

// ============================================
// UNCOMMON RELICS
// ============================================

export const lockpickSet: ExtendedRelic = {
  id: 'lockpick_set',
  name: 'Lockpick Set',
  description: 'Start each combat with 1 additional energy.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          energy: state.currentCharacter.stats.energy + 1
        }
      },
      playerMessages: [...state.playerMessages, 'Lockpick Set grants +1 Energy!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/lockpick_set.webp',
};

export const stolenKevlar: ExtendedRelic = {
  id: 'stolen_kevlar',
  name: 'Stolen Kevlar',
  description: 'Start each combat with 5 Block.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          block: state.currentCharacter.stats.block + 5
        }
      },
      playerMessages: [...state.playerMessages, 'Stolen Kevlar grants 5 Block!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/stolen_kevlar.webp',
};

export const guardSchedule: ExtendedRelic = {
  id: 'guard_schedule',
  name: 'Guard Schedule',
  description: 'Information on guard rotations. 15% chance to bypass combat with a "Guard Blind Spot" event.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.ON_EVENT_ENTER,
  triggerChance: 0.15,
  effect: (state: GameState) => {
    // This triggers a special event allowing combat bypass
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'guard_blind_spot_available'],
      playerMessages: [...state.playerMessages, 'Guard Schedule reveals a blind spot in patrols!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/guard_schedule.webp',
  metadata: {
    loreHint: 'Contains personal notes hinting at corruption in prison administration.',
    specialInteraction: 'guard_blind_spot'
  }
};

export const makeshiftRadio: ExtendedRelic = {
  id: 'makeshift_radio',
  name: 'Makeshift Radio',
  description: 'Cobbled-together communication device. 10% chance when entering a new floor to reveal a hidden treasure room.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.ON_FLOOR_ENTER,
  triggerChance: 0.1,
  effect: (state: GameState) => {
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'hidden_treasure_revealed'],
      playerMessages: [...state.playerMessages, 'Radio intercept reveals a hidden treasure room!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/makeshift_radio.webp',
  metadata: {
    loreHint: 'Occasionally picks up transmissions from "The Hacker," a potential hidden character.',
    characterUnlock: 'hacker',
    specialInteraction: 'hacker_transmission'
  }
};

export const medicalSupplies: ExtendedRelic = {
  id: 'medical_supplies',
  name: 'Medical Supplies',
  description: 'Stolen infirmary supplies. 20% chance when HP drops below 25% to trigger emergency healing for 10 HP.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.ON_DAMAGE_TAKEN,
  triggerChance: 0.2,
  effect: (state: GameState) => {
    const healthPercent = state.currentCharacter.stats.currentHealth / state.currentCharacter.stats.maxHealth;
    if (healthPercent < 0.25) {
      const newHealth = Math.min(
        state.currentCharacter.stats.maxHealth,
        state.currentCharacter.stats.currentHealth + 10
      );
      return {
        ...state,
        currentCharacter: {
          ...state.currentCharacter,
          stats: {
            ...state.currentCharacter.stats,
            currentHealth: newHealth
          }
        },
        playerMessages: [...state.playerMessages, 'Medical Supplies triggered emergency healing for 10 HP!']
      };
    }
    return state;
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/medical_supplies.webp',
  metadata: {
    loreHint: 'Contains experimental medicine labels hinting at unethical experiments.'
  }
};

export const concealedBlade: ExtendedRelic = {
  id: 'concealed_blade',
  name: 'Concealed Blade',
  description: 'Hidden weapon for emergencies. 5% chance at start of combat to instantly defeat a non-elite enemy.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.COMBAT_START,
  triggerChance: 0.05,
  effect: (state: GameState) => {
    // Mark for instant kill of first non-elite enemy
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        concealed_blade_strike: true
      },
      playerMessages: [...state.playerMessages, 'Concealed Blade is ready for a lethal strike!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/concealed_blade.webp',
  metadata: {
    loreHint: 'Has initials carved into the handle that connect to prison lore.'
  }
};

export const wardensKeycard: ExtendedRelic = {
  id: 'wardens_keycard',
  name: 'Warden\'s Keycard',
  description: 'Copied access card. 15% chance when encountering a locked door event to access a special room.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.ON_EVENT_ENTER,
  triggerChance: 0.15,
  effect: (state: GameState) => {
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'keycard_access_available'],
      playerMessages: [...state.playerMessages, 'Warden\'s Keycard grants access to restricted areas!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/wardens_keycard.webp',
  metadata: {
    loreHint: 'The keycard has access codes hinting at a secret facility beneath the prison.'
  }
};

export const contrabandRadio: ExtendedRelic = {
  id: 'contraband_radio',
  name: 'Contraband Radio',
  description: 'At the start of each combat, draw 1 additional card.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    // This will be handled by combat initialization to draw an extra card
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        extra_draw_on_combat_start: (state.relicInteractionFlags.extra_draw_on_combat_start as number || 0) + 1
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/contraband_radio.webp',
};

// ============================================
// RARE RELICS
// ============================================

export const wardensKey: ExtendedRelic = {
  id: 'wardens_key',
  name: 'Warden\'s Key',
  description: 'Whenever you defeat an Elite enemy, heal 15 HP.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.ON_ELITE_DEFEAT,
  effect: (state: GameState) => {
    const newHealth = Math.min(
      state.currentCharacter.stats.maxHealth,
      state.currentCharacter.stats.currentHealth + 15
    );
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          currentHealth: newHealth
        }
      },
      playerMessages: [...state.playerMessages, 'Warden\'s Key restored 15 HP!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/wardens_key.webp',
};

export const prisonShank: ExtendedRelic = {
  id: 'prison_shank',
  name: 'Prison Shank',
  description: 'Your first Attack each combat deals 3 additional damage.',
  rarity: CardRarity.COMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        prison_shank_active: true,
        prison_shank_bonus: 3
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/prison_shank.webp',
};

export const guardsBadge: ExtendedRelic = {
  id: 'guards_badge',
  name: 'Guard\'s Badge',
  description: 'Shops have 20% discounted prices.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.ON_SHOP_ENTER,
  effect: (state: GameState) => {
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        shop_discount: 0.2
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/guards_badge.webp',
};

export const escapeMap: ExtendedRelic = {
  id: 'escape_map',
  name: 'Escape Map',
  description: 'You can see which encounters are coming on adjacent nodes.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.PASSIVE,
  effect: (state: GameState) => {
    // Handled by map UI to reveal encounter types
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'map_reveal_adjacent']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/escape_map.webp',
};

export const prisonBlueprint: ExtendedRelic = {
  id: 'prison_blueprint',
  name: 'Prison Blueprint',
  description: 'Complete layout of the prison. Reveals secret passages on each floor.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.ON_FLOOR_ENTER,
  effect: (state: GameState) => {
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'architect_passage_available'],
      playerMessages: [...state.playerMessages, 'Prison Blueprint reveals a hidden passage!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/prison_blueprint.webp',
  metadata: {
    loreHint: 'Contains architect\'s notes about secret passages.',
    characterUnlock: 'architect',
    specialInteraction: 'secret_passage_discovery'
  }
};

export const reinforcedShanks: ExtendedRelic = {
  id: 'reinforced_shanks',
  name: 'Reinforced Shanks',
  description: 'High-quality shivs. Deal 2 additional damage with all Attack cards.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.ON_ATTACK,
  effect: (state: GameState) => {
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        attack_damage_bonus: (state.relicInteractionFlags.attack_damage_bonus as number || 0) + 2
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/reinforced_shanks.webp',
};

export const securityOverride: ExtendedRelic = {
  id: 'security_override',
  name: 'Security Override',
  description: 'Sophisticated contraband tech. Once per floor, bypass a security system for bonus rewards.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.ON_EVENT_ENTER,
  usesPerFloor: 1,
  effect: (state: GameState) => {
    const usesKey = 'security_override_uses';
    const currentUses = (state.relicInteractionFlags[usesKey] as number) || 0;
    
    return {
      ...state,
      activeGameStateFlags: [...state.activeGameStateFlags, 'security_bypass_available'],
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        [usesKey]: currentUses + 1
      },
      playerMessages: [...state.playerMessages, 'Security Override activates!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/security_override.webp',
  metadata: {
    characterUnlock: 'hacker',
    specialInteraction: 'encrypted_message_decoded'
  }
};

// ============================================
// ELITE RELICS
// ============================================

export const wardensLedger: ExtendedRelic = {
  id: 'wardens_ledger',
  name: 'Warden\'s Ledger',
  description: 'Sensitive information about prison operations. Gain 10 gold at the start of each floor.',
  rarity: CardRarity.ELITE,
  trigger: RelicTrigger.ON_FLOOR_ENTER,
  effect: (state: GameState) => {
    return {
      ...state,
      gold: state.gold + 10,
      playerMessages: [...state.playerMessages, 'Warden\'s Ledger reveals hidden funds: +10 gold!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/wardens_ledger.webp',
  metadata: {
    loreHint: 'Contains records of forbidden experiments in the prison.',
    characterUnlock: 'subject',
    specialInteraction: 'project_rebirth_discovery'
  }
};

export const outsideContact: ExtendedRelic = {
  id: 'outside_contact',
  name: 'Outside Contact',
  description: 'Communication with helpers outside. Once per floor, call for "External Support" for a powerful buff.',
  rarity: CardRarity.ELITE,
  trigger: RelicTrigger.COMBAT_START,
  usesPerFloor: 1,
  effect: (state: GameState) => {
    const usesKey = 'outside_contact_uses';
    const currentUses = (state.relicInteractionFlags[usesKey] as number) || 0;
    
    // Grant strength and block buff
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          block: state.currentCharacter.stats.block + 10
        },
        statusEffects: {
          ...state.currentCharacter.statusEffects,
          strength: (state.currentCharacter.statusEffects?.strength || 0) + 2
        }
      },
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        [usesKey]: currentUses + 1
      },
      playerMessages: [...state.playerMessages, 'Outside Contact provides support: +2 Strength, +10 Block!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/outside_contact.webp',
  metadata: {
    loreHint: 'The contact is revealed to be "The Infiltrator," a potential hidden character.',
    characterUnlock: 'infiltrator'
  }
};

export const experimentalSerum: ExtendedRelic = {
  id: 'experimental_serum',
  name: 'Experimental Serum',
  description: 'Volatile glowing liquid. At the start of combat, gain 3 Strength but take 5 damage.',
  rarity: CardRarity.ELITE,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => {
    const newHealth = Math.max(1, state.currentCharacter.stats.currentHealth - 5);
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          currentHealth: newHealth
        },
        statusEffects: {
          ...state.currentCharacter.statusEffects,
          strength: (state.currentCharacter.statusEffects?.strength || 0) + 3
        }
      },
      playerMessages: [...state.playerMessages, 'Experimental Serum: +3 Strength, -5 HP!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/experimental_serum.webp',
  metadata: {
    loreHint: 'Part of Project Rebirth experiments.',
    characterUnlock: 'subject',
    specialInteraction: 'project_rebirth_discovery'
  }
};

export const freedomAmulet: ExtendedRelic = {
  id: 'freedom_amulet',
  name: 'Freedom Amulet',
  description: 'Ancient amulet with strange carvings. Gain 1 energy whenever you play a Power card.',
  rarity: CardRarity.ELITE,
  trigger: RelicTrigger.ON_CARD_PLAY,
  effect: (state: GameState) => {
    // This effect is checked when a Power card is played
    return {
      ...state,
      currentCharacter: {
        ...state.currentCharacter,
        stats: {
          ...state.currentCharacter.stats,
          energy: state.currentCharacter.stats.energy + 1
        }
      },
      playerMessages: [...state.playerMessages, 'Freedom Amulet resonates: +1 Energy!']
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/freedom_amulet.webp',
  metadata: {
    loreHint: 'Grants foresight to its bearer.',
    characterUnlock: 'oracle',
    specialInteraction: 'ancient_ritual_completed'
  }
};

export const timekeeperArtifact: ExtendedRelic = {
  id: 'timekeeper_artifact',
  name: 'Timekeeper\'s Artifact',
  description: 'A strange device that helps you remember across timelines. Gain 25% more XP from all sources.',
  rarity: CardRarity.ELITE,
  trigger: RelicTrigger.PASSIVE,
  effect: (state: GameState) => {
    // XP bonus is handled by leveling system
    return {
      ...state,
      relicInteractionFlags: {
        ...state.relicInteractionFlags,
        xp_multiplier: 1.25
      }
    };
  },
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/timekeeper_artifact.webp',
  metadata: {
    loreHint: 'Given by the Timekeeper who exists outside the loop.'
  }
};

export const eliteMedallion: ExtendedRelic = {
  id: 'elite_medallion',
  name: 'Elite Medallion',
  description: 'Proof you chose the hard route. Start each combat with 1 Strength.',
  rarity: CardRarity.RARE,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => ({
    ...state,
    currentCharacter: {
      ...state.currentCharacter,
      statusEffects: {
        ...state.currentCharacter.statusEffects,
        strength: (state.currentCharacter.statusEffects?.strength || 0) + 1,
      },
    },
    playerMessages: [...state.playerMessages, 'Elite Medallion grants +1 Strength.'],
  }),
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/guards_badge.webp',
};

export const contrabandSatchel: ExtendedRelic = {
  id: 'contraband_satchel',
  name: 'Contraband Satchel',
  description: 'A stash of one-shot tools. Start combat with a random card upgraded in hand.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.COMBAT_START,
  effect: (state: GameState) => ({
    ...state,
    relicInteractionFlags: {
      ...state.relicInteractionFlags,
      satchel_upgrade_ready: true,
    },
    playerMessages: [...state.playerMessages, 'Contraband Satchel readies a quick upgrade.'],
  }),
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/contraband_map.webp',
};

export const safehouseKey: ExtendedRelic = {
  id: 'safehouse_key',
  name: 'Safehouse Key',
  description: 'Rest sites heal 5 more HP and shops are 10 gold cheaper for removals.',
  rarity: CardRarity.UNCOMMON,
  trigger: RelicTrigger.PASSIVE,
  effect: (state: GameState) => state,
  imageUrl: '/clay-games/prison-break-roguelite/assets/images/relics/skeleton_key.webp',
};

// ============================================
// EXPORT ALL RELICS
// ============================================

export const relics: ExtendedRelic[] = [
  // Common
  skeletonKey,
  contrabandMap,
  luckyCoin,
  smuggledRations,
  sharpenedSpoon,
  prisonShank,
  
  // Uncommon
  lockpickSet,
  stolenKevlar,
  guardSchedule,
  makeshiftRadio,
  medicalSupplies,
  concealedBlade,
  wardensKeycard,
  contrabandRadio,
  
  // Rare
  wardensKey,
  guardsBadge,
  escapeMap,
  prisonBlueprint,
  reinforcedShanks,
  securityOverride,
  eliteMedallion,
  
  // Elite
  wardensLedger,
  outsideContact,
  experimentalSerum,
  freedomAmulet,
  timekeeperArtifact,
  contrabandSatchel,
  safehouseKey,
];

// Export relics by rarity for shop/reward generation
export const commonRelics = relics.filter(r => r.rarity === CardRarity.COMMON);
export const uncommonRelics = relics.filter(r => r.rarity === CardRarity.UNCOMMON);
export const rareRelics = relics.filter(r => r.rarity === CardRarity.RARE);
export const eliteRelics = relics.filter(r => r.rarity === CardRarity.ELITE);

// Get a random relic by rarity
export const getRandomRelic = (rarity?: CardRarity): ExtendedRelic => {
  let pool = relics;
  if (rarity) {
    pool = relics.filter(r => r.rarity === rarity);
  }
  return pool[Math.floor(Math.random() * pool.length)];
};

// Get relics that can unlock characters
export const getCharacterUnlockRelics = (): ExtendedRelic[] => {
  return relics.filter(r => r.metadata?.characterUnlock);
};

// Check if player has relics needed for character unlock
export const hasRelicsForCharacterUnlock = (characterId: string, playerRelics: Relic[]): boolean => {
  const requiredRelics = relics.filter(r => r.metadata?.characterUnlock === characterId);
  return requiredRelics.every(required => 
    playerRelics.some(playerRelic => playerRelic.id === required.id)
  );
};
