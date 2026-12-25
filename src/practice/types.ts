import type { GradeGroup } from '../lib/profiles';

export type Skill = 'listening' | 'reading' | 'speaking' | 'writing';

export type SceneId =
  'hallway' | 'garden' | 'river' | 'store' | 'town' | 'lab' | 'chart' | 'bus' | 'job' | 'wetland' | 'solar' | 'fishing';

/** A small picture to tap. Diagrams are drawn in Diagram.tsx. */
export type PictureSpec =
  | { kind: 'level1'; name: string }
  | { kind: 'plant'; part: 'leaves' | 'flower' | 'roots' | 'stem' }
  | { kind: 'water'; part: 'evaporation' | 'condensation' | 'rain' | 'river' }
  | { kind: 'bird'; where: 'on' | 'under' | 'over' | 'next to' }
  | { kind: 'shape'; shape: 'circle' | 'square' | 'triangle' | 'rectangle' }
  | { kind: 'clock'; hour: number; minute: number }
  | { kind: 'fraction'; shaded: number; parts: number }
  | { kind: 'bars'; values: [number, number, number] }
  | { kind: 'line'; points: number[] }
  | { kind: 'circuit'; bulbs: 1 | 2; switchClosed: boolean; battery: boolean };

export interface ChoiceQuestion {
  id: string;
  /** The clip (listening) or passage (reading) the question is about. */
  source: string;
  question: string;
  answer: string;
  /** Two wrong answers, or three on the hardest reading questions. */
  distractors: string[];
  /** When the answers are pictures: the picture for each answer, whose text then describes it. */
  pictures?: Record<string, PictureSpec>;
  /** Shown after answering, right or wrong. */
  why: string;
}

export interface SpeakingTask {
  id: string;
  /** The model student answers a similar task first, as on the real test. */
  model: { question: string; answer: string };
  question: string;
  /** The question in Spanish, for the help line. */
  es?: string;
  /** Use ____ for each gap. A starter without one gets a gap at its end. */
  starter: string;
  words: string[];
}

export interface WritingTask {
  id: string;
  use: 'narrate' | 'inform' | 'explain' | 'argue';
  prompt: string;
  starter: string;
  words: string[];
  checklist: string[];
  example: string;
}

export interface PracticeSet {
  id: string;
  grades: GradeGroup;
  title: string;
  subject: string;
  /** The big picture. Sets whose answers are pictures have none. */
  scene?: SceneId;
  /** Describes the picture for students who cannot see it. */
  sceneAlt?: string;
  /** A set has one or more skills. Each gets harder from the first question to the last. */
  listening?: ChoiceQuestion[];
  reading?: ChoiceQuestion[];
  speaking?: SpeakingTask[];
  writing?: WritingTask;
}

export type SetWith<S extends Skill> = PracticeSet & Required<Pick<PracticeSet, S>>;
export const hasSkill = <S extends Skill>(set: PracticeSet, skill: S): set is SetWith<S> => set[skill] !== undefined;
