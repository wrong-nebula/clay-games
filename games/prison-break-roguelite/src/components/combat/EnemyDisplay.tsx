import React from 'react';
import type { Enemy } from '../../game/core/types';
import { statusEffectIcons } from '../../game/assets/artPaths';
import './EnemyDisplay.css';

interface EnemyDisplayProps {
  enemy: Enemy;
  'data-enemy-id'?: string;
}

const EnemyDisplay: React.FC<EnemyDisplayProps> = ({ enemy, ...props }) => {
  // Calculate health percentage for the health bar
  const healthPercentage = Math.max(0, Math.min(100, (enemy.stats.currentHealth / enemy.stats.maxHealth) * 100));
  
  // Get intent icon based on intent type
  const getIntentIcon = () => {
    switch (enemy.intent.type) {
      case 'ATTACK':
        return '⚔️';
      case 'DEFEND':
        return '🛡️';
      case 'BUFF':
        return '💪';
      case 'DEBUFF':
        return '☠️';
      case 'SPECIAL':
        return '✨';
      default:
        return '❓';
    }
  };
  
  // Get status effects from enemy
  const statusEffects = enemy.statusEffects || {
    strength: 0,
    dexterity: 0,
    weak: 0,
    vulnerable: 0,
    bleed: 0,
    poison: 0
  };

  const getStatusTitle = (status: string, value: number) => {
    switch (status) {
      case 'strength':
        return `Strength ${value}: attacks deal ${value} extra damage.`;
      case 'dexterity':
        return `Dexterity ${value}: defense effects gain ${value} extra block.`;
      case 'weak':
        return `Weak ${value}: this enemy deals 25% less attack damage while it lasts.`;
      case 'vulnerable':
        return `Vulnerable ${value}: this enemy takes 50% more attack damage while it lasts.`;
      case 'bleed':
        return `Bleed ${value}: takes ${value} damage at the start of its turn, then Bleed drops by 1.`;
      case 'poison':
        return `Poison ${value}: takes ${value} damage at the start of its turn, then Poison drops by 1.`;
      default:
        return `${status}: ${value}`;
    }
  };
  
  return (
    <div className="enemy-display" data-enemy-id={enemy.id} {...props}>
      <div className="enemy-intent">
        <div className="intent-icon">{getIntentIcon()}</div>
        <div className="intent-value">{enemy.intent.value}</div>
      </div>
      
      <div className="enemy-portrait">
        {enemy.imageUrl ? (
          <img src={enemy.imageUrl} alt={enemy.name} />
        ) : (
          <div className="enemy-placeholder">👹</div>
        )}
      </div>
      
      <div className="enemy-info">
        <div className="enemy-name">{enemy.name}</div>
        
        <div className="health-bar-container">
          <div className="health-bar" style={{ width: `${healthPercentage}%` }}></div>
          <div className="health-text">
            {enemy.stats.currentHealth} / {enemy.stats.maxHealth}
          </div>
        </div>
        
        {enemy.stats.block > 0 && (
          <div className="block-indicator">
            <div className="block-icon">🛡️</div>
            <div className="block-value">{enemy.stats.block}</div>
          </div>
        )}
      </div>
      
      {/* Status effects */}
      <div className="status-effects">
        {statusEffects.strength > 0 && (
          <div className="status-effect" title={getStatusTitle('strength', statusEffects.strength)}>
            <img className="status-icon" src={statusEffectIcons.strength} alt="Strength" />
            <span className="status-label">STR</span>
            <div className="status-value">{statusEffects.strength}</div>
          </div>
        )}
        
        {statusEffects.dexterity > 0 && (
          <div className="status-effect" title={getStatusTitle('dexterity', statusEffects.dexterity)}>
            <img className="status-icon" src={statusEffectIcons.dexterity} alt="Dexterity" />
            <span className="status-label">DEX</span>
            <div className="status-value">{statusEffects.dexterity}</div>
          </div>
        )}
        
        {statusEffects.weak > 0 && (
          <div className="status-effect negative" title={getStatusTitle('weak', statusEffects.weak)}>
            <img className="status-icon" src={statusEffectIcons.weak} alt="Weak" />
            <span className="status-label">WEAK</span>
            <div className="status-value">{statusEffects.weak}</div>
          </div>
        )}
        
        {statusEffects.vulnerable > 0 && (
          <div className="status-effect negative" title={getStatusTitle('vulnerable', statusEffects.vulnerable)}>
            <img className="status-icon" src={statusEffectIcons.vulnerable} alt="Vulnerable" />
            <span className="status-label">VULN</span>
            <div className="status-value">{statusEffects.vulnerable}</div>
          </div>
        )}
        
        {statusEffects.bleed > 0 && (
          <div className="status-effect negative" title={getStatusTitle('bleed', statusEffects.bleed)}>
            <img className="status-icon" src={statusEffectIcons.bleed} alt="Bleed" />
            <span className="status-label">BLEED</span>
            <div className="status-value">{statusEffects.bleed}</div>
          </div>
        )}
        
        {statusEffects.poison > 0 && (
          <div className="status-effect negative" title={getStatusTitle('poison', statusEffects.poison)}>
            <img className="status-icon" src={statusEffectIcons.poison} alt="Poison" />
            <span className="status-label">POIS</span>
            <div className="status-value">{statusEffects.poison}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnemyDisplay; 