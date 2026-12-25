import { useRef, useState } from 'react';
import { recordActivity, type Skill } from '../goals';

/** Longer gaps mean that the student walked away, so they do not count as practice time. */
const longestSeconds = (skill: Skill) => (skill === 'writing' ? 600 : 180);

/** Reports finished work to the daily goals, and remembers whether it finished the day's goals. */
export function useGoals(skill: Skill) {
  const [met, setMet] = useState(false);
  const since = useRef(Date.now());
  function record(items: number) {
    const now = Date.now();
    const seconds = Math.min(Math.round((now - since.current) / 1000), longestSeconds(skill));
    since.current = now;
    if (recordActivity({ skill, items, seconds })) setMet(true);
  }
  return { met, record };
}
