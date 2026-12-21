import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../game/state/gameStore';
import { floorBackgrounds, getCardArtPath, getRoomBackgroundPath, phaseBackgrounds } from '../../game/assets/artPaths';
import { getUnlockProgress } from '../../game/state/unlockSystem';
import CombatView from './views/CombatView';
import RewardsView from './views/RewardsView';
import RoomChoiceView from './views/RoomChoiceView';
import IntroView from './views/IntroView';
import RunPathMap from './RunPathMap';
import {
  EventPhaseView,
  RestPhaseView,
  ShopPhaseView,
  TreasurePhaseView,
} from './views/NonCombatViews';
import './GameScreen.css';

// Game phases that determine what view to show
type GamePhase = 'intro' | 'room-choice' | 'combat' | 'rewards' | 'event' | 'shop' | 'rest' | 'treasure';

const GameScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentCharacter,
    currentFloor,
    currentRoom,
    gameOver,
    victory,
    gold,
    relics,
    consumables,
    runModifier,
    deck,
    playerMessages,
    getLevelingData,
    endGame,
    resetEnergy,
  } = useGameStore();

  const [gamePhase, setGamePhase] = useState<GamePhase>('intro');
  const [showTransition, setShowTransition] = useState(false);
  const [transitionText, setTransitionText] = useState('');
  const [showDeckViewer, setShowDeckViewer] = useState(false);
  const [showRunMap, setShowRunMap] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const levelingData = getLevelingData();
  const mapUnlocked = getUnlockProgress().statistics.totalRuns > 0;

  const openDeckViewer = useCallback(() => {
    setShowDeckViewer(true);
  }, []);

  const deckViewerPortal = createPortal(
    <>
      <button
        type="button"
        className="floating-deck-button"
        onClick={openDeckViewer}
        title="View current deck"
        aria-label={`View current deck (${deck?.length || 0} cards)`}
      >
        <img className="hud-icon" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/deck.webp" alt="" aria-hidden="true" />
        <span>{deck?.length || 0}</span>
      </button>
      <button
        type="button"
        className="floating-deck-button floating-items-button"
        onClick={() => setShowInventory(true)}
        title="Inspect relics, gold, and consumables"
        aria-label={`Inspect inventory (${relics.length} relics, ${consumables.length} consumables)`}
      >
        <img className="hud-icon" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/relic.webp" alt="" aria-hidden="true" />
        <span>Items</span>
      </button>

      {showDeckViewer && (
        <div className="deck-viewer-overlay" role="dialog" aria-modal="true" aria-label="Current deck">
          <div className="deck-viewer">
            <div className="deck-viewer-header">
              <div>
                <span className="phase-kicker">Current Deck</span>
                <h2>{deck?.length || 0} Cards Only</h2>
              </div>
              <button className="deck-close-button" type="button" onClick={() => setShowDeckViewer(false)}>
                Close
              </button>
            </div>
            <div className="deck-viewer-grid">
              {deck?.map((card, index) => (
                <div key={`${card.id}-${index}`} className={`deck-view-card ${card.type.toLowerCase()}`}>
                  <div className="deck-card-cost">{card.energyCost || 0}</div>
                  <img className="deck-card-art" src={getCardArtPath(card)} alt="" aria-hidden="true" />
                  <div className="deck-card-name">{card.name}</div>
                  <div className="deck-card-type">{card.type} · {card.rarity}</div>
                  <div className="deck-card-description">{card.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>,
    document.body
  );

  const inventoryPortal = createPortal(
    showInventory ? (
      <div className="deck-viewer-overlay" role="dialog" aria-modal="true" aria-label="Inventory">
        <div className="deck-viewer inventory-viewer">
          <div className="deck-viewer-header">
            <div>
              <span className="phase-kicker">Inventory</span>
              <h2>Items And Clues</h2>
            </div>
            <button className="deck-close-button" type="button" onClick={() => setShowInventory(false)}>
              Close
            </button>
          </div>
          <div className="inventory-sections">
            <section className="inventory-section">
              <h3>Gold</h3>
              <div className="inventory-item-card">
                <img src="/clay-games/prison-break-roguelite/assets/images/ui/icons/gold.webp" alt="" aria-hidden="true" />
                <div>
                  <strong>{gold} Gold</strong>
                  <p>Spend this at shops for cards, relics, consumables, upgrades, training, and expensive card removal.</p>
                </div>
              </div>
            </section>

            <section className="inventory-section">
              <h3>Relics</h3>
              {relics.length > 0 ? relics.map(relic => (
                <div key={relic.id} className="inventory-item-card">
                  <img src={relic.imageUrl || '/clay-games/prison-break-roguelite/assets/images/ui/icons/relic.webp'} alt="" aria-hidden="true" />
                  <div>
                    <strong>{relic.name}</strong>
                    <p>{relic.description}</p>
                  </div>
                </div>
              )) : (
                <p className="inventory-empty">No relics yet. Elite fights, boss rewards, shops, and caches can add them.</p>
              )}
            </section>

            <section className="inventory-section">
              <h3>Contraband</h3>
              {consumables.length > 0 ? consumables.map(consumable => (
                <div key={consumable.id} className="inventory-item-card">
                  <img src={consumable.imageUrl || '/clay-games/prison-break-roguelite/assets/images/ui/icons/deck.webp'} alt="" aria-hidden="true" />
                  <div>
                    <strong>{consumable.name}</strong>
                    <p>{consumable.description} Use it from the Tactical Readout during combat.</p>
                  </div>
                </div>
              )) : (
                <p className="inventory-empty">No consumables. Rewards and shops can refill your contraband pouch up to 3.</p>
              )}
            </section>

            {runModifier && (
              <section className="inventory-section">
                <h3>Run Condition</h3>
                <div className="inventory-item-card">
                  <img src="/clay-games/prison-break-roguelite/assets/images/ui/icons/encounter_event.webp" alt="" aria-hidden="true" />
                  <div>
                    <strong>{runModifier.name}</strong>
                    <p>{runModifier.description}</p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    ) : null,
    document.body
  );

  const getBackgroundImage = () => {
    const floorLevel = currentFloor?.level || 1;
    const floorBackground = floorBackgrounds[floorLevel] || floorBackgrounds[1];
    const roomBackground = getRoomBackgroundPath(currentRoom?.name);

    switch (gamePhase) {
      case 'intro':
        return phaseBackgrounds.intro;
      case 'room-choice':
        return floorLevel === 1 ? phaseBackgrounds.roomChoice : floorBackground;
      case 'shop':
        return phaseBackgrounds.shop;
      case 'rest':
        return phaseBackgrounds.rest;
      case 'treasure':
        return phaseBackgrounds.treasure;
      case 'rewards':
        return phaseBackgrounds.rewards;
      case 'event':
      case 'combat':
        return roomBackground || floorBackground;
      default:
        return floorBackground;
    }
  };

  // Check for game over
  useEffect(() => {
    if (gameOver) {
      endGame(victory);
      navigate('/game-over');
    }
  }, [endGame, gameOver, navigate, victory]);

  // Transition effect between phases
  const transitionTo = useCallback((phase: GamePhase, text?: string) => {
    if (text) {
      setTransitionText(text);
      setShowTransition(true);
      setTimeout(() => {
        setShowTransition(false);
        setGamePhase(phase);
      }, 1500);
    } else {
      setGamePhase(phase);
    }
  }, []);

  // Handle intro completion
  const handleIntroComplete = useCallback(() => {
    transitionTo('room-choice', 'Your escape begins...');
  }, [transitionTo]);

  // Handle room choice selection
  const handleRoomSelected = useCallback((encounterType: string) => {
    switch (encounterType) {
      case 'BATTLE':
      case 'ELITE':
      case 'BOSS':
        resetEnergy();
        transitionTo('combat', 'Prepare for battle!');
        break;
      case 'EVENT':
        transitionTo('event');
        break;
      case 'SHOP':
        transitionTo('shop');
        break;
      case 'REST':
        transitionTo('rest');
        break;
      case 'TREASURE':
        transitionTo('treasure');
        break;
      default:
        transitionTo('room-choice');
    }
  }, [resetEnergy, transitionTo]);

  // Handle combat victory
  const handleCombatVictory = useCallback(() => {
    transitionTo('rewards', 'Victory!');
  }, [transitionTo]);

  // Handle rewards collected
  const handleRewardsCollected = useCallback(() => {
    transitionTo('room-choice', 'Continue your escape...');
  }, [transitionTo]);

  const handleRoomAdvanced = useCallback(() => {
    transitionTo('room-choice', 'Choose your next move...');
  }, [transitionTo]);

  // Render the current phase view
  const renderPhaseView = () => {
    switch (gamePhase) {
      case 'intro':
        return <IntroView onComplete={handleIntroComplete} character={currentCharacter} />;
      
      case 'combat':
        return (
          <CombatView 
            onVictory={handleCombatVictory}
            onDefeat={() => endGame(false)}
          />
        );
      
      case 'rewards':
        return <RewardsView onComplete={handleRewardsCollected} />;
      
      case 'room-choice':
        return <RoomChoiceView onRoomSelected={handleRoomSelected} />;
      
      case 'event':
        return <EventPhaseView onComplete={handleRoomAdvanced} />;
      
      case 'shop':
        return <ShopPhaseView onComplete={handleRoomAdvanced} />;
      
      case 'rest':
        return <RestPhaseView onComplete={handleRoomAdvanced} />;
      
      case 'treasure':
        return <TreasurePhaseView onComplete={handleRoomAdvanced} />;
      
      default:
        return <RoomChoiceView onRoomSelected={handleRoomSelected} />;
    }
  };

  return (
    <div className={`game-screen phase-${gamePhase}`}>
      <div
        className="game-background"
        style={{ '--game-bg-image': `url(${getBackgroundImage()})` } as React.CSSProperties}
      >
        <div className="prison-bars-overlay" />
      </div>
      
      {/* HUD - always visible */}
      <div className="game-hud">
        <div className="hud-left">
          <div className="character-info">
            <span className="character-name">{currentCharacter?.name || 'Unknown'}</span>
            <div className="health-bar">
              <div 
                className="health-fill" 
                style={{ 
                  width: `${((currentCharacter?.stats.currentHealth || 0) / (currentCharacter?.stats.maxHealth || 1)) * 100}%` 
                }}
              />
              <span className="health-text">
                {currentCharacter?.stats.currentHealth || 0} / {currentCharacter?.stats.maxHealth || 0}
              </span>
            </div>
          </div>
        </div>
        
        <div className="hud-center">
          <span className="floor-indicator">
            Floor {currentFloor?.level || 1}: {currentFloor?.name || 'Cell Block'}
          </span>
          <span className="level-indicator">
            Level {levelingData.level} · {levelingData.currentXP}/{levelingData.xpToNextLevel} XP
          </span>
          {runModifier && (
            <span className="run-modifier-indicator" title={runModifier.description}>
              {runModifier.name}
            </span>
          )}
        </div>
        
        <div className="hud-right">
          <button type="button" className="gold-display hud-inventory-button" onClick={() => setShowInventory(true)} title="Inspect gold and inventory">
            <img className="hud-icon" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/gold.webp" alt="" aria-hidden="true" />
            <span className="gold-amount">{gold}</span>
          </button>
          {relics && relics.length > 0 && (
            <button type="button" className="relics-indicator hud-inventory-button" onClick={() => setShowInventory(true)} title="Inspect relics">
              <img className="hud-icon" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/relic.webp" alt="" aria-hidden="true" />
              <span className="relics-count">{relics.length}</span>
            </button>
          )}
          <button type="button" className="relics-indicator hud-inventory-button" onClick={() => setShowInventory(true)} title="Inspect combat consumables">
            <img className="hud-icon" src="/clay-games/prison-break-roguelite/assets/images/ui/icons/deck.webp" alt="" aria-hidden="true" />
            <span className="relics-count">{consumables?.length || 0}/3</span>
          </button>
          <button
            type="button"
            className={`hud-map-button ${mapUnlocked ? '' : 'locked'}`}
            onClick={() => setShowRunMap(true)}
            aria-label={mapUnlocked ? 'Open route map' : 'Open locked route map'}
          >
            {mapUnlocked ? 'Map' : 'Map ?'}
          </button>
        </div>
      </div>
      {deckViewerPortal}
      {inventoryPortal}

      {showRunMap && (
        <div className="run-map-overlay" role="dialog" aria-modal="true" aria-label="Route map">
          <div className="run-map-shell">
            <button className="run-map-close" type="button" onClick={() => setShowRunMap(false)}>
              Close
            </button>
            <RunPathMap currentFloor={currentFloor} mapUnlocked={mapUnlocked} />
          </div>
        </div>
      )}
      
      {/* Main game content */}
      <div className="game-content">
        {renderPhaseView()}
      </div>

      {playerMessages.length > 0 && (
        <div className="player-message-feed">
          {playerMessages.slice(0, 3).map((message, index) => (
            <div key={`${message}-${index}`} className={index === 0 ? 'player-message latest' : 'player-message'}>
              {message}
            </div>
          ))}
        </div>
      )}

      {/* Phase transition overlay */}
      {showTransition && (
        <div className="phase-transition">
          <div className="transition-content">
            <h2>{transitionText}</h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameScreen;
