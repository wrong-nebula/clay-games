import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MainMenu.css';

const MainMenu: React.FC = () => {
  const navigate = useNavigate();
  const [showCredits, setShowCredits] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation
    setFadeIn(true);
  }, []);

  const handleNewGame = () => {
    // Navigate to character select - game will be initialized when character is chosen
    navigate('/character-select');
  };

  const handleContinue = () => {
    // Load last saved game state
    const lastState = localStorage.getItem('game_autosave');
    if (lastState) {
      navigate('/game');
    } else {
      // If no save exists, start new game
      handleNewGame();
    }
  };

  const handleCredits = () => {
    setShowCredits(true);
  };

  const handleCloseCredits = () => {
    setShowCredits(false);
  };

  return (
    <div className={`main-menu ${fadeIn ? 'fade-in' : ''}`}>
      <div className="menu-background">
        <div className="menu-overlay"></div>
      </div>

      <div className="menu-content">
        <h1 className="game-title">Prison Break</h1>
        <h2 className="game-subtitle">Roguelite</h2>

        <div className="menu-buttons">
          <button 
            className="menu-button new-game"
            onClick={handleNewGame}
          >
            New Game
          </button>
          
          <button 
            className="menu-button continue"
            onClick={handleContinue}
          >
            Continue
          </button>
          
          <button 
            className="menu-button credits"
            onClick={handleCredits}
          >
            Credits
          </button>
        </div>

        <div className="version-info">
          v0.1.0
        </div>
      </div>

      {showCredits && (
        <div className="credits-modal">
          <div className="credits-content">
            <h2>Credits</h2>
            <div className="credits-section">
              <h3>Development</h3>
              <p>Created by Brison Preakk</p>
            </div>
            <div className="credits-section">
              <h3>Special Thanks</h3>
              <p>Inspired by Slay the Spire and other roguelike deckbuilders</p>
            </div>
            <button 
              className="close-credits"
              onClick={handleCloseCredits}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainMenu; 