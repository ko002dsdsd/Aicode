// 连连看 — 核心逻辑

import { ALL_ICONS } from './types';
import type { Position, LevelConfig } from './types';

type Grid = (number | null)[][];

// ── 网格辅助 ──

function isOccupied(grid: Grid, row: number, col: number, rows: number, cols: number): boolean {
  if (row < 1 || row > rows || col < 1 || col > cols) return false;
  return grid[row - 1][col - 1] !== null;
}

function isLineClear(
  grid: Grid,
  r1: number, c1: number,
  r2: number, c2: number,
  rows: number, cols: number,
): boolean {
  if (r1 === r2) {
    const [minC, maxC] = c1 < c2 ? [c1, c2] : [c2, c1];
    for (let c = minC + 1; c < maxC; c++) {
      if (isOccupied(grid, r1, c, rows, cols)) return false;
    }
    return true;
  }
  if (c1 === c2) {
    const [minR, maxR] = r1 < r2 ? [r1, r2] : [r2, r1];
    for (let r = minR + 1; r < maxR; r++) {
      if (isOccupied(grid, r, c1, rows, cols)) return false;
    }
    return true;
  }
  return false;
}

// ── 路径查找 (0/1/2 拐) ──

export function findPath(
  grid: Grid,
  p1: Position,
  p2: Position,
  rows: number,
  cols: number,
): Position[] | null {
  const r1 = p1.row, c1 = p1.col;
  const r2 = p2.row, c2 = p2.col;

  if (r1 === r2 && c1 === c2) return null;
  if (grid[r1 - 1][c1 - 1] !== grid[r2 - 1][c2 - 1]) return null;

  // 0-turn
  if ((r1 === r2 || c1 === c2) && isLineClear(grid, r1, c1, r2, c2, rows, cols)) {
    return [p1, p2];
  }

  // 1-turn: L shape
  if (!isOccupied(grid, r1, c2, rows, cols) &&
      isLineClear(grid, r1, c1, r1, c2, rows, cols) &&
      isLineClear(grid, r1, c2, r2, c2, rows, cols)) {
    return [p1, { row: r1, col: c2 }, p2];
  }
  if (!isOccupied(grid, r2, c1, rows, cols) &&
      isLineClear(grid, r1, c1, r2, c1, rows, cols) &&
      isLineClear(grid, r2, c1, r2, c2, rows, cols)) {
    return [p1, { row: r2, col: c1 }, p2];
  }

  // 2-turn: HVH
  for (let mc = 0; mc <= cols + 1; mc++) {
    if (!isOccupied(grid, r1, mc, rows, cols) &&
        !isOccupied(grid, r2, mc, rows, cols) &&
        isLineClear(grid, r1, c1, r1, mc, rows, cols) &&
        isLineClear(grid, r1, mc, r2, mc, rows, cols) &&
        isLineClear(grid, r2, mc, r2, c2, rows, cols)) {
      return [p1, { row: r1, col: mc }, { row: r2, col: mc }, p2];
    }
  }
  // 2-turn: VHV
  for (let mr = 0; mr <= rows + 1; mr++) {
    if (!isOccupied(grid, mr, c1, rows, cols) &&
        !isOccupied(grid, mr, c2, rows, cols) &&
        isLineClear(grid, r1, c1, mr, c1, rows, cols) &&
        isLineClear(grid, mr, c1, mr, c2, rows, cols) &&
        isLineClear(grid, mr, c2, r2, c2, rows, cols)) {
      return [p1, { row: mr, col: c1 }, { row: mr, col: c2 }, p2];
    }
  }

  return null;
}

// ── 查找任意一对可消方块 ──

export function findAnyMatch(
  grid: Grid,
  rows: number,
  cols: number,
): [Position, Position] | null {
  const tiles: { pos: Position; type: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== null) {
        tiles.push({ pos: { row: r + 1, col: c + 1 }, type: grid[r][c]! });
      }
    }
  }

  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i].type === tiles[j].type) {
        const path = findPath(grid, tiles[i].pos, tiles[j].pos, rows, cols);
        if (path) return [tiles[i].pos, tiles[j].pos];
      }
    }
  }
  return null;
}

// ── 棋盘生成 ──

export function generateGrid(config: LevelConfig): { grid: Grid; icons: string[] } {
  const { rows, cols, iconCount } = config;
  const total = rows * cols;
  const pairs = total / 2;
  const icons = ALL_ICONS.slice(0, iconCount);

  const flat: number[] = [];
  for (let i = 0; i < pairs; i++) {
    const type = i % iconCount;
    flat.push(type, type);
  }

  // Fisher-Yates
  for (let i = flat.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }

  const grid: Grid = [];
  for (let r = 0; r < rows; r++) {
    grid.push(flat.slice(r * cols, (r + 1) * cols));
  }

  return { grid, icons };
}

// ── 洗牌 (保留空格) ──

export function shuffleGrid(grid: Grid, rows: number, cols: number): Grid {
  const flat: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== null) flat.push(grid[r][c]!);
    }
  }

  for (let i = flat.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }

  const newGrid: Grid = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const row: (number | null)[] = [];
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== null) {
        row.push(flat[idx++]);
      } else {
        row.push(null);
      }
    }
    newGrid.push(row);
  }

  return newGrid;
}

// ── 计数 ──

export function countRemaining(grid: Grid): number {
  let count = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell !== null) count++;
    }
  }
  return count;
}
