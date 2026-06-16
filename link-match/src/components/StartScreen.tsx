import React from 'react';
import { LEVELS } from '../types';
import './StartScreen.css';

interface StartScreenProps {
  unlockedLevels: number;
  stars: number[];
  onStartLevel: (levelIndex: number) => void;
  onBack?: () => void;
}

function renderStars(count: number): string {
  return '⭐'.repeat(count) + '☆'.repeat(3 - count);
}

const StartScreen: React.FC<StartScreenProps> = ({
  unlockedLevels, stars, onStartLevel, onBack,
}) => {
  return (
    <div className="start-screen">
      <div className="start-screen__header">
        {onBack && (
          <button className="start-screen__back" onClick={onBack}>
            ↩ 返回大厅
          </button>
        )}
        <h2 className="start-screen__title">连连看</h2>
      </div>

      <div className="start-screen__levels">
        {LEVELS.map((config, idx) => {
          const isUnlocked = idx < unlockedLevels;
          const desc = `${config.rows}×${config.cols} · ${config.iconCount} 种`;
          return (
            <button
              key={config.level}
              className={`level-btn ${isUnlocked ? '' : 'level-btn--locked'}`}
              onClick={() => isUnlocked && onStartLevel(idx)}
              disabled={!isUnlocked}
            >
              <span className="level-btn__num">第 {config.level} 关</span>
              <span className="level-btn__desc">{desc}</span>
              <span className="level-btn__stars">
                {isUnlocked ? renderStars(stars[idx]) : '🔒'}
              </span>
            </button>
          );
        })}
      </div>

      <p className="start-screen__hint">
        点击两个相同的图标，用不超过 2 个拐弯的路径连接即可消除
      </p>
    </div>
  );
};

export default StartScreen;
