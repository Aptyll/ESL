import { loadFor, saveFor } from '../lib/profiles';
import type { GradeGroup, PracticeSet, Skill } from './types';

/** What a student has finished, saved per student on this device. */
export interface SetResult {
  /** Best number right. Only listening and reading have right answers. */
  best?: number;
  times: number;
}
type Results = Record<string, SetResult>;

const KEY = 'practice';
const setKey = (skill: Skill, set: PracticeSet) => `${skill}:${set.id}`;

export const loadResults = () => loadFor<Results>(KEY, {});
export const resultOf = (results: Results, skill: Skill, set: PracticeSet): SetResult | undefined =>
  results[setKey(skill, set)];

export function saveResult(skill: Skill, set: PracticeSet, right?: number) {
  const results = loadResults();
  const before = resultOf(results, skill, set);
  const after: SetResult = { times: (before?.times ?? 0) + 1 };
  if (right !== undefined) after.best = Math.max(before?.best ?? 0, right);
  saveFor(KEY, { ...results, [setKey(skill, set)]: after });
}

const draftKey = (taskId: string) => `practice-draft-${taskId}`;
export const loadDraft = (taskId: string) => loadFor<string>(draftKey(taskId), '');
export const saveDraft = (taskId: string, text: string) => saveFor(draftKey(taskId), text);

// Only until the student's profile has a grade group.
export const loadGrades = () => loadFor<GradeGroup | null>('practice-grades', null);
export const saveGrades = (grades: GradeGroup) => saveFor('practice-grades', grades);
