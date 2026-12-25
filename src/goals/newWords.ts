import type { Level } from '../lesson/content';
import type { LevelProgress } from '../lesson/logic';

/**
 * What the student met in the new lesson they finished today, or nothing if there was none.
 * Lessons are saved in the order they were first finished, so today's is the last one.
 */
export function newWords(level: Level | null | undefined, progress: LevelProgress, today: string): string[] {
  if (!level || progress.lastNew !== today) return [];
  const id = Object.keys(progress.done).at(-1);
  const lesson = level.lessons.find((l) => l.id === id);
  const ids = lesson?.steps.flatMap((s) => (s.type === 'learn' ? [s.id] : [])) ?? [];
  return [...new Set(ids)].flatMap((i) => (level.items[i] ? [level.items[i].text] : []));
}
