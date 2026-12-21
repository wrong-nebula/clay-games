import React, { useMemo, useState } from 'react';
import { useGameStore } from '../../../game/state/gameStore';
import { allCards } from '../../../game/data/cards';
import { relics as allRelics } from '../../../game/data/relics';
import { getRandomConsumable } from '../../../game/data/consumables';
import { isCardAvailableForRewards } from '../../../game/state/unlockSystem';
import { getCardArtPath } from '../../../game/assets/artPaths';
import { createCardInstance, getBuildAwareCardOptions, getCardBuildTags, upgradeCard } from '../../../game/systems/cardOffering';
import type { Card, Consumable, Relic } from '../../../game/core/types';
import { CardRarity } from '../../../game/core/types';

interface PhaseViewProps {
  onComplete: () => void;
}

const createRunCard = createCardInstance;

const getRarityWeight = (rarity: CardRarity) => {
  switch (rarity) {
    case CardRarity.RARE:
      return 3;
    case CardRarity.UNCOMMON:
      return 2;
    case CardRarity.ELITE:
      return 4;
    case CardRarity.COMMON:
    default:
      return 1;
  }
};

const completeAndAdvance = (
  eventId: string,
  completeRoom: (eventIdToLog?: string) => void,
  advanceToNextRoom: () => void,
  onComplete: () => void,
) => {
  completeRoom(eventId);
  advanceToNextRoom();
  onComplete();
};

