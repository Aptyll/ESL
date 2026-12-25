import { useEffect, useState } from 'react';
import type { QuestionStep, SequenceStep, StoryStep } from './steps/level2';

/** The lesson format. content/level-1/README.md describes it from the author's side. */
export interface Item {
  text: string;
  es?: string;
  pic: string;
  kind: 'word' | 'phrase';
  /** What the word means, in easy English, and a sentence that uses it. Level 3 and up. */
  mean?: string;
  use?: string;
  /** What to give a computer voice when the spelling can be read two ways. */
  say?: string;
}
/** A text the student can open again while speaking or writing about it. */
export interface Source {
  title: string;
  text: string;
}
export type Step = StepKind & {
  /** Too hard before this grade (0 is kindergarten). */
  minGrade?: number;
  /** Too young after this grade. */
  maxGrade?: number;
};
type StepKind =
  | { type: 'learn' | 'say' | 'do'; id: string }
  | { type: 'listen' | 'read' | 'label'; id: string; choices: string[] }
  | { type: 'sight'; text: string; choices: string[] }
  | { type: 'cloze'; id: string; blank: string; choices: string[] }
  | { type: 'spell'; id: string; copy?: boolean; tiles: string[] }
  | { type: 'order'; id: string; tiles: string[] }
  | { type: 'match'; ids: string[] }
  | { type: 'meaning'; id: string; options: string[] }
  | {
      type: 'passage' | 'talk';
      key: string;
      title: string;
      text: string;
      pic?: string;
      /** Which question about the text this is, from 0. */
      part: number;
      question: string;
      answer: string;
      options: string[];
      why: string;
    }
  | { type: 'tell'; key: string; pic?: string; question: string; starter: string; words: string[]; model: string; source?: Source }
  | { type: 'compose'; key: string; pic?: string; prompt: string; starter: string; words: string[]; checklist: string[]; example: string; source?: Source }
  | StoryStep
  | QuestionStep
  | SequenceStep;
export interface Unit {
  id: string;
  title: string;
  es?: string;
  color: string;
  words: string[];
  phrases: string[];
  sight: string[];
}
export interface Lesson {
  id: string;
  unit: string;
  day: number;
  title: string;
  es?: string;
  /** A check has no second tries and keeps the best score. */
  check?: boolean;
  /** Words from earlier days, played before the steps on the first time through. */
  warmup?: Step[];
  steps: Step[];
  /** Mixed practice, played as its own part after the lesson. */
  review?: Step[];
}
export interface Level {
  level: number;
  name: string;
  items: Record<string, Item>;
  units: Unit[];
  lessons: Lesson[];
}
export type Skill = 'listening' | 'speaking' | 'reading' | 'writing';
export const SKILLS: Skill[] = ['listening', 'speaking', 'reading', 'writing'];

const skills: Record<Step['type'], Skill | null> = {
  learn: null,
  listen: 'listening',
  sight: 'listening',
  do: 'listening',
  read: 'reading',
  match: 'reading',
  label: 'reading',
  say: 'speaking',
  cloze: 'writing',
  spell: 'writing',
  order: 'writing',
  meaning: 'reading',
  passage: 'reading',
  talk: 'listening',
  tell: 'speaking',
  compose: 'writing',
  story: null,
  question: 'reading',
  sequence: 'reading',
};
export const skillOf = (s: Step) => (s.type === 'question' && s.heard ? 'listening' : skills[s.type]);

/** Lessons can gain new kinds of steps before the site learns to show them. Those are left out. */
export function prepare(level: Level): Level {
  const known = (steps: Step[] = []) => steps.filter((s) => s.type in skills);
  return {
    ...level,
    lessons: level.lessons.map((l) => ({
      ...l,
      warmup: known(l.warmup),
      steps: known(l.steps),
      review: known(l.review),
    })),
  };
}

/** The steps of a lesson that suit a grade. */
export const fits = (s: Step, grade: number) => (s.minGrade ?? 0) <= grade && grade <= (s.maxGrade ?? 12);
export const stepsFor = (steps: Step[], grade: number) => steps.filter((s) => fits(s, grade));
/** A lesson's name for a grade. A story lesson is named after the story that the grade reads. */
export const titleFor = (l: Lesson, grade: number) => stepsFor(l.steps, grade).find((s) => s.type === 'story')?.title ?? l.title;
/** The words of a unit that a grade learns, or all of them when the lessons do not say. */
export function wordsFor(level: Level, unit: Unit, grade: number): string[] {
  const steps = level.lessons.filter((l) => l.unit === unit.id).flatMap((l) => stepsFor(l.steps, grade));
  const learned = new Set(steps.flatMap((s) => (s.type === 'learn' ? [s.id] : [])));
  const words = unit.words.filter((id) => learned.has(id));
  return words.length ? words : unit.words;
}

/** The items a step is about. A sight word is not an item. */
export const idsOf = (s: Step): string[] =>
  s.type === 'match' || s.type === 'sequence' ? s.ids : s.type === 'story' ? s.pages : s.type === 'sight' || 'key' in s ? [] : [s.id];

export const pictureUrl = (level: number, pic: string) => `./levels/${level}/pictures/${pic}.svg`;

const cache = new Map<number, Promise<Level>>();
function loadLevel(n: number): Promise<Level> {
  let p = cache.get(n);
  if (!p) {
    p = fetch(`./levels/${n}/level.json`).then(async (r) => {
      if (!r.ok) throw new Error(`Level ${n} did not load (${r.status})`);
      return prepare((await r.json()) as Level);
    });
    p.catch(() => cache.delete(n));
    cache.set(n, p);
  }
  return p;
}

export function useLevel(n: number): { level: Level | null; failed: boolean; retry: () => void } {
  const [state, setState] = useState<{ level: Level | null; failed: boolean }>({ level: null, failed: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, failed: false }));
    loadLevel(n).then(
      (level) => live && setState({ level, failed: false }),
      () => live && setState({ level: null, failed: true }),
    );
    return () => {
      live = false;
    };
  }, [n, attempt]);
  // While another level loads, the old one must not be shown as the new one.
  const level = state.level?.level === n ? state.level : null;
  return { level, failed: state.failed, retry: () => setAttempt((a) => a + 1) };
}
