import React from 'react';
import type { Card as CardType } from '../../game/core/types';
import Card from './Card';
import './Hand.css';

interface HandProps {
  cards: CardType[];
  energy: number;
  onCardPlay: (card: CardType) => void;
  animatingCardId?: string | null;
  disabled?: boolean;
}

const Hand: React.FC<HandProps> = ({ 
  cards, 
  energy, 
  onCardPlay, 
  animatingCardId = null,
  disabled = false 
}) => {
  const handleCardClick = (card: CardType) => {
    // Don't allow playing cards if hand is disabled
    if (disabled) return;
    
    // Check if player has enough energy to play the card
    if (energy >= card.energyCost) {
      onCardPlay(card);
    }
  };

  return (
    <div className="hand-container">
      <div className="hand">
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            playable={!disabled && energy >= card.energyCost}
            onClick={handleCardClick}
            isAnimating={card.id === animatingCardId}
          />
        ))}
      </div>
    </div>
  );
};

export default Hand; 