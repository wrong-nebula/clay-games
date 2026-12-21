import { CardType } from '../core/types';
import type { Card } from '../core/types';

export const getCardArtPath = (card: Card) => {
  if (card.imageUrl) return card.imageUrl;

  switch (card.type) {
    case CardType.ATTACK:
      return '/clay-games/prison-break-roguelite/assets/images/cards/attack.webp';
    case CardType.SKILL:
      return '/clay-games/prison-break-roguelite/assets/images/cards/skill.webp';
    case CardType.POWER:
      return '/clay-games/prison-break-roguelite/assets/images/cards/power.webp';
    default:
      return '/clay-games/prison-break-roguelite/assets/images/cards/defend.webp';
  }
};

export const statusEffectIcons = {
  strength: '/clay-games/prison-break-roguelite/assets/images/effects/strength_up.webp',
  dexterity: '/clay-games/prison-break-roguelite/assets/images/ui/icons/dexterity.webp',
  weak: '/clay-games/prison-break-roguelite/assets/images/effects/weak.webp',
  vulnerable: '/clay-games/prison-break-roguelite/assets/images/effects/vulnerable.webp',
  bleed: '/clay-games/prison-break-roguelite/assets/images/effects/attack_2.webp',
  poison: '/clay-games/prison-break-roguelite/assets/images/effects/poison.webp',
  energyNextTurn: '/clay-games/prison-break-roguelite/assets/images/ui/icons/energy.webp',
};

export const encounterIcons = {
  BATTLE: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_battle.webp',
  ELITE: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_boss.webp',
  EVENT: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_event.webp',
  SHOP: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_shop.webp',
  TREASURE: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_treasure.webp',
  BOSS: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_boss.webp',
  REST: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_rest.webp',
};

export const routeIcons = {
  forward: '/clay-games/prison-break-roguelite/assets/images/ui/icons/route_forward.webp',
  side: '/clay-games/prison-break-roguelite/assets/images/ui/icons/route_side.webp',
  setup: '/clay-games/prison-break-roguelite/assets/images/ui/icons/route_setup.webp',
  boss: '/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_boss.webp',
};

export const floorBackgrounds: Record<number, string> = {
  1: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_hallway.webp',
  2: '/clay-games/prison-break-roguelite/assets/images/backgrounds/warden_office.webp',
  3: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_yard.webp',
  4: '/clay-games/prison-break-roguelite/assets/images/backgrounds/escape_tunnel.webp',
};

export const roomBackgrounds: Record<string, string> = {
  'Laundry Intake Tunnel': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_laundry_service_tunnel.webp',
  'Chapel During Count': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_chapel_solitary_wing.webp',
  'Solitary Access Row': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_chapel_solitary_wing.webp',
  'Evidence Processing': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_evidence_processing.webp',
  'Visitation Booths': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_visitation_hearing_room.webp',
  'Disciplinary Hearing Room': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_visitation_hearing_room.webp',
  'Kennel Run': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_kennel_run.webp',
  'Drainage Culvert': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_drainage_culvert.webp',
  'Radio Dead Zone': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_kennel_run.webp',
  'Roadblock Assembly': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_roadblock_assembly.webp',
  'Storm Drain Outflow': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_drainage_culvert.webp',
  'Media Perimeter': '/clay-games/prison-break-roguelite/assets/images/backgrounds/room_media_perimeter.webp',
};

export const getRoomBackgroundPath = (roomName?: string) => {
  if (!roomName) return undefined;
  return roomBackgrounds[roomName];
};

export const phaseBackgrounds = {
  intro: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_cell.webp',
  roomChoice: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_map.webp',
  shop: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_shop.webp',
  rest: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_cells.webp',
  treasure: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_treasure.webp',
  rewards: '/clay-games/prison-break-roguelite/assets/images/backgrounds/prison_treasure.webp',
};
