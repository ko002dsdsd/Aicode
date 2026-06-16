import React from 'react';
import type { GameState } from '../types';
import { LEVELS } from '../types';
import './InfoPanel.css';

interface InfoPanelProps {
  state: GameState;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ state }) => {
  const config = LEVELS[state.levelIndex];

  return (
    <div className="info-panel">
      <div className="info-panel__item">
        <span className="info-panel__label">关卡</span>
        <span className="info-panel__value">{config.level}</span>
      </div>
      <div className="info-panel__item">
        <span className="info-panel__label">分数</span>
        <span className="info-panel__value info-panel__value--score">{state.score}</span>
      </div>
      <div className="info-panel__item">
        <span className="info-panel__label">时间</span>
        <span className="info-panel__value">{formatTime(state.elapsed)}</span>
      </div>
      {state.combo > 1 && (
        <div className="info-panel__item">
          <span className="info-panel__label">连击</span>
          <span className="info-panel__value info-panel__value--combo">x{state.combo}</span>
        </div>
      )}
    </div>
  );
};

export default InfoPanel;
