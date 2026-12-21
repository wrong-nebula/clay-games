import React, { useState, useEffect } from 'react';
import { useGameStore } from '../../../game/state/gameStore';
import { allCards } from '../../../game/data/cards';
import { relics as allRelics } from '../../../game/data/relics';
import { getRandomConsumable } from '../../../game/data/consumables';
import { isCardAvailableForRewards } from '../../../game/state/unlockSystem';
import { getCardArtPath } from '../../../game/assets/artPaths';
import { createCardInstance, explainCardFit, getBuildAwareCardOptions, getCardBuildTags, getDeckBuildSummary } from '../../../game/systems/cardOffering';
import type { Card, Consumable, Relic } from '../../../game/core/types';
import { CardRarity, EncounterType } from '../../../game/core/types';
import './RewardsView.css';

interface RewardsViewProps {
  onComplete: () => void;
}

interface RewardOption {
  type: 'card' | 'gold' | 'relic' | 'heal' | 'maxHp' | 'upgrade' | 'consumable';
  data?: Card | Relic | Consumable;
  amount?: number;
}

const RewardsView: React.FC<RewardsViewProps> = ({ onComplete }) => {
  const {
    gainGold,
    addCardToDeck,
    addRelic,
    healCharacter,
    completeRoom,
    advanceToNextRoom,
    currentRoom,
    currentCharacter,
    currentFloor,
    deck,
    relics: ownedRelics,
    consumables,
    selectedChoice,
    addXP,
    completeFloor,
    defeatBoss
  } = useGameStore();

  const [rewardOptions, setRewardOptions] = useState<RewardOption[]>([]);
  const [selectedReward, setSelectedReward] = useState<number | null>(null);
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [showingCardOptions, setShowingCardOptions] = useState(false);
  const [cardOptions, setCardOptions] = useState<Card[]>([]);
  const buildSummary = getDeckBuildSummary(deck);

  // Generate reward options on mount
  useEffect(() => {
    const floorLevel = currentFloor?.level || 1;
    const isBossReward = selectedChoice?.encounterType === EncounterType.BOSS;
    const isEliteReward = selectedChoice?.encounterType === EncounterType.ELITE;
    const goldBase = (isBossReward ? 45 : isEliteReward ? 34 : 15) + (floorLevel * (isBossReward ? 12 : isEliteReward ? 9 : 5));
    const goldAmount = goldBase + Math.floor(Math.random() * (isBossReward ? 25 : 10));

    const options: RewardOption[] = [
      { type: 'gold', amount: goldAmount },
    ];

    // Always offer card selection
    options.push({ type: 'card' });

    if (consumables.length < 3 && (isEliteReward || isBossReward || Math.random() < 0.35)) {
      options.push({ type: 'consumable', data: getRandomConsumable(floorLevel) });
    }

    // Sometimes offer a relic (20% chance, higher on later floors; guaranteed for elites/bosses)
    if (isBossReward || isEliteReward || Math.random() < 0.2 + (floorLevel * 0.05)) {
      const availableRelics = allRelics.filter(r =>
        !ownedRelics.some(ownedRelic => ownedRelic.id === r.id)
        && (isBossReward || isEliteReward || r.rarity === CardRarity.COMMON || r.rarity === CardRarity.UNCOMMON)
      );
      if (availableRelics.length > 0) {
        const randomRelic = availableRelics[Math.floor(Math.random() * availableRelics.length)];
        options.push({ type: 'relic', data: randomRelic as Relic });
      }
    }

    // If player is damaged, offer healing
    if (currentCharacter && currentCharacter.stats.currentHealth < currentCharacter.stats.maxHealth * 0.7) {
      const healAmount = Math.floor(currentCharacter.stats.maxHealth * 0.25);
      options.push({ type: 'heal', amount: healAmount });
    }

    if (isBossReward || isEliteReward) {
      options.push({ type: 'maxHp', amount: isBossReward ? 8 : 5 });
      const upgradeTarget = deck.find(card => !card.upgraded && !card.name.endsWith('+') && card.rarity !== CardRarity.STARTER);
      if (upgradeTarget) options.push({ type: 'upgrade', data: upgradeTarget });
    }

    setRewardOptions(options);
    
    // Mark room as complete
    if (currentRoom) {
      const victoryId = isBossReward ? 'boss-victory' : isEliteReward ? 'elite-victory' : 'combat-victory';
      completeRoom(victoryId);
      addXP(isBossReward ? floorLevel * 100 : isEliteReward ? 55 + floorLevel * 20 : 20 + floorLevel * 10);
      if (isBossReward) {
        defeatBoss(floorLevel);
        completeFloor(floorLevel);
      }
    }
  }, []);

  // Generate card options when card reward is selected
  const generateCardOptions = () => {
    const floorLevel = currentFloor?.level || 1;
    
    // Get cards appropriate for the floor
    const availableCards = allCards.filter(card => {
      if (!isCardAvailableForRewards(card)) return false;
      if (card.characterId && card.characterId !== currentCharacter?.id) return false;
      // Common cards always available
      if (card.rarity === CardRarity.COMMON) return true;
      // Uncommon cards from floor 2+
      if (card.rarity === CardRarity.UNCOMMON && floorLevel >= 2) return true;
      // Rare cards from floor 3+
      if (card.rarity === CardRarity.RARE && floorLevel >= 3) return true;
      return false;
    });

    const fallbackCards = allCards.filter(card =>
      isCardAvailableForRewards(card)
      && (!card.characterId || card.characterId === currentCharacter?.id)
      && card.rarity !== CardRarity.STARTER
    );
    setCardOptions(getBuildAwareCardOptions(availableCards.length > 0 ? availableCards : fallbackCards, deck, currentCharacter?.id, 3));
    setShowingCardOptions(true);
  };

  const handleSelectReward = (index: number) => {
    const reward = rewardOptions[index];
    
    if (reward.type === 'card') {
      generateCardOptions();
      return;
    }
    
    setSelectedReward(index);
  };

  const handleClaimReward = () => {
    if (selectedReward === null) return;
    
    const reward = rewardOptions[selectedReward];
    
    switch (reward.type) {
      case 'gold':
        gainGold(reward.amount || 0);
        break;
      case 'relic':
        if (reward.data) {
          addRelic(reward.data as Relic);
        }
        break;
      case 'consumable':
        if (reward.data) {
          useGameStore.getState().addConsumable(reward.data as Consumable);
        }
        break;
      case 'heal':
        healCharacter(reward.amount || 0);
        break;
      case 'maxHp':
        useGameStore.getState().increaseMaxHealth(reward.amount || 0);
        break;
      case 'upgrade':
        if (reward.data) {
          const upgraded = useGameStore.getState().upgradeDeckCard((reward.data as Card).id);
          if (!upgraded) {
            addCardToDeck(createCardInstance(reward.data as Card, 'upgrade-fallback'));
          }
        }
        break;
    }
    
    setRewardClaimed(true);
    
    setTimeout(() => {
      advanceToNextRoom();
      onComplete();
    }, 1500);
  };

  const handleSelectCard = (card: Card) => {
    addCardToDeck(createCardInstance(card, 'reward'));
    setShowingCardOptions(false);
    setRewardClaimed(true);
    
    setTimeout(() => {
      advanceToNextRoom();
      onComplete();
    }, 1500);
  };

  const handleSkipCards = () => {
    setShowingCardOptions(false);
    const skipGold = 12 + ((currentFloor?.level || 1) * 4);
    gainGold(skipGold);
    setRewardClaimed(true);
    setTimeout(() => {
      advanceToNextRoom();
      onComplete();
    }, 1000);
  };

  if (rewardClaimed) {
    return (
      <div className="rewards-view">
        <div className="reward-claimed">
          <h2>Reward Claimed!</h2>
          <p>Continuing your escape...</p>
        </div>
      </div>
    );
  }

  if (showingCardOptions) {
    return (
      <div className="rewards-view">
        <div className="card-selection">
          <h2>Choose a Card</h2>
          <p className="selection-hint">Current direction: {buildSummary.title}</p>
          <div className="build-summary-strip">
            <span>{buildSummary.tagLabels.length > 0 ? buildSummary.tagLabels.join(' / ') : 'Still flexible'}</span>
            <small>
              {buildSummary.missingLabels.length > 0
                ? `Useful gaps: ${buildSummary.missingLabels.slice(0, 2).join(' / ')}`
                : 'Your core pieces are covered. Look for scaling or upgrades.'}
            </small>
          </div>
          
          <div className="card-options">
            {cardOptions.map((card, index) => (
              <div 
                key={card.id}
                className={`card-option ${card.type.toLowerCase()} ${card.rarity.toLowerCase()}`}
                onClick={() => handleSelectCard(card)}
              >
                <div className="card-rarity-badge">{card.rarity}</div>
                {card.rewardRole === 'Wildcard' && (
                  <div className="card-rarity-badge wildcard">Wildcard</div>
                )}
                <div className="reward-card-header">
                  <div className="card-cost">{card.energyCost}</div>
                  <div>
                    <div className="card-name">{card.name}</div>
                    <div className="card-type-label">{card.type}</div>
                  </div>
                </div>
                <img className="card-art" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                <div className="card-synergy-label">
                  {getCardBuildTags(card).slice(0, 3).join(' / ') || 'flex'}
                </div>
                <div className="card-fit-label">{explainCardFit(card, deck)}</div>
                <div className="card-readability-row">
                  <span>{card.rarity}</span>
                  <span>{card.energyCost || 0} energy</span>
                </div>
                <div className="card-description">{card.description}</div>
                {card.flavorText && (
                  <div className="card-flavor">"{card.flavorText}"</div>
                )}
              </div>
            ))}
          </div>
          
          <button className="skip-cards-btn" onClick={handleSkipCards}>
            Skip Card Reward for {12 + ((currentFloor?.level || 1) * 4)} Gold
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rewards-view">
      <div className="rewards-container">
        <h2>
          {selectedChoice?.encounterType === EncounterType.BOSS
            ? 'Boss Defeated!'
            : selectedChoice?.encounterType === EncounterType.ELITE
              ? 'Elite Defeated!'
              : 'Victory!'}
        </h2>
        <p className="rewards-subtitle">
          {selectedChoice?.encounterType === EncounterType.BOSS
            ? 'Choose a major escape reward'
            : selectedChoice?.encounterType === EncounterType.ELITE
              ? 'Choose an elite reward'
              : 'Choose your reward'}
        </p>
        
        <div className="reward-options">
          {rewardOptions.map((reward, index) => (
            <div 
              key={index}
              className={`reward-option ${selectedReward === index ? 'selected' : ''}`}
              onClick={() => handleSelectReward(index)}
            >
              {reward.type === 'gold' && (
                <>
                  <img className="reward-image" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/gold.webp" alt="" aria-hidden="true" />
                  <div className="reward-title">Gold</div>
                  <div className="reward-amount">+{reward.amount}</div>
                </>
              )}
              
              {reward.type === 'card' && (
                <>
                  <img className="reward-image" src="/clay-games/prison-break-roguelite/assets/images/ui/card_back.webp" alt="" aria-hidden="true" />
                  <div className="reward-title">Add Card</div>
                  <div className="reward-description">Choose from 3 cards</div>
                </>
              )}
              
              {reward.type === 'relic' && reward.data && (
                <>
                  <img className="reward-image" src={(reward.data as Relic).imageUrl} alt="" aria-hidden="true" />
                  <div className="reward-title">{(reward.data as Relic).name}</div>
                  <div className="reward-description">{(reward.data as Relic).description}</div>
                </>
              )}

              {reward.type === 'consumable' && reward.data && (
                <>
                  <img className="reward-image" src={(reward.data as Consumable).imageUrl} alt="" aria-hidden="true" />
                  <div className="reward-title">{(reward.data as Consumable).name}</div>
                  <div className="reward-description">{(reward.data as Consumable).description}</div>
                </>
              )}
              
              {reward.type === 'heal' && (
                <>
                  <img className="reward-image" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/health.webp" alt="" aria-hidden="true" />
                  <div className="reward-title">Heal</div>
                  <div className="reward-amount">+{reward.amount} HP</div>
                </>
              )}

              {reward.type === 'maxHp' && (
                <>
                  <img className="reward-image" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/health.webp" alt="" aria-hidden="true" />
                  <div className="reward-title">Train</div>
                  <div className="reward-amount">+{reward.amount} Max HP</div>
                </>
              )}

              {reward.type === 'upgrade' && reward.data && (
                <>
                  <img className="reward-image" src={getCardArtPath(reward.data as Card)} alt="" aria-hidden="true" />
                  <div className="reward-title">Upgrade {(reward.data as Card).name}</div>
                  <div className="reward-description">Improve a proven card from your deck.</div>
                </>
              )}

            </div>
          ))}
        </div>
        
        {selectedReward !== null && (
          <button 
            className="claim-reward-btn game-button primary"
            onClick={handleClaimReward}
          >
            Claim Reward
          </button>
        )}
      </div>
    </div>
  );
};

export default RewardsView;
