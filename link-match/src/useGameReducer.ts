// 连连看 — 状态管理

import { useReducer, useCallback, useRef, useEffect } from 'react';
import { LEVELS } from './types';
import type { GameState, Position } from './types';
import {
  findPath, findAnyMatch, generateGrid, shuffleGrid, countRemaining,
} from './gameLogic';

// ── Action ──

type Action =
  | { type: 'START_LEVEL'; levelIndex: number }
  | { type: 'SELECT_TILE'; pos: Position }
  | { type: 'CLEAR_MATCH' }
  | { type: 'USE_HINT' }
  | { type: 'CLEAR_HINT' }
  | { type: 'SHUFFLE' }
  | { type: 'USE_BOMB' }
  | { type: 'TICK' }
  | { type: 'BACK_TO_MENU' };

// ── 初始值 ──

function createInitialState(levelIndex: number): GameState {
  const config = LEVELS[levelIndex];
  const { grid } = generateGrid(config);
  return {
    phase: 'playing',
    levelIndex,
    grid,
    rows: config.rows,
    cols: config.cols,
    selected: null,
    score: 0,
    elapsed: 0,
    combo: 0,
    items: { hint: 3, shuffle: 2, bomb: 1 },
    hintPair: null,
    connectionPath: null,
    animatingTiles: null,
    unlockedLevels: 1,
    stars: [0, 0, 0, 0, 0],
    lastMatchTime: 0,
  };
}

// ── Reducer ──

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START_LEVEL': {
      return createInitialState(action.levelIndex);
    }

    case 'SELECT_TILE': {
      if (state.animatingTiles) return state;
      const { pos } = action;
      const { grid, rows, cols, selected } = state;

      if (selected && selected.row === pos.row && selected.col === pos.col) {
        return { ...state, selected: null };
      }

      if (!selected) {
        return { ...state, selected: pos };
      }

      const path = findPath(grid, selected, pos, rows, cols);
      if (path) {
        const combo = state.combo + 1;
        const multiplier = Math.min(combo, 6) * 0.5 + 0.5;
        const speedBonus = (state.elapsed - state.lastMatchTime) < 3 ? 5 : 0;
        const points = Math.round(10 * multiplier) + speedBonus;

        return {
          ...state,
          selected: null,
          connectionPath: path,
          animatingTiles: [selected, pos],
          combo,
          score: state.score + points,
          lastMatchTime: state.elapsed,
          hintPair: null,
        };
      }

      return { ...state, selected: pos, combo: 0 };
    }

    case 'CLEAR_MATCH': {
      if (!state.animatingTiles) return state;
      const newGrid = state.grid.map(row => [...row]);
      for (const pos of state.animatingTiles) {
        newGrid[pos.row - 1][pos.col - 1] = null;
      }

      const remaining = countRemaining(newGrid);
      if (remaining === 0) {
        const config = LEVELS[state.levelIndex];
        let stars = 1;
        if (state.elapsed <= config.star3) stars = 3;
        else if (state.elapsed <= config.star2) stars = 2;

        const newStars = [...state.stars];
        newStars[state.levelIndex] = Math.max(newStars[state.levelIndex], stars);

        return {
          ...state,
          grid: newGrid,
          connectionPath: null,
          animatingTiles: null,
          phase: 'won',
          stars: newStars,
          unlockedLevels: Math.max(state.unlockedLevels, state.levelIndex + 2),
        };
      }

      return {
        ...state,
        grid: newGrid,
        connectionPath: null,
        animatingTiles: null,
      };
    }

    case 'USE_HINT': {
      if (state.items.hint <= 0) return state;
      const match = findAnyMatch(state.grid, state.rows, state.cols);
      if (!match) return state;
      return {
        ...state,
        items: { ...state.items, hint: state.items.hint - 1 },
        hintPair: match,
        combo: 0,
        selected: null,
      };
    }

    case 'CLEAR_HINT':
      return { ...state, hintPair: null };

    case 'SHUFFLE': {
      if (state.items.shuffle <= 0) return state;
      let newGrid = shuffleGrid(state.grid, state.rows, state.cols);
      for (let attempt = 0; attempt < 100; attempt++) {
        if (findAnyMatch(newGrid, state.rows, state.cols)) break;
        newGrid = shuffleGrid(newGrid, state.rows, state.cols);
      }
      return {
        ...state,
        grid: newGrid,
        items: { ...state.items, shuffle: state.items.shuffle - 1 },
        selected: null,
        combo: 0,
      };
    }

    case 'USE_BOMB': {
      if (state.items.bomb <= 0) return state;
      const match = findAnyMatch(state.grid, state.rows, state.cols);
      if (!match) return state;
      const [p1, p2] = match;
      const newGrid = state.grid.map(row => [...row]);
      newGrid[p1.row - 1][p1.col - 1] = null;
      newGrid[p2.row - 1][p2.col - 1] = null;

      const remaining = countRemaining(newGrid);
      if (remaining === 0) {
        const config = LEVELS[state.levelIndex];
        let stars = 1;
        if (state.elapsed <= config.star3) stars = 3;
        else if (state.elapsed <= config.star2) stars = 2;
        const newStars = [...state.stars];
        newStars[state.levelIndex] = Math.max(newStars[state.levelIndex], stars);
        return {
          ...state,
          grid: newGrid,
          items: { ...state.items, bomb: state.items.bomb - 1 },
          combo: 0,
          selected: null,
          phase: 'won',
          stars: newStars,
          unlockedLevels: Math.max(state.unlockedLevels, state.levelIndex + 2),
        };
      }

      return {
        ...state,
        grid: newGrid,
        items: { ...state.items, bomb: state.items.bomb - 1 },
        combo: 0,
        selected: null,
      };
    }

    case 'TICK':
      return { ...state, elapsed: state.elapsed + 1 };

    case 'BACK_TO_MENU':
      return {
        ...state,
        phase: 'menu',
        selected: null,
        hintPair: null,
        connectionPath: null,
        animatingTiles: null,
      };

    default:
      return state;
  }
}

