import { System, Tag } from './engine/core/ecs.js';
import { Stage } from './engine/core/stage.js';
import { GameState } from './player.js';

export class Points {
  constructor(value = 100) {
    this.value = value;
  }
}

export class ScoreSystem extends System {
  stage = Stage.Last;

  init() {
    this.pointsQuery = this.query(Tag('dead'), Points);
    this.scoreElement = document.getElementById('score');
  }

  execute(delta) {
    const gameState = this.singleton.get(GameState);
    if (gameState.combo > 0) {
      gameState.comboTimer -= delta;
      if (gameState.comboTimer <= 0) {
        gameState.combo = 0;
        gameState.comboTimer = 0;
      }
    }
    this.pointsQuery.forEach((entity, dead, points) => {
      gameState.score += points.value;
      gameState.combo = (gameState.combo || 0) + 1;
      gameState.comboTimer = 2.8;
      if (gameState.combo > (gameState.bestCombo || 0)) {
        gameState.bestCombo = gameState.combo;
      }
      if ((gameState.combo === 5 || gameState.combo === 10 || gameState.combo === 15 || (gameState.combo >= 20 && gameState.combo % 10 === 0)) && typeof window.__claySpookyEvent === 'function') {
        window.__claySpookyEvent('combo', { combo: gameState.combo, score: gameState.score, level: gameState.level });
      }
    });
  }
}
