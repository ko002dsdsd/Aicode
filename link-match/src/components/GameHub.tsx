import React, { useState } from 'react';
import StartScreen from './StartScreen';
import './GameHub.css';

interface GameHubProps {
  unlockedLevels: number;
  stars: number[];
  onStartLevel: (levelIndex: number) => void;
  onBackToHub: () => void;
}

const GameHub: React.FC<GameHubProps> = ({
  unlockedLevels, stars, onStartLevel, onBackToHub,
}) => {
  const [view, setView] = useState<'hub' | 'level_select'>('hub');

  if (view === 'level_select') {
    return (
      <StartScreen
        unlockedLevels={unlockedLevels}
        stars={stars}
        onStartLevel={onStartLevel}
        onBack={() => setView('hub')}
      />
    );
  }

  const openSnake = () => {
    window.open('/snake.html', '_blank');
  };

  return (
    <div className="game-hub">
      <h1 className="game-hub__title">🎮 游戏大全</h1>
      <p className="game-hub__subtitle">选择一个游戏开始吧</p>

      <div className="game-hub__grid">
        <button className="game-card" onClick={() => setView('level_select')}>
          <div className="game-card__icon">🔗</div>
          <div className="game-card__info">
            <span className="game-card__name">连连看</span>
            <span className="game-card__desc">经典消除 · 5 个关卡 · 道具丰富</span>
          </div>
          <div className="game-card__arrow">▶</div>
        </button>

        <button className="game-card" onClick={openSnake}>
          <div className="game-card__icon">🐍</div>
          <div className="game-card__info">
            <span className="game-card__name">贪吃蛇</span>
            <span className="game-card__desc">经典街机 · 无尽模式 · 挑战高分</span>
          </div>
          <div className="game-card__arrow">▶</div>
        </button>

        <div className="game-card game-card--coming">
          <div className="game-card__icon">❓</div>
          <div className="game-card__info">
            <span className="game-card__name">更多游戏</span>
            <span className="game-card__desc">即将上线，敬请期待</span>
          </div>
          <div className="game-card__arrow">🔒</div>
        </div>
      </div>
    </div>
  );
};

export default GameHub;
