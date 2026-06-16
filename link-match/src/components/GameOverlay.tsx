import React from 'react';
import { LEVELS } from '../types';
import './GameOverlay.css';

interface GameOverlayProps {
  phase: 'won' | 'lost' | 'menu';
  levelIndex: number;
  score: number;
  elapsed: number;
  stars: number[];
  unlockedLevels: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onBackToMenu: () => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function renderStars(count: number): string {
  return '⭐'.repeat(count) + '☆'.repeat(3 - count);
}

const GameOverlay: React.FC<GameOverlayProps> = ({
  phase,
  levelIndex,
  score,
  elapsed,
  stars,
  unlockedLevels,
  onNextLevel,
  onReplay,
  onBackToMenu,
}) => {
  if (phase !== 'won' && phase !== 'lost') return null;

  const isWon = phase === 'won';
  const hasNextLevel = levelIndex + 1 < LEVELS.length && levelIndex + 1 < unlockedLevels;

  return (
    <div className="game-overlay">
      <div className="game-overlay__card">
        <div className="game-overlay__icon">
          {isWon ? '🎉' : '😞'}
        </div>
        <h2 className="game-overlay__title">
          {isWon ? '恭喜通关！' : '时间耗尽'}
        </h2>
        <p className="game-overlay__level">第 {LEVELS[levelIndex].level} 关</p>

        {isWon && (
          <div className="game-overlay__stars">
            {renderStars(stars[levelIndex])}
          </div>
        )}

        <div className="game-overlay__stats">
          <div className="game-overlay__stat">
            <span>得分</span>
            <strong>{score}</strong>
          </div>
          <div className="game-overlay__stat">
            <span>用时</span>
            <strong>{formatTime(elapsed)}</strong>
          </div>
        </div>

        <div className="game-overlay__actions">
          {isWon && hasNextLevel && (
            <button className="overlay-btn overlay-btn--next" onClick={onNextLevel}>
              下一关 ▶
            </button>
          )}
          <button className="overlay-btn overlay-btn--replay" onClick={onReplay}>
            重玩本关 🔄
          </button>
          <button className="overlay-btn overlay-btn--menu" onClick={onBackToMenu}>
            返回菜单
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverlay;
