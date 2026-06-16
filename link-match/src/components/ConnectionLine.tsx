import React, { useMemo } from 'react';
import type { Position } from '../types';
import './ConnectionLine.css';

interface ConnectionLineProps {
  path: Position[] | null;
  rows: number;
  cols: number;
  tileSize: number;
  gap: number;
}

const ConnectionLine: React.FC<ConnectionLineProps> = ({
  path, rows, cols, tileSize, gap,
}) => {
  const points = useMemo(() => {
    if (!path) return '';
    return path.map(p => {
      const x = (p.col - 0.5) * (tileSize + gap);
      const y = (p.row - 0.5) * (tileSize + gap);
      return `${x},${y}`;
    }).join(' ');
  }, [path, tileSize, gap]);

  if (!path) return null;

  const totalW = cols * (tileSize + gap) - gap;
  const totalH = rows * (tileSize + gap) - gap;

  return (
    <svg
      className="connection-line"
      viewBox={`0 0 ${totalW} ${totalH}`}
    >
      <polyline
        points={points}
        fill="none"
        stroke="#00e5ff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="8 4"
      />
    </svg>
  );
};

export default React.memo(ConnectionLine);
