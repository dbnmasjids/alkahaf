import { useState, useEffect } from 'react';

export type DisplayMode = 'home' | 'dedicated';

interface DisplayModeState {
  insights: DisplayMode;
  audio: DisplayMode;
  welfare: DisplayMode;
}

const STORAGE_KEY = 'module-display-modes';

const defaultState: DisplayModeState = {
  insights: 'dedicated',
  audio: 'dedicated',
  welfare: 'dedicated'
};

export const useDisplayMode = () => {
  const [displayModes, setDisplayModes] = useState<DisplayModeState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(displayModes));
  }, [displayModes]);

  const updateDisplayMode = (module: keyof DisplayModeState, mode: DisplayMode) => {
    setDisplayModes(prev => ({
      ...prev,
      [module]: mode
    }));
  };

  return {
    displayModes,
    updateDisplayMode
  };
};