export type Skill = 'listening' | 'reading' | 'speaking' | 'writing';

/** WIDA's own grade groups. */
export const gradeGroups = ['K', '1', '2-3', '4-5', '6-8', '9-12'] as const;
export type GradeGroup = (typeof gradeGroups)[number];

export type SceneId =
  'hallway' | 'garden' | 'river' | 'store' | 'town' | 'lab' | 'chart' | 'bus' | 'job' | 'wetland' | 'solar';

export interface ChoiceQuestion {
  id: string;
  /** The clip (listening) or passage (reading) the question is about. */
  source: string;
  question: string;
  answer: string;
  /** Two wrong answers, or three on the hardest reading questions. */
  distractors: string[];
  /** Shown after answering, right or wrong. */
  why: string;
}

export interface SpeakingTask {
  id: string;
  /** The model student answers a similar task first, as on the real test. */
  model: { question: string; answer: string };
  question: string;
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
  scene: SceneId;
  /** Describes the picture for students who cannot see it. */
  sceneAlt: string;
  /** Each skill gets harder from the first question to the last. */
  listening: [ChoiceQuestion, ChoiceQuestion, ChoiceQuestion];
  reading: [ChoiceQuestion, ChoiceQuestion, ChoiceQuestion];
  speaking: [SpeakingTask, SpeakingTask];
  writing: WritingTask;
}
