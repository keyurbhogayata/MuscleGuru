import { useCallback, useEffect, useState } from 'react';
import type { DrawingMode } from '../types/exercise';

const STORAGE_KEY = 'muscleguru_drawing_mode';

function readInitialMode(): DrawingMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'vector' || saved === 'anatomy') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'vector'; // Confirmed default: Clean Vector first
}

export function useDrawingMode(): [DrawingMode, (next: DrawingMode) => void] {
  const [mode, setModeState] = useState<DrawingMode>(readInitialMode);

  const setMode = useCallback((next: DrawingMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'vector' || event.newValue === 'anatomy')) {
        setModeState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return [mode, setMode];
}
