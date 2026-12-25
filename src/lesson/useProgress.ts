import { useState } from 'react';
import { loadFor, saveFor, useProfile } from '../lib/profiles';
import { type LevelProgress, noProgress } from './logic';

/** The current student's progress in a level. Screens read it when they open. */
export function useProgress(level: number): [LevelProgress, (p: LevelProgress) => void] {
  const id = useProfile()?.id;
  const key = `level-${level}`;
  const [state, setState] = useState(() => ({ id, value: loadFor(key, noProgress) }));
  const value = state.id === id ? state.value : loadFor(key, noProgress);
  return [
    value,
    (p) => {
      saveFor(key, p);
      setState({ id, value: p });
    },
  ];
}
