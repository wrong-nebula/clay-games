import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../game/state/gameStore';
import { allCards } from '../../game/data/cards';
import type { Card } from '../../game/core/types';
import { CardRarity } from '../../game/core/types';
import { getNextUnlockHint, getUnlockProgress, getUnlockProgressPercentage, isCardAvailableForRewards } from '../../game/state/unlockSystem';
import { createCardInstance, getBuildAwareCardOptions, getCardBuildTags } from '../../game/systems/cardOffering';
import { getLevelingData } from '../../game/state/levelingSystem';
import { getCardArtPath } from '../../game/assets/artPaths';
import JourneyMap from './JourneyMap';
import './GameOverScreen.css';

const GameOverScreen: React.FC = () => {
  const navigate = useNavigate();
  const { 
    victory, 
    currentCharacter, 
    gold, 
    completedRooms, 
    allies, 
    relics,
    eventLog,
    deck,
    savePersistentRewards,
    addPersistentCard
  } = useGameStore();
  
  const [activeTab, setActiveTab] = useState<'summary' | 'journey' | 'stats' | 'progression' | 'map'>('summary');
  const [selectedReward, setSelectedReward] = useState<'gold' | 'card' | null>(null);
  const [rareCardOptions, setRareCardOptions] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const unlockProgress = getUnlockProgress();
  const unlockPercent = getUnlockProgressPercentage();
  const nextUnlockHint = getNextUnlockHint();
  const levelingData = getLevelingData();
  const newDiscoveries = unlockProgress.newDiscoveries
    .map(discovery => {
      const [type, id] = discovery.split(':');
      if (type === 'character') {
        const character = unlockProgress.characters.find(item => item.id === id);
        return character ? { type, name: character.name, detail: 'A new prisoner is willing to run with you.' } : null;
      }
      if (type === 'card') {
        const card = unlockProgress.cards.find(item => item.id === id);
        return card ? { type, name: card.name, detail: 'This tactic has entered the prison rumor mill.' } : null;
      }
      if (type === 'lore') {
        const lore = unlockProgress.lore.find(item => item.id === id);
        return lore ? { type, name: lore.title, detail: 'New lore discovered' } : null;
      }
      return { type, name: id.replace(/_/g, ' '), detail: 'New discovery' };
    })
    .filter((item): item is { type: string; name: string; detail: string } => Boolean(item));
  
  // Calculate 5% of gold earned
  const persistentGold = Math.floor(gold * 0.05);
  
  // Get a summary of the player's journey
  const getJourneySummary = () => {
    if (!completedRooms || completedRooms.length === 0) {
      return "Your journey was short-lived.";
    }

    const roomEntries = completedRooms.filter(room => !room.eventId?.startsWith('floor-transition-'));
    
    // Count rooms by floor
    const floorCounts = roomEntries.reduce((acc, room) => {
      // Check if room.name exists before trying to match
      const floorMatch = room.name ? room.name.match(/Floor (\d+)/i) : null;
      const floor = floorMatch ? parseInt(floorMatch[1]) : 1;
      acc[floor] = (acc[floor] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
    
    const floorSummary = Object.entries(floorCounts)
      .map(([floor, count]) => `${count} rooms on Floor ${floor}`)
      .join(', ');
    
    return `You traveled through ${roomEntries.length} rooms during your escape attempt (${floorSummary}).`;
  };

  const classifyCompletedRoom = (eventId?: string) => {
    if (!eventId) return 'Event';
    if (eventId.startsWith('floor-transition-')) return 'Floor Advance';
    if (eventId === 'boss-victory') return 'Boss';
    if (eventId === 'combat-victory' || eventId.startsWith('combat-')) return 'Combat';
    if (eventId.startsWith('shop-')) return 'Shop';
    if (eventId.startsWith('treasure-')) return 'Treasure';
    if (eventId.startsWith('rest-')) return 'Rest';
    return 'Event';
  };
  
  // Get statistics about the player's journey
  const getJourneyStats = () => {
    if (!completedRooms || completedRooms.length === 0) {
      return { combats: 0, bosses: 0, events: 0, shops: 0, treasures: 0, rests: 0, highestFloor: 1, enemiesDefeated: 0, damageDealt: 0, cardsPlayed: 0 };
    }
    
    // Count different types of encounters
    const stats = completedRooms.reduce((acc, room) => {
      switch (classifyCompletedRoom(room.eventId)) {
        case 'Boss':
          acc.bosses++;
          break;
        case 'Combat':
          acc.combats++;
          break;
        case 'Shop':
          acc.shops++;
          break;
        case 'Treasure':
          acc.treasures++;
          break;
        case 'Rest':
          acc.rests++;
          break;
        case 'Floor Advance':
          break;
        default:
          acc.events++;
      }
      
      // Determine highest floor reached
      const floorMatch = room.name ? room.name.match(/Floor (\d+)/i) : null;
      if (floorMatch) {
        const floor = parseInt(floorMatch[1]);
        acc.highestFloor = Math.max(acc.highestFloor, floor);
      }
      
      return acc;
    }, { combats: 0, bosses: 0, events: 0, shops: 0, treasures: 0, rests: 0, highestFloor: 1, enemiesDefeated: 0, damageDealt: 0, cardsPlayed: 0 });

    stats.enemiesDefeated = eventLog.filter(event => event.type === 'ENEMY_DEFEATED').length;
    stats.damageDealt = eventLog
      .filter(event => event.type === 'DAMAGE_DEALT')
      .reduce((sum, event) => sum + (parseInt(event.description) || 0), 0);
    stats.cardsPlayed = eventLog.filter(event => event.type === 'CARD_PLAYED').length;
    
    return stats;
  };
  
  // Generate 3 build-aware rare cards as options
  useEffect(() => {
    const characterRareCards = allCards.filter(card => 
      card.rarity === CardRarity.RARE && 
      isCardAvailableForRewards(card) &&
      (!card.characterId || card.characterId === currentCharacter.id)
    );
    const fallbackCards = allCards.filter(card =>
      isCardAvailableForRewards(card)
      && (!card.characterId || card.characterId === currentCharacter.id)
      && card.rarity !== CardRarity.STARTER
    );

    setRareCardOptions(
      getBuildAwareCardOptions(characterRareCards.length > 0 ? characterRareCards : fallbackCards, deck, currentCharacter.id, 3)
        .map(card => createCardInstance(card, 'persistent-reward'))
    );
  }, [currentCharacter.id, deck]);
  
  const handleReturnToMenu = () => {
    navigate('/');
  };
  
  const handleSelectReward = (rewardType: 'gold' | 'card') => {
    setSelectedReward(rewardType);
    
    if (rewardType === 'gold') {
      savePersistentRewards(persistentGold);
    }
  };
  
  const handleSelectCard = (card: Card) => {
    setSelectedCard(card);
    
    // Save the selected card for the next run
    addPersistentCard(card);
  };
  
  const journeyStats = getJourneyStats();
  
  return (
    <div className="game-over-screen">
      <div className="game-over-container">
        <h1 className="game-over-title">{victory ? 'Victory!' : 'Game Over'}</h1>
        
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
            onClick={() => setActiveTab('summary')}
          >
            Summary
          </button>
          <button 
            className={`tab ${activeTab === 'journey' ? 'active' : ''}`}
            onClick={() => setActiveTab('journey')}
          >
            Journey Log
          </button>
          <button 
            className={`tab ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            Statistics
          </button>
          <button 
            className={`tab ${activeTab === 'map' ? 'active' : ''}`}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
          <button 
            className={`tab ${activeTab === 'progression' ? 'active' : ''}`}
            onClick={() => setActiveTab('progression')}
          >
            Progression
          </button>
        </div>
        
        <div className="game-over-content">
          {activeTab === 'summary' && (
            <div className="character-summary">
              <h2>{currentCharacter.name}'s Journey</h2>
              <p>{victory 
                ? `You've successfully escaped from prison and gained your freedom!` 
                : `Your escape attempt has failed. Perhaps another prisoner will succeed where you couldn't.`}
              </p>
              <p>{getJourneySummary()}</p>
              <p>Gold collected: {gold}</p>
              
              {allies.length > 0 && (
                <div className="allies-summary">
                  <h3>Allies Found</h3>
                  <ul>
                    {allies.map((allyId, index) => {
                      const ally = allyId; // In a real implementation, you'd look up the ally details
                      return <li key={index}>{ally}</li>;
                    })}
                  </ul>
                </div>
              )}
              
              {relics.length > 0 && (
                <div className="relics-summary">
                  <h3>Relics Acquired</h3>
                  <ul>
                    {relics.map((relic, index) => (
                      <li key={index}>{relic.name} - {relic.description}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'journey' && completedRooms && completedRooms.length > 0 && (
            <div className="journey-log">
              <h3>Journey Log</h3>
              <div className="journey-timeline">
                {completedRooms.map((room, index) => (
                  <div key={index} className={`journey-event ${room.routeIntent || ''}`}>
                    <div className="journey-marker"></div>
                    <div className="journey-details">
                      <div className="journey-heading-row">
                        <span className="journey-room-name">{room.name || `Room ${index + 1}`}</span>
                        <span className="journey-type-badge">{classifyCompletedRoom(room.eventId)}</span>
                      </div>
                      {room.selectedChoiceDescription && (
                        <p className="journey-choice">Choice: {room.selectedChoiceDescription}</p>
                      )}
                      {room.routeIntent && (
                        <span className={`journey-route-badge ${room.routeIntent}`}>
                          {room.routeIntent}
                        </span>
                      )}
                      {room.eventId && (
                        <div className="journey-event-details">
                          <span className="journey-event-id">Outcome: {room.eventId}</span>
                          <p className="journey-event-description">{room.description}</p>
                          {room.routeOutcome && (
                            <p className="journey-route-outcome">{room.routeOutcome}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'stats' && (
            <div className="stats-summary">
              <h3>Run Statistics</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">Highest Floor</span>
                  <span className="stat-value">{journeyStats.highestFloor}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Combats</span>
                  <span className="stat-value">{journeyStats.combats}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Bosses</span>
                  <span className="stat-value">{journeyStats.bosses}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Events</span>
                  <span className="stat-value">{journeyStats.events}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Shops</span>
                  <span className="stat-value">{journeyStats.shops}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Treasures</span>
                  <span className="stat-value">{journeyStats.treasures}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Rest Sites</span>
                  <span className="stat-value">{journeyStats.rests}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Gold</span>
                  <span className="stat-value">{gold}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Allies</span>
                  <span className="stat-value">{allies.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Relics</span>
                  <span className="stat-value">{relics.length}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Enemies Defeated</span>
                  <span className="stat-value">{journeyStats.enemiesDefeated}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Damage Dealt</span>
                  <span className="stat-value">{journeyStats.damageDealt}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Cards Played</span>
                  <span className="stat-value">{journeyStats.cardsPlayed}</span>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'map' && (
            <JourneyMap completedRooms={completedRooms || []} />
          )}
          
          {activeTab === 'progression' && (
            <div className="progression-rewards">
              <h3>Progression Rewards</h3>
              <div className="level-progress-card">
                <div className="level-progress-header">
                  <span>Escape Level</span>
                  <strong>Level {levelingData.level}</strong>
                </div>
                <div className="meta-progress-meter" aria-label={`${levelingData.currentXP}/${levelingData.xpToNextLevel} XP`}>
                  <span style={{ width: `${Math.min(100, (levelingData.currentXP / Math.max(1, levelingData.xpToNextLevel)) * 100)}%` }} />
                </div>
                <p>{levelingData.currentXP}/{levelingData.xpToNextLevel} XP to next level. XP permanently improves future attempts.</p>
                <div className="level-perk-list">
                  {levelingData.perks.summary.map(perk => (
                    <span key={perk}>{perk}</span>
                  ))}
                </div>
              </div>
              <div className="meta-progress-card">
                <div className="meta-progress-header">
                  <span>Overall Unlock Progress</span>
                  <strong>{unlockPercent}%</strong>
                </div>
                <div className="meta-progress-meter" aria-label={`${unlockPercent}% unlocked`}>
                  <span style={{ width: `${unlockPercent}%` }} />
                </div>
                <div className="meta-progress-counts">
                  <span>{unlockProgress.characters.filter(item => item.unlocked).length}/{unlockProgress.characters.length} characters</span>
                  <span>{unlockProgress.cards.filter(item => item.unlocked).length}/{unlockProgress.cards.length} cards</span>
                  <span>{unlockProgress.lore.filter(item => item.discovered).length}/{unlockProgress.lore.length} lore</span>
                </div>
              </div>
              {newDiscoveries.length > 0 && (
                <div className="new-discoveries-card">
                  <h4>New This Run</h4>
                  <div className="new-discoveries-list">
                    {newDiscoveries.map((discovery, index) => (
                      <div key={`${discovery.type}-${discovery.name}-${index}`} className="new-discovery-item">
                        <strong>{discovery.name}</strong>
                        <small>{discovery.detail}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {nextUnlockHint && (
                <div className="next-unlock-card">
                  <span>Loose Thread</span>
                  <strong>{nextUnlockHint.type === 'character' ? 'Someone is still missing' : nextUnlockHint.name}</strong>
                  <small>Unusual relics, hidden rooms, and risky choices can reveal prisoners the roster does not explain yet.</small>
                </div>
              )}
              <p>Choose a reward to carry over to your next run:</p>
              
              {!selectedReward ? (
                <div className="reward-options">
                  <div 
                    className={`reward-option ${selectedReward === 'gold' ? 'selected' : ''}`}
                    onClick={() => handleSelectReward('gold')}
                  >
                    <h4>Gold Stash</h4>
                    <p>Start your next run with {persistentGold} additional gold.</p>
                  </div>
                  
                  <div 
                    className={`reward-option ${selectedReward === 'card' ? 'selected' : ''}`}
                    onClick={() => handleSelectReward('card')}
                  >
                    <h4>Rare Card</h4>
                    <p>Add a rare card to your starting deck on your next run.</p>
                  </div>
                </div>
              ) : (
                <div className="reward-confirmation">
                  {selectedReward === 'gold' ? (
                    <p>You will start your next run with {persistentGold} additional gold.</p>
                  ) : selectedCard ? (
                    <p>{selectedCard.name} will be added to your starting deck next run.</p>
                  ) : (
                    <div className="card-selection">
                      <p>Select a rare card to add to your starting deck:</p>
                      <div className="card-options">
                        {rareCardOptions.map((card, index) => (
                          <div 
                            key={index}
                            className={`card-option ${selectedCard?.id === card.id ? 'selected' : ''}`}
                            onClick={() => handleSelectCard(card)}
                          >
                            <img className="carry-card-art" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                            <h4>{card.name}</h4>
                            <span className="carry-card-tags">
                              {getCardBuildTags(card).slice(0, 3).join(' / ') || 'flex'}
                            </span>
                            <p>{card.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
        
        <button className="return-button" onClick={handleReturnToMenu}>
          Return to Main Menu
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen; 