import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../../game/state/gameStore';
import { getCharactersWithUnlockStatus } from '../../game/data/characters';
import { getNextUnlockHint, getUnlockProgress, getUnlockProgressPercentage } from '../../game/state/unlockSystem';
import type { Character } from '../../game/core/types';
import './CharacterSelect.css';

const characterTitles: Record<string, string> = {
  prisoner: 'Resourceful Convict',
  brawler: 'Riot Bruiser',
  shadow: 'Silent Infiltrator',
  architect: 'Escape Planner',
  hacker: 'Systems Saboteur',
  subject: 'Unstable Experiment',
  oracle: 'Foresight Tactician',
};

const characterAbilities: Record<string, { name: string; description: string }> = {
  prisoner: {
    name: 'Adaptable Kit',
    description: 'Balanced attacks, blocks, and utility cards make the first escape route forgiving.',
  },
  brawler: {
    name: 'Pressure Fighter',
    description: 'Higher health and direct attacks reward aggressive play.',
  },
  shadow: {
    name: 'Control The Fight',
    description: 'Debuffs and poison effects turn long encounters in your favor.',
  },
  architect: {
    name: 'Know The Building',
    description: 'Block and card draw help you plan around danger before it hits.',
  },
  hacker: {
    name: 'Security Exploit',
    description: 'Deck manipulation and setup cards let you bend future turns.',
  },
  subject: {
    name: 'Volatile Power',
    description: 'Self-damage tradeoffs create high-risk, high-reward turns.',
  },
  oracle: {
    name: 'Read The Future',
    description: 'Scry and conditional effects reward sequencing your cards carefully.',
  },
};

const lockedCharacterRumors: Record<string, string> = {
  brawler: 'A prisoner with a reputation for surviving direct confrontations is watching the early floor bosses.',
  shadow: 'Someone moves through the upper blocks without appearing on the official route maps.',
  architect: 'Old maintenance marks suggest the prison was designed with doors nobody admits exist.',
  hacker: 'Encrypted chatter sometimes leaks through contraband tech and security hardware.',
  subject: 'Experiment records hint that one inmate remembers more than any living person should.',
  oracle: 'Some prisoners whisper about old stones beneath the prison and visions that repeat between runs.',
};

const getCharacterTitle = (character: Character) =>
  characterTitles[character.id] || 'Escape Specialist';

const getCharacterAbility = (character: Character) =>
  characterAbilities[character.id] || {
    name: 'Unique Deck',
    description: 'A distinct starting deck changes how you approach each escape attempt.',
  };

export const CharacterSelect: React.FC = () => {
  const navigate = useNavigate();
  const { startNewGame } = useGameStore();
  const allCharacters = getCharactersWithUnlockStatus();
  const unlockProgress = getUnlockProgress();
  const unlockPercent = getUnlockProgressPercentage();
  const nextUnlockHint = getNextUnlockHint();
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleCharacterSelect = (character: Character) => {
    setSelectedCharacter(character);
    setShowDetails(true);
  };

  const handleStartGame = () => {
    if (selectedCharacter?.unlocked) {
      startNewGame(selectedCharacter.id);
      navigate('/game');
    }
  };

  const getUnlockRumor = (character: Character) =>
    lockedCharacterRumors[character.id] || 'Keep exploring unusual routes and prison rumors across future escape attempts.';

  return (
    <div className="character-select">
      <div className="character-select-background" />
      <div className="character-select-overlay" />
      <div className="character-select-content">
        <h1>Choose Your Character</h1>
        <div className="unlock-progress-panel">
          <div>
            <span className="unlock-kicker">Escape Roster</span>
            <strong>{unlockProgress.characters.filter(character => character.unlocked).length}/{unlockProgress.characters.length} characters unlocked</strong>
          </div>
          <div className="unlock-meter" aria-label={`${unlockPercent}% total progression unlocked`}>
            <span style={{ width: `${unlockPercent}%` }} />
          </div>
          {nextUnlockHint && (
            <small>Rumor: not every prisoner is on the roster yet. Strange routes and rare finds may reveal more.</small>
          )}
        </div>
        <div className="character-grid">
          {allCharacters.map((character) => (
            <div
              key={character.id}
              className={`character-card ${selectedCharacter?.id === character.id ? 'selected' : ''} ${!character.unlocked ? 'locked' : ''}`}
              onClick={() => handleCharacterSelect(character)}
            >
              {!character.unlocked && <div className="locked-badge">Locked</div>}
              <div className="character-portrait">
                <img
                  src={character.imageUrl}
                  alt={character.unlocked ? character.name : 'Locked character'}
                />
              </div>
              <div className="character-info">
                <h2>{character.unlocked ? character.name : '?'}</h2>
                <div className="character-title">{character.unlocked ? getCharacterTitle(character) : 'Unknown Prisoner'}</div>
                <div className="character-stats">
                  <div className="stat">
                    <span className="stat-label">Health</span>
                    <span className="stat-value">{character.unlocked ? character.stats.maxHealth : '?'}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Energy</span>
                    <span className="stat-value">{character.unlocked ? character.stats.maxEnergy : '?'}</span>
                  </div>
                </div>
                {!character.unlocked && (
                  <div className="unlock-requirement">{getUnlockRumor(character)}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {showDetails && selectedCharacter && (
          <div className="character-details">
            <div className="details-header">
              <h2>{selectedCharacter.unlocked ? selectedCharacter.name : '?'}</h2>
            </div>
            <div className="details-content">
              {!selectedCharacter.unlocked && (
                <div className="details-section locked-detail">
                  <h3>Rumor</h3>
                  <p>{getUnlockRumor(selectedCharacter)}</p>
                  <p>The rest of this dossier is sealed until this prisoner joins the escape.</p>
                </div>
              )}
              {selectedCharacter.unlocked && (
                <>
                  <div className="details-section">
                    <h3>Background</h3>
                    <p>{selectedCharacter.description}</p>
                  </div>
                  <div className="details-section">
                    <h3>Starting Deck</h3>
                    <div className="starting-cards">
                      {selectedCharacter.startingDeck.slice(0, 5).map((card) => (
                        <div key={card.id} className="card-preview">
                          <h4>{card.name}</h4>
                          <p>{card.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="details-section">
                    <h3>Playstyle</h3>
                    <div className="special-ability">
                      <h4>{getCharacterAbility(selectedCharacter).name}</h4>
                      <p>{getCharacterAbility(selectedCharacter).description}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        <div className="character-select-buttons">
          <button className="back-button" onClick={() => navigate('/')}>
            Back to Menu
          </button>
          <button
            className="start-button"
            onClick={handleStartGame}
            disabled={!selectedCharacter || !selectedCharacter.unlocked}
          >
            {selectedCharacter && !selectedCharacter.unlocked ? 'Locked' : 'Start Game'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelect; 