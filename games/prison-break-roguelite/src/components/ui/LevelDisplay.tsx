import React from 'react';
import { useGameStore } from '../../game/state/gameStore';
import './LevelDisplay.css';

const LevelDisplay: React.FC = () => {
  const { getLevelingData } = useGameStore();
  const levelData = getLevelingData();
  
  // Calculate XP progress percentage
  const xpPercentage = Math.min(100, Math.max(0, (levelData.currentXP / levelData.xpToNextLevel) * 100));
  
  return (
    <div className="level-display">
      <div className="level-badge">
        <span className="level-number">{levelData.level}</span>
      </div>
      <div className="level-info">
        <div className="level-text">Level {levelData.level}</div>
        <div className="xp-bar-container">
          <div className="xp-bar" style={{ width: `${xpPercentage}%` }}></div>
          <div className="xp-text">
            {levelData.currentXP} / {levelData.xpToNextLevel} XP
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelDisplay; 