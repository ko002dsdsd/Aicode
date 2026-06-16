import React from 'react';
import type { GameState, Position } from '../types';
import Tile from './Tile';
import ConnectionLine from './ConnectionLine';
import './GameBoard.css';

interface GameBoardProps {
  state: GameState;
  icons: string[];
  onSelectTile: (pos: Position) => void;
}

const TILE_SIZE = 56;
const GAP = 4;

const GameBoard: React.FC<GameBoardProps> = ({ state, icons, onSelectTile }) => {
  const isHintTile = (r: number, c: number) => {
    if (!state.hintPair) return false;
    const [a, b] = state.hintPair;
    return (a.row === r && a.col === c) || (b.row === r && b.col === c);
  };

  const isAnimatingTile = (r: number, c: number) => {
    if (!state.animatingTiles) return false;
    return state.animatingTiles.some(p => p.row === r && p.col === c);
  };

  const renderTiles = () => {
    const tiles: React.ReactNode[] = [];
    for (let r = 1; r <= state.rows; r++) {
      for (let c = 1; c <= state.cols; c++) {
        const val = state.grid[r - 1][c - 1];
        if (val === null) continue;
        tiles.push(
          <Tile
            key={`${r}-${c}`}
            row={r}
            col={c}
            icon={icons[val]}
            isSelected={
              state.selected?.row === r && state.selected?.col === c
            }
            isHinted={isHintTile(r, c)}
            isAnimating={isAnimatingTile(r, c)}
            onClick={onSelectTile}
          />
        );
      }
    }
    return tiles;
  };

  const style: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${state.cols}, ${TILE_SIZE}px)`,
    gridTemplateRows: `repeat(${state.rows}, ${TILE_SIZE}px)`,
    gap: `${GAP}px`,
    position: 'relative',
  };

  const svgStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    pointerEvents: 'none',
    width: '100%',
    height: '100%',
  };

  return (
    <div className="game-board" style={style}>
      {renderTiles()}
      <div style={svgStyle}>
        <ConnectionLine
          path={state.connectionPath}
          rows={state.rows}
          cols={state.cols}
          tileSize={TILE_SIZE}
          gap={GAP}
        />
      </div>
    </div>
  );
};

export default GameBoard;