// ── Hook ──

export function useGameReducer() {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    phase: 'menu' as const,
    levelIndex: 0,
    grid: [],
    rows: 0,
    cols: 0,
    selected: null,
    score: 0,
    elapsed: 0,
    combo: 0,
    items: { hint: 3, shuffle: 2, bomb: 1 },
    hintPair: null,
    connectionPath: null,
    animatingTiles: null,
    unlockedLevels: 1,
    stars: [0, 0, 0, 0, 0],
    lastMatchTime: 0,
  }));

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (state.phase === 'playing') {
      timerRef.current = window.setInterval(() => dispatch({ type: 'TICK' }), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.phase, state.levelIndex]);

  const startLevel = useCallback((levelIndex: number) => {
    dispatch({ type: 'START_LEVEL', levelIndex });
  }, []);

  const selectTile = useCallback((pos: Position) => {
    dispatch({ type: 'SELECT_TILE', pos });
  }, []);

  const clearMatch = useCallback(() => dispatch({ type: 'CLEAR_MATCH' }), []);
  const useHint = useCallback(() => dispatch({ type: 'USE_HINT' }), []);
  const clearHint = useCallback(() => dispatch({ type: 'CLEAR_HINT' }), []);
  const doShuffle = useCallback(() => dispatch({ type: 'SHUFFLE' }), []);
  const useBomb = useCallback(() => dispatch({ type: 'USE_BOMB' }), []);
  const backToMenu = useCallback(() => dispatch({ type: 'BACK_TO_MENU' }), []);

  return {
    state,
    startLevel,
    selectTile,
    clearMatch,
    useHint,
    clearHint,
    doShuffle,
    useBomb,
    backToMenu,
  };
}