export const EventPhaseView: React.FC<PhaseViewProps> = ({ onComplete }) => {
  const {
    currentCharacter,
    currentFloor,
    selectedChoice,
    deck,
    gold: currentGold,
    relics,
    gainGold,
    spendGold,
    healCharacter,
    takeDamage,
    addCardToDeck,
    removeCardFromDeck,
    addRelic,
    addGameFlag,
    completeRoom,
    advanceToNextRoom,
  } = useGameStore();
  const [result, setResult] = useState<string | null>(null);

  const event = useMemo(() => {
    const floorLevel = currentFloor?.level || 1;
    const tags = selectedChoice?.narrativeContext || [];
    const gold = 12 + floorLevel * 8;
    const damage = 5 + floorLevel * 3;
    const heal = Math.max(6, Math.floor((currentCharacter?.stats.maxHealth || 60) * 0.18));
    const cardPool = allCards
      .filter(card => isCardAvailableForRewards(card))
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(card => card.rarity !== CardRarity.ELITE);
    const fallbackCardPool = allCards
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(card => card.rarity !== CardRarity.STARTER);
    const card = getBuildAwareCardOptions(cardPool.length > 0 ? cardPool : fallbackCardPool, deck, currentCharacter?.id, 1)[0]
      || fallbackCardPool[Math.floor(Math.random() * fallbackCardPool.length)];
    const relicPool = allRelics
      .filter(relic => floorLevel >= Math.min(3, getRarityWeight(relic.rarity)))
      .filter(relic => !relics.some(ownedRelic => ownedRelic.id === relic.id));
    const relic = relicPool[Math.floor(Math.random() * relicPool.length)] as Relic | undefined;
    const upgradeTarget = deck.find(card => !card.upgraded && !card.name.endsWith('+') && card.rarity !== CardRarity.STARTER)
      || deck.find(card => !card.upgraded && !card.name.endsWith('+'));
    const upgradedCard = upgradeTarget ? upgradeCard(upgradeTarget, 'event-upgrade') : undefined;
    const removeTarget = deck.find(card => card.rarity === CardRarity.STARTER) || deck[0];

    if (tags.some(tag => ['secret', 'blueprint', 'hidden_path', 'architect_clue'].includes(tag))) {
      return {
        title: 'Secret Passage',
        description: 'The Prison Blueprint was not just a map. Behind a false wall, you find the architect\'s maintenance shaft still marked with coded warnings.',
        options: [
          {
            id: 'event-architect-explore',
            title: 'Explore the hidden shaft',
            detail: `Gain ${gold + 15} gold and learn what the blueprint was hiding.`,
            resolve: () => {
              gainGold(gold + 15);
              addGameFlag('secret_passage_discovery', 'The hidden shaft confirms the blueprint was drawn by someone who knew the prison too well.');
              return `You crawl through the shaft and emerge ahead of the patrol route. The architect's notes finally make sense.`;
            },
          },
          {
            id: 'event-architect-cache',
            title: 'Search the architect\'s cache',
            detail: `Add ${card.name} to your deck and pocket the strange construction notes.`,
            resolve: () => {
              addCardToDeck(createRunCard(card, 'architect-passage'));
              addGameFlag('secret_passage_discovery', 'The hidden shaft confirms the blueprint was drawn by someone who knew the prison too well.');
              return `The cache holds a practical escape lesson: ${card.name}. More importantly, you know the secret passages are real.`;
            },
          },
          {
            id: 'event-architect-shortcut',
            title: 'Use it as a shortcut',
            detail: `Recover ${heal} HP while bypassing patrols.`,
            resolve: () => {
              healCharacter(heal);
              addGameFlag('secret_passage_discovery', 'The hidden shaft confirms the blueprint was drawn by someone who knew the prison too well.');
              return `The hidden route lets you breathe, patch up, and move without cameras. You recover ${heal} HP.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['mystical', 'ancient', 'ritual', 'oracle_clue'].includes(tag))) {
      return {
        title: 'Ancient Ritual Chamber',
        description: 'The Freedom Amulet burns cold in your hand. Beneath the prison floor, old stones form a circle around scratch marks from people who remembered previous escapes.',
        options: [
          {
            id: 'event-oracle-ritual',
            title: 'Complete the ritual',
            detail: `Take ${Math.max(1, Math.floor(damage / 2))} damage and gain ${gold + 20} gold from the old chamber.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 2)));
              gainGold(gold + 20);
              addGameFlag('ancient_ritual_completed', 'The chamber answers the amulet with a vision that feels older than the prison.');
              return `The ritual shows you flashes of failed timelines. It hurts, but the vision leaves a route no guard can see.`;
            },
          },
          {
            id: 'event-oracle-vision',
            title: 'Accept the vision',
            detail: `Add ${card.name} to your deck and hold onto the vision.`,
            resolve: () => {
              addCardToDeck(createRunCard(card, 'oracle-vision'));
              addGameFlag('ancient_ritual_completed', 'The chamber answers the amulet with a vision that feels older than the prison.');
              return `The vision condenses into a tactic you can use now: ${card.name}. Somewhere in the loop, the Oracle notices.`;
            },
          },
          {
            id: 'event-oracle-rest',
            title: 'Anchor yourself before leaving',
            detail: `Recover ${heal} HP before leaving the old chamber.`,
            resolve: () => {
              healCharacter(heal);
              addGameFlag('ancient_ritual_completed', 'The chamber answers the amulet with a vision that feels older than the prison.');
              return `You force your mind back into the present. The amulet quiets, and you recover ${heal} HP.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['hacker_clue', 'encrypted', 'radio', 'hacking'].includes(tag))) {
      return {
        title: 'Encrypted Message',
        description: 'The Makeshift Radio catches a rhythm hidden beneath the security network. With the Security Override in hand, the noise resolves into coordinates, passwords, and a name that keeps deleting itself.',
        options: [
          {
            id: 'event-hacker-decode',
            title: 'Decode the message',
            detail: `Gain ${gold + 10} gold and preserve part of the signal before it wipes itself.`,
            resolve: () => {
              gainGold(gold + 10);
              addGameFlag('encrypted_message_decoded', 'The decoded signal points to someone moving through the prison network.');
              return `The message is not from outside. It is from someone still inside, jumping between cameras and timelines. You copy the code before the system wipes it.`;
            },
          },
          {
            id: 'event-hacker-cache',
            title: 'Follow the coordinates to a cache',
            detail: `Add ${card.name} to your deck and preserve the coordinates.`,
            resolve: () => {
              addCardToDeck(createRunCard(card, 'hacker-signal'));
              addGameFlag('encrypted_message_decoded', 'The decoded signal points to someone moving through the prison network.');
              return `The coordinates lead to a tiny dead drop and a tactic labeled in clean code: ${card.name}.`;
            },
          },
          {
            id: 'event-hacker-loop',
            title: 'Loop the cameras before leaving',
            detail: `Recover ${heal} HP while the cameras stutter.`,
            resolve: () => {
              healCharacter(heal);
              addGameFlag('encrypted_message_decoded', 'The decoded signal points to someone moving through the prison network.');
              return `You loop the camera feed long enough to breathe. Somewhere in the network, the Hacker leaves one final line: RUN AGAIN.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['project_rebirth', 'subject_clue', 'experiments', 'serum'].includes(tag))) {
      return {
        title: 'Project Rebirth Lab',
        description: 'The Warden\'s Ledger turns the Experimental Serum from contraband into evidence. The numbered entries match scars, deaths, and repeated escape attempts. One file is still warm.',
        options: [
          {
            id: 'event-subject-discovery',
            title: 'Open the active file',
            detail: `Take ${Math.max(1, Math.floor(damage / 2))} damage and read the active file.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 2)));
              addGameFlag('project_rebirth_discovery', 'The active file names an experiment that should not still be alive.');
              return `The active file is not history. It is a person. The Subject remembers the loop because the prison made them remember.`;
            },
          },
          {
            id: 'event-subject-stabilize',
            title: 'Stabilize the serum notes',
            detail: `Add ${card.name} to your deck and preserve the lab notes.`,
            resolve: () => {
              addCardToDeck(createRunCard(card, 'project-rebirth'));
              addGameFlag('project_rebirth_discovery', 'The active file names an experiment that should not still be alive.');
              return `You translate enough lab shorthand to make it usable now: ${card.name}. The rest points toward the Subject.`;
            },
          },
          {
            id: 'event-subject-recover',
            title: 'Raid the recovery cabinet',
            detail: `Recover ${heal} HP and leave with more questions than answers.`,
            resolve: () => {
              healCharacter(heal);
              addGameFlag('project_rebirth_discovery', 'The active file names an experiment that should not still be alive.');
              return `The recovery cabinet buys you time, but the names in the ledger are harder to shake than the pain. You recover ${heal} HP.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['diversion', 'distraction', 'chaos', 'sabotage'].includes(tag))) {
      return {
        title: 'Diversion In Motion',
        description: 'Your diversion starts to ripple through the floor. Guards peel away from their posts, but the noise also attracts attention from places you cannot see.',
        options: [
          {
            id: 'event-diversion-forward',
            title: 'Jam the doors behind you',
            detail: `Take ${Math.max(1, Math.floor(damage / 2))} damage, but leave the guards sealed off from this route.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 2)));
              addGameFlag('doors_jammed', 'A diversion let you jam a security door and slow the prison response.');
              return `You slam the maintenance lock at the last second. The route advances, the pursuit falls behind a sealed door, and the scramble costs you ${Math.max(1, Math.floor(damage / 2))} HP.`;
            },
          },
          {
            id: 'event-diversion-side',
            title: 'Loot the abandoned post',
            detail: relic ? `Gain ${relic.name} from the abandoned guard post.` : `Gain ${gold} gold from the abandoned guard post.`,
            resolve: () => {
              if (relic) {
                addRelic(relic);
                return `The empty post has one thing worth taking: ${relic.name}. The diversion made the guards leave it behind.`;
              }
              gainGold(gold);
              return `The empty post has no relic, but you strip it for ${gold} gold before slipping sideways through the wing.`;
            },
          },
          {
            id: 'event-diversion-setup',
            title: 'Rewrite the alarm pattern',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name} while the guard board is confused.` : `Add ${card.name} to your deck as a setup payoff.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `You keep the guards chasing ghosts and use the timing to refine ${upgradeTarget.name} into ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'diversion'));
              return `You keep the guards chasing ghosts and pocket a useful tactic: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['information', 'planning', 'surveillance', 'technical', 'security'].includes(tag))) {
      return {
        title: 'Route Intelligence',
        description: 'The information you gathered turns the floor from a maze into a set of tradeoffs. You can exploit a known blind spot, chase a reward, or spend time making the next route safer.',
        options: [
          {
            id: 'event-intel-forward',
            title: 'Mark the real patrol gap',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name} using the route intelligence.` : `Gain ${gold} gold and advance with confidence.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `The patrol map shows exactly where your old tactic was sloppy. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              gainGold(gold);
              return `The map is accurate. You move forward and lift ${gold} gold from an unattended desk on the way.`;
            },
          },
          {
            id: 'event-intel-safe',
            title: 'Erase your trail from the log',
            detail: removeTarget ? `Remove ${removeTarget.name} from your deck.` : `Recover ${heal} HP on a safer side route.`,
            resolve: () => {
              if (removeTarget) {
                removeCardFromDeck(removeTarget.id);
                return `You use the admin terminal to erase a mistake from your route. ${removeTarget.name} leaves your deck.`;
              }
              healCharacter(heal);
              return `You wait out the patrol and recover ${heal} HP while the corridor clears.`;
            },
          },
          {
            id: 'event-intel-tool',
            title: 'Exploit a locked office',
            detail: `Add ${card.name} to your deck.`,
            resolve: () => {
              addCardToDeck(createRunCard(card, 'intel'));
              return `The office contains exactly the edge you hoped for: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['stealth', 'hiding', 'deception', 'disguise', 'alternative'].includes(tag))) {
      return {
        title: 'Quiet Passage',
        description: 'You are off the main route now. That lowers the immediate heat, but every detour risks losing time before the floor locks down.',
        options: [
          {
            id: 'event-stealth-wait',
            title: 'Disappear from the count',
            detail: removeTarget ? `Remove ${removeTarget.name} while the guards count the wrong cells.` : `Heal ${heal} HP, then continue sideways.`,
            resolve: () => {
              if (removeTarget) {
                removeCardFromDeck(removeTarget.id);
                return `The guards count the wrong body in the wrong bunk. You use the quiet to abandon ${removeTarget.name}.`;
              }
              healCharacter(heal);
              return `Patience pays off. You stay hidden long enough to recover ${heal} HP.`;
            },
          },
          {
            id: 'event-stealth-pickpocket',
            title: 'Lift keys from a passing guard',
            detail: `Gain ${gold} gold, but take ${Math.max(1, Math.floor(damage / 3))} damage if spotted.`,
            resolve: () => {
              gainGold(gold);
              takeDamage(Math.max(1, Math.floor(damage / 3)));
              return `You get the keys and contraband worth ${gold} gold, but a guard clips you during the escape.`;
            },
          },
          {
            id: 'event-stealth-cache',
            title: 'Open the blind-corner cache',
            detail: relic ? `Gain ${relic.name}.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (relic) {
                addRelic(relic);
                return `The blind corner hides more than cover. You find ${relic.name} wrapped in taped cloth.`;
              }
              addCardToDeck(createRunCard(card, 'stealth'));
              return `The blind corner hides a useful option: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['allies', 'prisoners', 'recruitment', 'cooperation'].includes(tag))) {
      return {
        title: 'People In The Walls',
        description: 'You are not the only one reading the chaos. Prisoners, orderlies, and scared staff all know pieces of the prison, but every favor creates a witness.',
        options: [
          {
            id: 'event-allies-favor',
            title: 'Call in a favor',
            detail: relic ? `Gain ${relic.name} from someone who owes you.` : `Gain ${gold} gold and a lead toward a side route.`,
            resolve: () => {
              if (relic) {
                addRelic(relic);
                return `Someone remembers you helped them. They press ${relic.name} into your hand and vanish before anyone can ask why.`;
              }
              gainGold(gold);
              return `Someone remembers you helped them. A whispered direction and ${gold} gold worth of contraband change your next route.`;
            },
          },
          {
            id: 'event-allies-cover',
            title: 'Let others draw attention',
            detail: `Take ${Math.max(1, Math.floor(damage / 2))} damage, but push forward.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 2)));
              return `The crowd surges at the right moment. You get through, but the crush costs you ${Math.max(1, Math.floor(damage / 2))} HP.`;
            },
          },
          {
            id: 'event-allies-teach',
            title: 'Learn a prison trick',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name} from an inmate's advice.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `A veteran inmate corrects your timing. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'allies'));
              return `A veteran inmate teaches you a trick that becomes ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['medical', 'supplies', 'preparation', 'recovery'].includes(tag))) {
      return {
        title: 'Improvised Triage',
        description: 'The infirmary logic follows you: painkillers, staff routes, and emergency protocols can buy time if you decide how much to spend now.',
        options: [
          {
            id: 'event-medical-heal',
            title: 'Patch yourself properly',
            detail: `Recover ${heal + floorLevel} HP.`,
            resolve: () => {
              healCharacter(heal + floorLevel);
              return `You slow down long enough to patch the worst of it and recover ${heal + floorLevel} HP.`;
            },
          },
          {
            id: 'event-medical-cache',
            title: 'Sterilize one bad habit',
            detail: removeTarget ? `Remove ${removeTarget.name} from your deck.` : `Gain ${gold} gold worth of supplies.`,
            resolve: () => {
              if (removeTarget) {
                removeCardFromDeck(removeTarget.id);
                return `Under cold infirmary light, one bad habit is obvious. ${removeTarget.name} leaves your deck.`;
              }
              gainGold(gold);
              return `You ration the useful supplies. They are worth ${gold} gold to anyone desperate enough.`;
            },
          },
          {
            id: 'event-medical-tool',
            title: 'Improvise with surgical tools',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name}.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `The medical tools make your technique cleaner. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'medical'));
              return `The medical tools become an escape tactic: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['combat', 'direct', 'guards', 'ambush', 'risk'].includes(tag))) {
      return {
        title: 'Noise Has Consequences',
        description: 'Taking ground directly teaches you who responds first, how fast backup arrives, and where the prison is willing to spend force.',
        options: [
          {
            id: 'event-direct-press',
            title: 'Keep pressure on the guards',
            detail: `Take ${damage} damage, gain ${gold * 2} gold, and keep moving forward.`,
            resolve: () => {
              takeDamage(damage);
              gainGold(gold * 2);
              return `You hit hard and move before they regroup. The cost is ${damage} HP, but you strip ${gold * 2} gold worth of gear.`;
            },
          },
          {
            id: 'event-direct-barricade',
            title: 'Rip gear from the response team',
            detail: relic ? `Gain ${relic.name}, but take ${Math.max(1, Math.floor(damage / 2))} damage.` : `Recover ${heal} HP by buying time.`,
            resolve: () => {
              if (relic) {
                takeDamage(Math.max(1, Math.floor(damage / 2)));
                addRelic(relic);
                return `You take a hit getting close, but the response team drops ${relic.name}.`;
              }
              healCharacter(heal);
              return `A vending machine, a chair, and a jammed door buy enough time to recover ${heal} HP.`;
            },
          },
          {
            id: 'event-direct-technique',
            title: 'Turn the fight into technique',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name}.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `You learn from the fight in real time. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'direct'));
              return `You learn from the fight. ${card.name} becomes part of your escape kit.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['animals', 'tracking', 'crowd', 'media', 'outside help', 'communication'].includes(tag))) {
      return {
        title: tags.some(tag => ['animals', 'tracking'].includes(tag)) ? 'Scent And Pursuit' : 'Eyes On The Outside',
        description: tags.some(tag => ['animals', 'tracking'].includes(tag))
          ? 'This route is not just about guards anymore. Dogs, tracks, noise, and scent can either expose you or mislead everyone behind you.'
          : 'The outside world is close enough to touch now. Phones, cameras, crowds, and emergency chatter can hide you or turn the prison response in the wrong direction.',
        options: [
          {
            id: 'event-pursuit-misdirect',
            title: tags.some(tag => ['animals', 'tracking'].includes(tag)) ? 'Lay a false scent trail' : 'Plant the wrong public story',
            detail: `Take ${Math.max(1, Math.floor(damage / 3))} damage, but slow the next response.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 3)));
              addGameFlag('doors_jammed', 'A false trail slows the next response team.');
              return tags.some(tag => ['animals', 'tracking'].includes(tag))
                ? `You cut yourself on the fence line but leave the dogs chasing the wrong scent. The next response arrives sloppy.`
                : `You leak the wrong story into the noise. The response bends toward a false sighting while you move elsewhere.`;
            },
          },
          {
            id: 'event-pursuit-vanish',
            title: tags.some(tag => ['animals', 'tracking'].includes(tag)) ? 'Go silent until the trail cools' : 'Blend into the moving crowd',
            detail: `Recover ${heal} HP and continue by a side route.`,
            resolve: () => {
              healCharacter(heal);
              return tags.some(tag => ['animals', 'tracking'].includes(tag))
                ? `You wait in filthy water until the trail cools and recover ${heal} HP before moving.`
                : `You borrow the crowd's motion and breathe for the first time in minutes, recovering ${heal} HP.`;
            },
          },
          {
            id: 'event-pursuit-proof',
            title: 'Turn the chase into proof',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name}.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `The chase teaches you what panic hides. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'pursuit-route'));
              return `The chase teaches you a practical lesson: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['vehicles', 'transport', 'air', 'theft'].includes(tag))) {
      return {
        title: 'Vehicle Route',
        description: 'Engines mean speed, but speed creates witnesses. Every vehicle route asks whether you want a clean exit, a loud exit, or a better machine for the next stretch.',
        options: [
          {
            id: 'event-vehicle-hotwire',
            title: 'Hotwire the cleanest vehicle',
            detail: relic ? `Gain ${relic.name} from the vehicle kit.` : `Gain ${gold} gold in fuel, tools, and supplies.`,
            resolve: () => {
              if (relic) {
                addRelic(relic);
                return `The vehicle kit has one thing that matters more than the engine: ${relic.name}.`;
              }
              gainGold(gold);
              return `You cannot keep the vehicle, but you strip ${gold} gold worth of fuel, tools, and supplies.`;
            },
          },
          {
            id: 'event-vehicle-decoy',
            title: 'Send a decoy route screaming away',
            detail: `Take ${Math.max(1, Math.floor(damage / 2))} damage, but confuse the next pursuit.`,
            resolve: () => {
              takeDamage(Math.max(1, Math.floor(damage / 2)));
              addGameFlag('doors_jammed', 'A vehicle decoy scatters the next response.');
              return `The decoy roars away under gunfire. You are clipped for ${Math.max(1, Math.floor(damage / 2))} HP, but the pursuit splits wrong.`;
            },
          },
          {
            id: 'event-vehicle-map',
            title: 'Study the outbound routes',
            detail: removeTarget ? `Remove ${removeTarget.name} from your deck.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (removeTarget) {
                removeCardFromDeck(removeTarget.id);
                return `The route map makes one old habit useless. ${removeTarget.name} leaves your deck.`;
              }
              addCardToDeck(createRunCard(card, 'vehicle-route'));
              return `The outbound route teaches you a cleaner tactic: ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['trade', 'gold_cost', 'hp_cost', 'upgrade', 'remove', 'deck_fix', 'broker', 'workshop'].includes(tag))) {
      const upgradeCost = 22 + floorLevel * 8;
      const relicCost = 34 + floorLevel * 10;
      const hpCost = Math.max(4, Math.floor(damage * 0.75));
      return {
        title: tags.includes('broker') ? 'Contraband Broker' : tags.includes('workshop') ? 'Inmate Workshop' : 'Costly Opportunity',
        description: selectedChoice?.flavorText || 'This space is not a free reward. It is a prison bargain: spend gold, blood, or a weak card now to leave with a sharper escape plan.',
        options: [
          {
            id: 'event-trade-upgrade',
            title: 'Pay for an upgrade',
            detail: upgradedCard
              ? `Spend ${upgradeCost} gold to upgrade ${upgradeTarget?.name}. You have ${currentGold} gold.`
              : `Spend ${Math.max(1, Math.floor(upgradeCost / 2))} gold for ${card.name}.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                if (!spendGold(upgradeCost)) {
                  return `The price is ${upgradeCost} gold. You do not have enough, and the trader turns away.`;
                }
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `You pay ${upgradeCost} gold and the trader refines ${upgradeTarget.name} into ${upgradedCard.name}.`;
              }
              const fallbackCost = Math.max(1, Math.floor(upgradeCost / 2));
              if (!spendGold(fallbackCost)) {
                return `The trader wants ${fallbackCost} gold. You leave empty-handed.`;
              }
              addCardToDeck(createRunCard(card, 'trade-card'));
              return `You spend ${fallbackCost} gold on a practical tactic: ${card.name}.`;
            },
          },
          {
            id: 'event-trade-risk-relic',
            title: relic ? 'Take the dangerous relic job' : 'Take the dangerous cash job',
            detail: relic
              ? `Take ${hpCost} damage to gain ${relic.name}.`
              : `Take ${hpCost} damage to gain ${gold * 2} gold.`,
            resolve: () => {
              takeDamage(hpCost);
              if (relic) {
                addRelic(relic);
                return `The job hurts. You lose ${hpCost} HP, but walk away with ${relic.name}.`;
              }
              gainGold(gold * 2);
              return `The job costs ${hpCost} HP, but you leave with ${gold * 2} gold in prison currency.`;
            },
          },
          {
            id: 'event-trade-cleanup',
            title: removeTarget ? 'Cut dead weight from the deck' : 'Buy a sealed cache',
            detail: removeTarget
              ? `Take ${Math.max(2, Math.floor(hpCost / 2))} damage to remove ${removeTarget.name}.`
              : relic
                ? `Spend ${relicCost} gold to gain ${relic.name}.`
                : `Gain ${card.name}.`,
            resolve: () => {
              if (removeTarget) {
                const cleanupCost = Math.max(2, Math.floor(hpCost / 2));
                takeDamage(cleanupCost);
                removeCardFromDeck(removeTarget.id);
                return `The cleanup is rough, costing ${cleanupCost} HP, but ${removeTarget.name} leaves your deck.`;
              }
              if (relic) {
                if (!spendGold(relicCost)) {
                  return `The sealed cache costs ${relicCost} gold. You cannot afford it yet.`;
                }
                addRelic(relic);
                return `You spend ${relicCost} gold and claim ${relic.name}.`;
              }
              addCardToDeck(createRunCard(card, 'trade-cache'));
              return `The cache contains ${card.name}.`;
            },
          },
        ],
      };
    }

    if (tags.some(tag => ['food', 'keys', 'weapons', 'tools', 'maintenance', 'kitchen', 'access', 'opportunity', 'practical', 'timing', 'patience', 'observation', 'shortcuts'].includes(tag))) {
      return {
        title: 'Service Route Problem',
        description: selectedChoice?.flavorText || 'This path is not a mysterious encounter so much as a practical prison problem: locked doors, noisy pipes, bad timing, and something useful just out of reach.',
        options: [
          {
            id: 'event-service-key',
            title: 'Make the route usable',
            detail: relic ? `Gain ${relic.name} from the service route.` : `Gain ${gold} gold in usable contraband.`,
            resolve: () => {
              if (relic) {
                addRelic(relic);
                return `You solve the route instead of just passing through it. ${relic.name} is the part worth keeping.`;
              }
              gainGold(gold);
              return `You solve the route instead of just passing through it, leaving with ${gold} gold worth of usable contraband.`;
            },
          },
          {
            id: 'event-service-lighten',
            title: 'Drop what slows you down',
            detail: removeTarget ? `Remove ${removeTarget.name} from your deck.` : `Recover ${heal} HP before moving on.`,
            resolve: () => {
              if (removeTarget) {
                removeCardFromDeck(removeTarget.id);
                return `The service route is too tight for dead weight. ${removeTarget.name} leaves your deck.`;
              }
              healCharacter(heal);
              return `You take the route slowly and recover ${heal} HP before moving on.`;
            },
          },
          {
            id: 'event-service-improvise',
            title: 'Turn the obstacle into technique',
            detail: upgradedCard ? `Upgrade ${upgradeTarget?.name}.` : `Add ${card.name} to your deck.`,
            resolve: () => {
              if (upgradeTarget && upgradedCard) {
                removeCardFromDeck(upgradeTarget.id);
                addCardToDeck(upgradedCard);
                return `The obstacle teaches you cleaner movement. ${upgradeTarget.name} becomes ${upgradedCard.name}.`;
              }
              addCardToDeck(createRunCard(card, 'service-route'));
              return `The obstacle teaches you a new tactic: ${card.name}.`;
            },
          },
        ],
      };
    }

    return {
      title: selectedChoice?.description || 'A Choice In The Dark',
      description: selectedChoice?.flavorText || 'A loose vent cover rattles beside a locked evidence room. You only have a moment before the next patrol turns the corner.',
      options: [
        {
          id: 'event-risk',
          title: 'Force the evidence room',
          detail: `Take ${damage} damage, gain ${gold * 2} gold.`,
          resolve: () => {
            takeDamage(damage);
            gainGold(gold * 2);
            return `You shoulder the door open, grab contraband worth ${gold * 2} gold, and limp away before the alarm spreads.`;
          },
        },
        {
          id: 'event-careful',
          title: 'Slip through the vent',
          detail: `Recover ${heal} HP and avoid the patrol.`,
          resolve: () => {
            healCharacter(heal);
            return `You squeeze through the vent and find a quiet maintenance alcove. The breather restores ${heal} HP.`;
          },
        },
        {
          id: 'event-tool',
          title: 'Search the guard locker',
          detail: `Add ${card.name} to your deck.`,
          resolve: () => {
            addCardToDeck(createRunCard(card, 'event'));
            return `Inside the locker you find a useful trick: ${card.name} joins your deck.`;
          },
        },
      ],
    };
  }, [currentCharacter?.id, currentCharacter?.stats.maxHealth, currentFloor?.level, currentGold, deck, relics, selectedChoice, gainGold, spendGold, healCharacter, takeDamage, addCardToDeck, removeCardFromDeck, addRelic, addGameFlag]);

  const handleResolve = (option: typeof event.options[number]) => {
    addGameFlag(`event_choice:${option.id}`);
    setResult(option.resolve());
    setTimeout(() => {
      completeAndAdvance(option.id, completeRoom, advanceToNextRoom, onComplete);
    }, 1200);
  };

  return (
    <div className="non-combat-view event-phase">
      <div className="phase-card">
        <div className="phase-kicker">Event</div>
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        {result ? (
          <div className="phase-result">{result}</div>
        ) : (
          <div className="phase-options">
            {event.options.map(option => (
              <button key={option.id} className="phase-option" onClick={() => handleResolve(option)}>
                <span>{option.title}</span>
                <small>{option.detail}</small>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ShopPhaseView: React.FC<PhaseViewProps> = ({ onComplete }) => {
  const {
    currentCharacter,
    currentFloor,
    deck,
    gold,
    relics,
    consumables,
    spendGold,
    addCardToDeck,
    removeCardFromDeck,
    upgradeDeckCard,
    increaseMaxHealth,
    addRelic,
    addConsumable,
    completeRoom,
    advanceToNextRoom,
  } = useGameStore();
  const [message, setMessage] = useState('Trade fast. The commissary window will not stay open.');
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);
  const [removalUsed, setRemovalUsed] = useState(false);

  const inventory = useMemo(() => {
    const floorLevel = currentFloor?.level || 1;
    const discountMultiplier = relics.some(relic => relic.id === 'guards_badge') ? 0.8 : 1;
    const cardPool = allCards
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(isCardAvailableForRewards)
      .filter(card => floorLevel >= getRarityWeight(card.rarity));
    const fallbackCardPool = allCards
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(isCardAvailableForRewards)
      .filter(card => card.rarity !== CardRarity.STARTER);
    const cards = getBuildAwareCardOptions(cardPool.length > 0 ? cardPool : fallbackCardPool, deck, currentCharacter?.id, 4).map(card => ({
      kind: 'card' as const,
      item: card,
      price: Math.ceil((35 + getRarityWeight(card.rarity) * 25 + floorLevel * 5) * discountMultiplier),
    }));
    const relicPool = allRelics
      .filter(relic => floorLevel >= Math.min(3, getRarityWeight(relic.rarity)))
      .filter(relic => !relics.some(ownedRelic => ownedRelic.id === relic.id));
    const relicsForSale = [...relicPool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 2)
      .map(relic => ({
        kind: 'relic' as const,
        item: relic,
        price: Math.ceil((90 + getRarityWeight(relic.rarity) * 45 + floorLevel * 10) * discountMultiplier),
      }));
    const consumablesForSale = consumables.length >= 3
      ? []
      : [getRandomConsumable(floorLevel)].map(consumable => ({
          kind: 'consumable' as const,
          item: consumable,
          price: Math.ceil((45 + floorLevel * 15) * discountMultiplier),
        }));
    return [...cards, ...relicsForSale, ...consumablesForSale];
  }, [currentCharacter?.id, currentFloor?.level, deck, relics, consumables.length]);

  const removalTargets = useMemo(() => (
    [...deck]
      .sort((a, b) => {
        if (a.rarity === CardRarity.STARTER && b.rarity !== CardRarity.STARTER) return -1;
        if (a.rarity !== CardRarity.STARTER && b.rarity === CardRarity.STARTER) return 1;
        return a.name.localeCompare(b.name);
      })
      .slice(0, 8)
  ), [deck]);

  const removalPrice = Math.max(75, 115 + (currentFloor?.level || 1) * 35 - (relics.some(relic => relic.id === 'safehouse_key') ? 10 : 0));
  const upgradePrice = 75 + (currentFloor?.level || 1) * 20;
  const trainingPrice = 95 + (currentFloor?.level || 1) * 25;
  const upgradeServiceTargets = useMemo(() => (
    deck
      .filter(card => !card.upgraded && !card.name.endsWith('+'))
      .slice(0, 6)
  ), [deck]);

  const handlePurchase = (entry: typeof inventory[number]) => {
    if (purchasedIds.includes(entry.item.id)) return;
    if (!spendGold(entry.price)) {
      setMessage("You count your gold twice. It still isn't enough.");
      return;
    }

    if (entry.kind === 'card') {
      addCardToDeck(createRunCard(entry.item, 'shop'));
    } else if (entry.kind === 'relic') {
      addRelic(entry.item as Relic);
    } else {
      addConsumable(entry.item as Consumable);
    }
    setPurchasedIds(prev => [...prev, entry.item.id]);
    setMessage(`${entry.item.name} is yours. Every edge matters.`);
  };

  const handleRemoveCard = (card: Card) => {
    if (removalUsed) {
      setMessage('The broker only risks one paper trail per visit.');
      return;
    }
    if (!spendGold(removalPrice)) {
      setMessage(`Deck cleanup costs ${removalPrice} gold. You do not have enough.`);
      return;
    }

    removeCardFromDeck(card.id);
    setRemovalUsed(true);
    setMessage(`${card.name} is erased from your route for ${removalPrice} gold.`);
  };

  const handleUpgradeService = (card: Card) => {
    if (!spendGold(upgradePrice)) {
      setMessage(`A clean upgrade costs ${upgradePrice} gold. You do not have enough.`);
      return;
    }
    const upgraded = upgradeDeckCard(card.id);
    setMessage(upgraded ? `${card.name} is upgraded behind the counter.` : 'The broker cannot find that card anymore.');
  };

  const handleTrainingService = () => {
    if (!spendGold(trainingPrice)) {
      setMessage(`Bodywork and favors cost ${trainingPrice} gold. You do not have enough.`);
      return;
    }
    increaseMaxHealth(5);
    setMessage('A back-room trainer toughens you up: +5 Max HP.');
  };

  const handleLeave = () => {
    completeAndAdvance('shop-visited', completeRoom, advanceToNextRoom, onComplete);
  };

  return (
    <div className="non-combat-view shop-phase">
      <div className="phase-card wide">
        <div className="phase-kicker">Black Market</div>
        <h2>Contraband Exchange</h2>
        <p>{message}</p>
        <div className="phase-resource">Gold: {gold}</div>
        <h3 className="phase-subtitle">Cards And Contraband</h3>
        <div className="phase-shop-grid">
          {inventory.map(entry => (
            <button
              key={`${entry.kind}-${entry.item.id}`}
              className="shop-item"
              disabled={purchasedIds.includes(entry.item.id)}
              onClick={() => handlePurchase(entry)}
            >
              <img
                className="shop-item-art"
                src={entry.kind === 'card' ? getCardArtPath(entry.item as Card) : (entry.item as Relic | Consumable).imageUrl}
                alt=""
                aria-hidden="true"
              />
              <span>{entry.item.name}</span>
              {entry.kind === 'card' && (
                <em>{getCardBuildTags(entry.item as Card).slice(0, 3).join(' / ') || 'flex'}</em>
              )}
              <small>{entry.item.description}</small>
              <strong>{purchasedIds.includes(entry.item.id) ? 'Purchased' : `${entry.price} gold`}</strong>
            </button>
          ))}
        </div>
        <h3 className="phase-subtitle">Expensive Deck Cleanup</h3>
        <p className="shop-service-copy">
          Pay {removalPrice} gold to permanently remove one card from this run's deck. Starter cards are shown first.
        </p>
        <div className="phase-shop-grid removal-grid">
          {removalTargets.map(card => (
            <button
              key={`remove-${card.id}`}
              className="shop-item compact removal-service"
              disabled={removalUsed}
              onClick={() => handleRemoveCard(card)}
            >
              <img className="shop-item-art small" src={getCardArtPath(card)} alt="" aria-hidden="true" />
              <span>Remove {card.name}</span>
              <em>{card.rarity}</em>
              <small>{card.description}</small>
              <strong>{removalUsed ? 'Service Used' : `${removalPrice} gold`}</strong>
            </button>
          ))}
        </div>
        <h3 className="phase-subtitle">Back-Room Services</h3>
        <div className="phase-shop-grid removal-grid">
          <button className="shop-item compact" onClick={handleTrainingService}>
            <span>Back-Room Training</span>
            <small>Gain +5 Max HP for this run.</small>
            <strong>{trainingPrice} gold</strong>
          </button>
          {upgradeServiceTargets.map(card => (
            <button
              key={`upgrade-service-${card.id}`}
              className="shop-item compact"
              onClick={() => handleUpgradeService(card)}
            >
              <img className="shop-item-art small" src={getCardArtPath(card)} alt="" aria-hidden="true" />
              <span>Upgrade {card.name}</span>
              <small>{card.description}</small>
              <strong>{upgradePrice} gold</strong>
            </button>
          ))}
        </div>
        <button className="game-button primary" onClick={handleLeave}>Leave Shop</button>
      </div>
    </div>
  );
};

export const RestPhaseView: React.FC<PhaseViewProps> = ({ onComplete }) => {
  const {
    currentCharacter,
    currentFloor,
    deck,
    healCharacter,
    increaseMaxHealth,
    removeCardFromDeck,
    addCardToDeck,
    completeRoom,
    advanceToNextRoom,
  } = useGameStore();
  const [message, setMessage] = useState<string | null>(null);
  const hasSafehouseKey = useGameStore.getState().relics.some(relic => relic.id === 'safehouse_key');
  const healAmount = Math.max(8, Math.floor(currentCharacter.stats.maxHealth * 0.3)) + (hasSafehouseKey ? 5 : 0);
  const upgradeTargets = deck.filter(card => !card.upgraded && !card.name.endsWith('+')).slice(0, 6);
  const transformTargets = deck.filter(card => card.rarity !== CardRarity.RARE && card.rarity !== CardRarity.ELITE).slice(0, 6);
  const duplicateTargets = deck.filter(card => card.rarity !== CardRarity.STARTER).slice(0, 6);

  const finish = (eventId: string) => {
    setTimeout(() => completeAndAdvance(eventId, completeRoom, advanceToNextRoom, onComplete), 1000);
  };

  const handleRest = () => {
    healCharacter(healAmount);
    setMessage(`You barricade the door and recover ${healAmount} HP.`);
    finish('rest-heal');
  };

  const handleUpgrade = (card: Card) => {
    const upgradedCard = upgradeCard(card, 'rest-upgrade');
    removeCardFromDeck(card.id);
    addCardToDeck(upgradedCard);
    setMessage(`${card.name} is upgraded into ${upgradedCard.name}.`);
    finish('rest-upgrade');
  };

  const handleTrain = () => {
    increaseMaxHealth(4 + (currentFloor?.level || 1));
    setMessage('Push-ups, bruised knuckles, one more breath when the alarms start.');
    finish('rest-train');
  };

  const handleTransform = (card: Card) => {
    const floorLevel = currentFloor?.level || 1;
    const transformPool = allCards
      .filter(candidate => isCardAvailableForRewards(candidate))
      .filter(candidate => !candidate.characterId || candidate.characterId === currentCharacter?.id)
      .filter(candidate => candidate.rarity !== CardRarity.STARTER)
      .filter(candidate => getRarityWeight(candidate.rarity) <= Math.max(2, floorLevel));
    const replacement = getBuildAwareCardOptions(transformPool, deck, currentCharacter?.id, 1)[0];
    if (!replacement) {
      setMessage('No clean swap presents itself. You keep the deck as-is.');
      return;
    }
    removeCardFromDeck(card.id);
    addCardToDeck(createRunCard(replacement, 'rest-transform'));
    setMessage(`${card.name} is traded away for ${replacement.name}.`);
    finish('rest-transform');
  };

  const handleDuplicate = (card: Card) => {
    addCardToDeck(createRunCard(card, 'rest-duplicate'));
    setMessage(`You hide a second copy of ${card.name} for the next break.`);
    finish('rest-duplicate');
  };

  return (
    <div className="non-combat-view rest-phase">
      <div className="phase-card wide">
        <div className="phase-kicker">Safe Cell</div>
        <h2>Catch Your Breath</h2>
        <p>Rest sites should force a useful choice: recover now, or invest in future turns.</p>
        <div className="phase-resource">
          HP: {currentCharacter.stats.currentHealth}/{currentCharacter.stats.maxHealth}
        </div>
        {message ? (
          <div className="phase-result">{message}</div>
        ) : (
          <>
            <div className="phase-options">
              <button className="phase-option" onClick={handleRest}>
                <span>Rest</span>
                <small>Recover {healAmount} HP.</small>
              </button>
              <button className="phase-option" onClick={handleTrain}>
                <span>Train</span>
                <small>Gain {4 + (currentFloor?.level || 1)} Max HP instead of healing.</small>
              </button>
            </div>
            <h3 className="phase-subtitle">Or Upgrade A Card</h3>
            <div className="phase-shop-grid">
              {upgradeTargets.map(card => (
                <button key={card.id} className="shop-item compact" onClick={() => handleUpgrade(card)}>
                  <img className="shop-item-art small" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                  <span>{card.name}</span>
                  <small>{card.description}</small>
                </button>
              ))}
            </div>
            <h3 className="phase-subtitle">Deck Surgery</h3>
            <div className="phase-shop-grid">
              {transformTargets.map(card => (
                <button key={`transform-${card.id}`} className="shop-item compact" onClick={() => handleTransform(card)}>
                  <img className="shop-item-art small" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                  <span>Transform {card.name}</span>
                  <small>Replace it with a different reward card.</small>
                </button>
              ))}
              {duplicateTargets.map(card => (
                <button key={`duplicate-${card.id}`} className="shop-item compact" onClick={() => handleDuplicate(card)}>
                  <img className="shop-item-art small" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                  <span>Duplicate {card.name}</span>
                  <small>Add a second copy to sharpen your build.</small>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const TreasurePhaseView: React.FC<PhaseViewProps> = ({ onComplete }) => {
  const { currentCharacter, currentFloor, deck, gainGold, addRelic, addCardToDeck, completeRoom, advanceToNextRoom } = useGameStore();
  const [claimed, setClaimed] = useState(false);
  const reward = useMemo(() => {
    const floorLevel = currentFloor?.level || 1;
    const gold = 35 + floorLevel * 15 + Math.floor(Math.random() * 20);
    const relicPool = allRelics.filter(relic => getRarityWeight(relic.rarity) <= Math.max(2, floorLevel));
    const relic = relicPool[Math.floor(Math.random() * relicPool.length)];
    const cardPool = allCards
      .filter(card => isCardAvailableForRewards(card))
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(card => getRarityWeight(card.rarity) <= Math.max(2, floorLevel));
    const fallbackCardPool = allCards
      .filter(card => !card.characterId || card.characterId === currentCharacter?.id)
      .filter(card => card.rarity !== CardRarity.STARTER);
    const card = getBuildAwareCardOptions(cardPool.length > 0 ? cardPool : fallbackCardPool, deck, currentCharacter?.id, 1)[0]
      || fallbackCardPool[Math.floor(Math.random() * fallbackCardPool.length)];
    return { gold, relic, card };
  }, [currentCharacter?.id, currentFloor?.level, deck]);

  const handleClaim = () => {
    gainGold(reward.gold);
    if (reward.relic && Math.random() > 0.35) {
      addRelic(reward.relic);
    } else if (reward.card) {
      addCardToDeck(createRunCard(reward.card, 'treasure'));
    }
    setClaimed(true);
    setTimeout(() => completeAndAdvance('treasure-claimed', completeRoom, advanceToNextRoom, onComplete), 1200);
  };

  return (
    <div className="non-combat-view treasure-phase">
      <div className="phase-card">
        <div className="phase-kicker">Treasure</div>
        <h2>Hidden Contraband</h2>
        {claimed ? (
          <div className="phase-result">You stash the goods and move before the sweep team arrives.</div>
        ) : (
          <>
            <p>You find a cache behind a false cinder block. It is exactly the kind of reward that makes danger worth taking.</p>
            <div className="treasure-preview">
              <div className="treasure-art-row">
                <img src="/clay-games/prison-break-roguelite/assets/images/ui/icons/gold.webp" alt="" aria-hidden="true" />
                {reward.relic && <img src={reward.relic.imageUrl} alt="" aria-hidden="true" />}
                {reward.card && <img src={getCardArtPath(reward.card)} alt="" aria-hidden="true" />}
              </div>
              <strong>{reward.gold} gold</strong>
              {reward.relic && <span>Possible relic: {reward.relic.name}</span>}
              {reward.card && <span>Fallback card: {reward.card.name}</span>}
            </div>
            <button className="game-button primary" onClick={handleClaim}>Claim Cache</button>
          </>
        )}
      </div>
    </div>
  );
};
