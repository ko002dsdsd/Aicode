import React from 'react';
import type { Position } from '../types';
import './Tile.css';

interface TileProps {
  row: number;
  col: number;
  icon: string;
  isSelected: boolean;
  isHinted: boolean;
  isAnimating: boolean;
  onClick: (pos: Position) => void;
}

const Tile: React.FC<TileProps> = ({
  row, col, icon, isSelected, isHinted, isAnimating, onClick,
}) => {
  const classes = [
    'tile',
    isSelected ? 'tile--selected' : '',
    isHinted ? 'tile--hinted' : '',
    isAnimating ? 'tile--animating' : '',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      onClick={() => onClick({ row, col })}
    >
      <span className="tile__icon">{icon}</span>
    </div>
  );
};

export default React.memo(Tile);
