import React, { useState, useEffect } from 'react';
import type { Character } from '../../../game/core/types';
import './IntroView.css';

interface IntroViewProps {
  onComplete: () => void;
  character: Character | null;
}

// Story lines that display one by one
const storyLines = [
  { text: "Blackstone Penitentiary.", delay: 0, type: 'location' },
  { text: "Maximum security. No one has ever escaped.", delay: 1500, type: 'narration' },
  { text: "Until tonight.", delay: 3500, type: 'dramatic' },
  { text: "A riot has broken out in Cell Block D.", delay: 5500, type: 'narration' },
  { text: "The power grid is failing. Guards are overwhelmed.", delay: 7500, type: 'narration' },
  { text: "This is your only chance.", delay: 9500, type: 'dramatic' },
];

const IntroView: React.FC<IntroViewProps> = ({ onComplete, character }) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);
  const [showCharacterIntro, setShowCharacterIntro] = useState(false);
  const [canSkip, setCanSkip] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Progress through story lines
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    
    // Show each line at its delay
    storyLines.forEach((line, index) => {
      const timer = setTimeout(() => {
        setCurrentLineIndex(index);
      }, line.delay);
      timers.push(timer);
    });

    // Show character intro after story
    const charTimer = setTimeout(() => {
      setShowCharacterIntro(true);
    }, 11500);
    timers.push(charTimer);

    // Enable skip after a short delay
    const skipTimer = setTimeout(() => {
      setCanSkip(true);
    }, 2000);
    timers.push(skipTimer);

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, []);

  const handleContinue = () => {
    if (isComplete) return;
    setIsComplete(true);
    onComplete();
  };

  const handleSkip = () => {
    if (!canSkip || isComplete) return;
    setCurrentLineIndex(storyLines.length - 1);
    setShowCharacterIntro(true);
  };

  // Get character-specific intro text
  const getCharacterIntro = (): string[] => {
    if (!character) return ["You must escape."];
    
    const intros: Record<string, string[]> = {
      'prisoner': [
        `You are ${character.name}.`,
        "Wrongfully convicted, but survival has made you resourceful.",
        "You know this prison's secrets better than anyone.",
        "It's time to prove your innocence — from the outside."
      ],
      'guard': [
        `You are ${character.name}.`,
        "Once you wore the uniform. Now you're on the other side of the bars.",
        "You know the patrol routes, the blind spots, the weaknesses.",
        "Tonight, that knowledge becomes your weapon."
      ],
      'warden': [
        `You are ${character.name}.`,
        "You ran this place. You built its systems. You know every flaw.",
        "Now those above you want you silenced — permanently.",
        "Time to use your own creation against them."
      ],
      default: [
        `You are ${character.name}.`,
        "The chaos of the riot is your cover.",
        "Every floor between you and freedom is crawling with danger.",
        "But you've survived this long. You can survive this."
      ]
    };

    return intros[character.id] || intros.default;
  };

  const characterIntroLines = getCharacterIntro();

  return (
    <div className="intro-view">
      <div className="intro-background">
        <div className="prison-atmosphere" />
        <div className="alarm-flash" />
      </div>

      <div className="intro-content">
        {/* Story narration */}
        <div className="story-container">
          {storyLines.map((line, index) => (
            <div 
              key={index}
              className={`story-line ${line.type} ${index <= currentLineIndex ? 'visible' : ''}`}
            >
              {line.text}
            </div>
          ))}
        </div>

        {/* Character introduction */}
        {showCharacterIntro && (
          <div className="character-intro">
            <div className="character-portrait-large">
              {character?.imageUrl ? (
                <img src={character.imageUrl} alt={character.name} />
              ) : (
                <div className="portrait-placeholder">
                  {character?.name.charAt(0) || '?'}
                </div>
              )}
            </div>
            <div className="character-story">
              {characterIntroLines.map((line, index) => (
                <p 
                  key={index} 
                  className="char-intro-line"
                  style={{ animationDelay: `${index * 0.8}s` }}
                >
                  {line}
                </p>
              ))}
            </div>
            <button 
              className="begin-button game-button primary"
              onClick={handleContinue}
            >
              Begin Your Escape
            </button>
          </div>
        )}

        {/* Skip hint */}
        {canSkip && !showCharacterIntro && (
          <button className="skip-button" onClick={handleSkip}>
            Skip →
          </button>
        )}
      </div>
    </div>
  );
};

export default IntroView;
