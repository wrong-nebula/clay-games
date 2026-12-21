import React from 'react';
import type { Character } from '../../game/core/types';
import { statusEffectIcons } from '../../game/assets/artPaths';
import './CharacterDisplay.css';

interface CharacterDisplayProps {
  character: Character;
}

const CharacterDisplay: React.FC<CharacterDisplayProps> = ({ character }) => {
  // Calculate health percentage for the health bar
  const healthPercentage = Math.max(0, Math.min(100, (character.stats.currentHealth / character.stats.maxHealth) * 100));
  
  // Get status effects
  const statusEffects = character.statusEffects || {
    strength: 0,
    dexterity: 0,
    weak: 0,
    vulnerable: 0,
    bleed: 0,
    poison: 0,
    energyNextTurn: 0
  };
  
  return (
    <div className="character-display">
      <div className="character-portrait">
        {character.imageUrl ? (
          <img src={character.imageUrl} alt={character.name} />
        ) : (
          <div className="character-placeholder">{character.name.charAt(0)}</div>
        )}
      </div>
      
      <div className="character-info">
        <div className="character-name">{character.name}</div>
        
        <div className="health-bar-container">
          <div className="health-bar" style={{ width: `${healthPercentage}%` }}></div>
          <div className="health-text">
            {character.stats.currentHealth} / {character.stats.maxHealth}
          </div>
        </div>
        
        {character.stats.block > 0 && (
          <div className="block-indicator">
            <div className="block-icon">🛡️</div>
            <div className="block-value">{character.stats.block}</div>
          </div>
        )}
      </div>
      
      {/* Status effects */}
      <div className="status-effects">
        {statusEffects.strength > 0 && (
          <div className="status-effect" title={`Strength: +${statusEffects.strength} damage to all attacks`}>
            <img className="status-icon" src={statusEffectIcons.strength} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.strength}</div>
          </div>
        )}
        
        {statusEffects.dexterity > 0 && (
          <div className="status-effect" title={`Dexterity: +${statusEffects.dexterity} block from all defense cards`}>
            <img className="status-icon" src={statusEffectIcons.dexterity} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.dexterity}</div>
          </div>
        )}
        
        {statusEffects.weak > 0 && (
          <div className="status-effect negative" title={`Weak: Deal ${statusEffects.weak * 25}% less damage`}>
            <img className="status-icon" src={statusEffectIcons.weak} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.weak}</div>
          </div>
        )}
        
        {statusEffects.vulnerable > 0 && (
          <div className="status-effect negative" title={`Vulnerable: Take ${statusEffects.vulnerable * 50}% more damage`}>
            <img className="status-icon" src={statusEffectIcons.vulnerable} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.vulnerable}</div>
          </div>
        )}
        
        {statusEffects.bleed > 0 && (
          <div className="status-effect negative" title={`Bleed: Take ${statusEffects.bleed} damage at the start of your turn`}>
            <img className="status-icon" src={statusEffectIcons.bleed} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.bleed}</div>
          </div>
        )}
        
        {statusEffects.poison > 0 && (
          <div className="status-effect negative" title={`Poison: Take ${statusEffects.poison} damage at the start of your turn`}>
            <img className="status-icon" src={statusEffectIcons.poison} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.poison}</div>
          </div>
        )}
        
        {statusEffects.energyNextTurn > 0 && (
          <div className="status-effect" title={`Energy Next Turn: Gain ${statusEffects.energyNextTurn} additional energy next turn`}>
            <img className="status-icon" src={statusEffectIcons.energyNextTurn} alt="" aria-hidden="true" />
            <div className="status-value">{statusEffects.energyNextTurn}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterDisplay; 