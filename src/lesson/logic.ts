import { type Item, type Level, type Lesson, type Skill, type Step, fits, idsOf, skillOf } from './content';

export type ChoiceStep = Extract<Step, { choices: string[] }>;
export type TileStep = Extract<Step, { tiles: string[] }>;

export const answerOf = (s: ChoiceStep) =>
  s.type === 'sight' ? s.text : s.type === 'cloze' ? s.blank : s.id;

/** The tiles in the right order. */
export const targetOf = (s: TileStep, item: Item) =>
  item.text.split(s.type === 'order' ? ' ' : '');

/** Where a student is in a lesson. A missed question comes back once at the end. */
export interface Run {
  queue: number[];
  at: number;
  redo: number[];
  /** Step number -> right on the first try. */
  first: Record<number, boolean>;
}
export const startRun = (steps: Step[]): Run => ({ queue: steps.map((_, i) => i), at: 0, redo: [], first: {} });

export function advance(run: Run, clean: boolean, check: boolean): Run {
  const i = run.queue[run.at];
  const again = !clean && !check && !run.redo.includes(i);
  return {
    queue: again ? [...run.queue, i] : run.queue,
    redo: again ? [...run.redo, i] : run.redo,
    first: i in run.first ? run.first : { ...run.first, [i]: clean },
    at: run.at + 1,
  };
}
export const finished = (run: Run) => run.at >= run.queue.length;

/** An unfinished lesson, kept so that a student can go on after the bell. */
export interface SavedRun {
  /** The page name, such as lesson-hello-1 or review-hello-1. */
  page: string;
  /** Which steps the run was for. They change with the student's grade and with new content. */
  steps: string;
  run: Run;
}
const keyOf = (s: Step) => `${s.type}:${s.type === 'sight' ? s.text : 'key' in s ? s.key : s.type === 'question' ? s.ask : idsOf(s).join()}`;
const signature = (steps: Step[]) => steps.map(keyOf).join(' ');
export const saveRun = (page: string, steps: Step[], run: Run): SavedRun => ({ page, steps: signature(steps), run });
export const resume = (saved: SavedRun | null, page: string, steps: Step[]): Run | null =>
  saved?.page === page && saved.steps === signature(steps) && !finished(saved.run) ? saved.run : null;

export interface SkillResult {
  skill: Skill;
  correct: number;
  total: number;
  words: string[];
}
/** What the student did, by skill. "Learn" cards belong to no skill and are not counted. */
export function resultsOf(steps: Step[], run: Run, items: Level['items']): SkillResult[] {
  const out = new Map<Skill, SkillResult>();
  steps.forEach((s, i) => {
    const skill = skillOf(s);
    if (!skill || !(i in run.first)) return;
    const r = out.get(skill) ?? { skill, correct: 0, total: 0, words: [] };
    r.total++;
    if (run.first[i]) r.correct++;
    const texts = s.type === 'sight' ? [s.text] : idsOf(s).map((id) => items[id].text);
    for (const text of texts) if (!r.words.includes(text)) r.words.push(text);
    out.set(skill, r);
  });
  return [...out.values()];
}

export interface LevelProgress {
  /** Lesson id -> best score. */
  done: Record<string, number>;
  /** Item ids the student has met, oldest first. */
  words: string[];
  /** The day the student last finished a lesson for the first time, such as 2027-01-19. */
  lastNew?: string;
  /** The lesson finished that day. */
  lastId?: string;
  /** Lessons whose review part is done. */
  reviewed?: string[];
}
export const noProgress: LevelProgress = { done: {}, words: [] };

export function completeLesson(p: LevelProgress, lesson: Lesson, run: Run, today: string): LevelProgress {
  const score = Object.values(run.first).filter(Boolean).length;
  const met = lesson.steps.flatMap((s) => (s.type === 'learn' ? [s.id] : []));
  const again = lesson.id in p.done;
  return {
    ...p,
    lastNew: again ? p.lastNew : today,
    lastId: again ? p.lastId : lesson.id,
    done: { ...p.done, [lesson.id]: Math.max(score, p.done[lesson.id] ?? 0) },
    words: [...new Set([...p.words, ...met])],
  };
}

export const completeReview = (p: LevelProgress, id: string): LevelProgress => ({
  ...p,
  reviewed: [...new Set([...(p.reviewed ?? []), id])],
});

export const nextLesson = (level: Level, p: LevelProgress) => level.lessons.find((l) => !(l.id in p.done)) ?? null;

/** A short set for one skill, from finished lessons. Empty when there is not enough to practice yet. */
export function practiceSteps(level: Level, p: LevelProgress, skill: Skill, grade = 12, size = 6, random = Math.random): Step[] {
  const fromLessons = level.lessons
    .filter((l) => !l.check && l.id in p.done)
    .flatMap((l) => l.steps)
    .filter((s) => skillOf(s) === skill && fits(s, grade));
  // Speaking needs no wrong answers, so every word the student has met will do.
  const pool: Step[] =
    skill === 'speaking'
      ? [...p.words.filter((id) => id in level.items).map((id): Step => ({ type: 'say', id })), ...fromLessons.filter((s) => s.type === 'tell')]
      : fromLessons;
  const seen = new Set<string>();
  const unique = shuffle(pool, random).filter((s) => {
    // Writing a paragraph takes a while, so it stays in the lesson.
    if (s.type === 'compose') return false;
    const key = s.type === 'sight' || 'key' in s ? keyOf(s) : idsOf(s).join();
    return !seen.has(key) && seen.add(key);
  });
  return unique.length < 2 ? [] : unique.slice(0, size);
}

export function shuffle<T>(list: T[], random: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
