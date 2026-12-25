import { useEffect } from 'react';
import { dateKey, todayGoals } from '../goals/logic';
import { getGoals } from '../goals/store';
import { useLevel } from '../lesson/content';
import { useCurrentLevel } from '../lesson/levels';
import { type SavedRun } from '../lesson/logic';
import { useProgress } from '../lesson/useProgress';
import { loadFor, useProfile } from '../lib/profiles';
import { redirect } from '../lib/router';
import { LoadError, RUN_KEY } from '../screens/LessonPage';
import { nextUp } from './plan';

/** #session: works out what comes next and opens it. The page itself shows nothing. */
export function SessionPage() {
  const [current] = useCurrentLevel();
  const { level, failed, retry } = useLevel(current);
  const [progress] = useProgress(current);
  const grade = useProfile()?.grade ?? 0;
  useEffect(() => {
    if (!level) return;
    const now = new Date();
    redirect(
      nextUp({
        level,
        progress,
        grade,
        unfinished: loadFor<SavedRun | null>(RUN_KEY, null),
        goals: todayGoals(getGoals(), now).map((g) => ({ skill: g.skill, left: g.target - g.done })),
        today: dateKey(now),
      }),
    );
  }, [level]);
  return failed ? <LoadError retry={retry} /> : null;
}
