// 连连看 — 类型定义

export interface Position {
  row: number; // 1-based
  col: number; // 1-based
}

export interface LevelConfig {
  level: number;
  rows: number;
  cols: number;
  iconCount: number;
  star3: number; // 3 星时限 (秒)
  star2: number; // 2 星时限 (秒)
}

export const LEVELS: LevelConfig[] = [
  { level: 1, rows: 6, cols: 8, iconCount: 8,  star3: 30, star2: 60 },
  { level: 2, rows: 8, cols: 8, iconCount: 12, star3: 45, star2: 90 },
  { level: 3, rows: 8, cols: 10, iconCount: 16, star3: 60, star2: 120 },
  { level: 4, rows: 10, cols: 10, iconCount: 20, star3: 80, star2: 150 },
  { level: 5, rows: 10, cols: 12, iconCount: 24, star3: 100, star2: 180 },
];

export const ALL_ICONS = [
  '🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🍒', '🥝',
  '🍌', '🍉', '🍍', '🥭', '🍈', '🫐', '🥥', '🍐',
  '🌶️', '🥕', '🌽', '🥑', '🧅', '🍄', '🥜', '🍞',
];

export interface ItemCounts {
  hint: number;
  shuffle: number;
  bomb: number;
}

export type Phase = 'menu' | 'playing' | 'won' | 'lost';

export interface GameState {
  phase: Phase;
  levelIndex: number;
  grid: (number | null)[][];
  rows: number;
  cols: number;
  selected: Position | null;
  score: number;
  elapsed: number;
  combo: number;
  items: ItemCounts;
  hintPair: [Position, Position] | null;
  connectionPath: Position[] | null;
  animatingTiles: Position[] | null;
  unlockedLevels: number;
  stars: number[];
  lastMatchTime: number;
}
