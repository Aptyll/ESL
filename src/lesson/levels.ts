import { useState } from 'react';
import { loadFor, saveFor, useProfile } from '../lib/profiles';

/** Levels with lessons. Add a number here once public/levels/N/level.json is ready for students. */
export const READY = [1, 2, 3, 4, 5];
const KEY = 'level';

/** Lesson ids of level 2 and up start with their level, such as 2-day-1. Level 1 came first and has none. */
export const levelOfLesson = (id: string) => Number(/^([2-6])-/.exec(id)?.[1] ?? 1);

/** The share of right answers on a level's check that moves a student up. */
export const PASS = 0.7;
export const levelAfterCheck = (level: number, right: number, total: number, ready = READY) =>
  right >= total * PASS && ready.includes(level + 1) ? level + 1 : level;

const read = () => {
  const n = loadFor(KEY, 1);
  return READY.includes(n) ? n : 1;
};
/** The level the student is working in. It starts at 1, and a teacher or student can pick another on its page. */
export function useCurrentLevel(): [number, (n: number) => void] {
  const id = useProfile()?.id;
  const [state, setState] = useState(() => ({ id, n: read() }));
  return [
    state.id === id ? state.n : read(),
    (n) => {
      saveFor(KEY, n);
      setState({ id, n });
    },
  ];
}
