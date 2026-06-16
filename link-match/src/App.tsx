import React, { useEffect, useMemo } from 'react';
import { useGameReducer } from './useGameReducer';
import { LEVELS, ALL_ICONS } from './types';
import { findAnyMatch } from './gameLogic';
import GameHub from './components/GameHub';
import GameBoard from './components/GameBoard';
import InfoPanel from './components/InfoPanel';
import ControlPanel from './components/ControlPanel';
import GameOverlay from './components/GameOverlay';
import './App.css';

const App: React.FC = () => {
  const {
    state,
    startLevel,
    selectTile,
    clearMatch,
    useHint,
    clearHint,
    doShuffle,
    useBomb,
    backToMenu,
  } = useGameReducer();

  useEffect(() => {
    if (state.animatingTiles) {
      const t = setTimeout(() => clearMatch(), 350);
      return () => clearTimeout(t);
    }
  }, [state.animatingTiles]);

  useEffect(() => {
    if (state.hintPair) {
      const t = setTimeout(() => clearHint(), 1500);
      return () => clearTimeout(t);
    }
  }, [state.hintPair]);

  const needAutoShuffle = useMemo(() => {
    if (state.phase !== 'playing') return false;
    if (state.animatingTiles) return false;
    const remaining = state.grid.flat().filter(c => c !== null).length;
    if (remaining === 0) return false;
    return findAnyMatch(state.grid, state.rows, state.cols) === null;
  }, [state.grid, state.rows, state.cols, state.phase, state.animatingTiles]);

  useEffect(() => {
    if (needAutoShuffle) {
      doShuffle();
    }
  }, [needAutoShuffle]);

  const icons = useMemo(
    () => ALL_ICONS.slice(0, LEVELS[state.levelIndex]?.iconCount ?? 8),
    [state.levelIndex]
  );

  if (state.phase === 'menu') {
    return (
      <div className="app">
        <GameHub
          unlockedLevels={state.unlockedLevels}
          stars={state.stars}
          onStartLevel={startLevel}
          onBackToHub={() => {}}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <InfoPanel state={state} />
      <GameBoard
        state={state}
        icons={icons}
        onSelectTile={selectTile}
      />
      <ControlPanel
        items={state.items}
        onHint={useHint}
        onShuffle={doShuffle}
        onBomb={useBomb}
        onBack={backToMenu}
      />
      <GameOverlay
        phase={state.phase}
        levelIndex={state.levelIndex}
        score={state.score}
        elapsed={state.elapsed}
        stars={state.stars}
        unlockedLevels={state.unlockedLevels}
        onNextLevel={() => startLevel(state.levelIndex + 1)}
        onReplay={() => startLevel(state.levelIndex)}
        onBackToMenu={backToMenu}
      />
    </div>
  );
};

export default App;
