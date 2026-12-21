import React, { useState } from 'react';
import type { Card as CardType } from '../../game/core/types';
import { CardType as CardTypeEnum } from '../../game/core/types';
import { getCardArtPath } from '../../game/assets/artPaths';
import './Card.css';

interface CardProps {
  card: CardType;
  playable?: boolean;
  onClick?: (card: CardType) => void;
  isAnimating?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  card, 
  playable = false, 
  onClick,
  isAnimating = false 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = () => {
    if (playable && onClick) {
      onClick(card);
    }
  };
  
  // Determine card color based on type
  const getCardColor = () => {
    switch (card.type) {
      case CardTypeEnum.ATTACK:
        return 'card-attack';
      case CardTypeEnum.SKILL:
        return 'card-skill';
      case CardTypeEnum.POWER:
        return 'card-power';
      default:
        return '';
    }
  };
  
  return (
    <div 
      className={`card ${getCardColor()} ${playable ? 'playable' : ''} ${isHovered ? 'hovered' : ''} ${isAnimating ? 'animating' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-frame">
        <div className="card-topline">
          <div className="card-cost">{card.energyCost}</div>
          <div className="card-name">{card.name}</div>
        </div>
        <div className="card-type">{card.type}</div>
        <img className="card-art" src={getCardArtPath(card)} alt="" aria-hidden="true" />
        <div className="card-description">{card.description}</div>
        {card.flavorText && <div className="card-flavor-text">{card.flavorText}</div>}
      </div>
    </div>
  );
};

export default Card; 