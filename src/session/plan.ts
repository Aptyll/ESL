import { type Level, type Skill, stepsFor } from '../lesson/content';
import { type LevelProgress, type SavedRun, nextLesson, practiceSteps } from '../lesson/logic';

export interface Now {
  level: Level;
  progress: LevelProgress;
  unfinished: SavedRun | null;
  /** Today's goals, in order. */
  goals: { skill: Skill; left: number }[];
  /** 0 is kindergarten. */
  grade: number;
  today: string;
}

/**
 * What a student does next in the day's 20 minutes, as a page name:
 * whatever the bell cut short, then one new lesson and its review, then practice for the goals still open.
 * Asked again after each part, so the student only ever presses one button.
 */
export function nextUp({ level, progress, unfinished, goals, grade, today }: Now, random = Math.random): string {
  if (unfinished && level.lessons.some((l) => [`lesson-${l.id}`, `review-${l.id}`].includes(unfinished.page)))
    return unfinished.page;
  const lesson = nextLesson(level, progress);
  if (lesson && progress.lastNew !== today) return `lesson-${lesson.id}`;

  const fresh = progress.lastNew === today ? level.lessons.find((l) => l.id === progress.lastId) : undefined;
  if (fresh && !progress.reviewed?.includes(fresh.id) && stepsFor(fresh.review ?? [], grade).length)
    return `review-${fresh.id}`;

  const ready = goals.filter((g) => practiceSteps(level, progress, g.skill, grade).length > 0);
  const open = ready.filter((g) => g.left > 0);
  if (open.length) return `skill-${open[0].skill}`;
  // Every goal is done and there is time left: any skill will do.
  if (ready.length) return `skill-${ready[Math.floor(random() * ready.length)].skill}`;
  return lesson ? `lesson-${lesson.id}` : `level-${level.level}`;
}
