import React from 'react';
import type { ItemCounts } from '../types';
import './ControlPanel.css';

interface ControlPanelProps {
  items: ItemCounts;
  onHint: () => void;
  onShuffle: () => void;
  onBomb: () => void;
  onBack: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  items, onHint, onShuffle, onBomb, onBack,
}) => {
  return (
    <div className="control-panel">
      <button
        className="ctrl-btn ctrl-btn--hint"
        onClick={onHint}
        disabled={items.hint <= 0}
        title="提示 (显示一对可消除的方块)"
      >
        💡 提示 <span className="ctrl-btn__count">{items.hint}</span>
      </button>
      <button
        className="ctrl-btn ctrl-btn--shuffle"
        onClick={onShuffle}
        disabled={items.shuffle <= 0}
        title="洗牌 (重排剩余方块)"
      >
        🔀 洗牌 <span className="ctrl-btn__count">{items.shuffle}</span>
      </button>
      <button
        className="ctrl-btn ctrl-btn--bomb"
        onClick={onBomb}
        disabled={items.bomb <= 0}
        title="炸弹 (自动消除一对)"
      >
        💣 炸弹 <span className="ctrl-btn__count">{items.bomb}</span>
      </button>
      <button
        className="ctrl-btn ctrl-btn--back"
        onClick={onBack}
        title="返回菜单"
      >
        ↩ 返回
      </button>
    </div>
  );
};

export default ControlPanel;
