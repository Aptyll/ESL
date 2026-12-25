import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { type Level, prepare } from '../lesson/content';
import { noProgress } from '../lesson/logic';
import { type Now, nextUp } from './plan';

const file = prepare(JSON.parse(readFileSync('public/levels/1/level.json', 'utf8')) as Level);
// Without review parts, except in the test about them.
const level: Level = { ...file, lessons: file.lessons.map((l) => ({ ...l, review: [] })) };
const [first, second] = level.lessons;
const today = '2027-01-20';
const words = first.steps.flatMap((s) => (s.type === 'learn' ? [s.id] : []));
const goals: Now['goals'] = [
  { skill: 'listening', left: 0 },
  { skill: 'speaking', left: 3 },
  { skill: 'writing', left: 1 },
];
const now: Now = { level, progress: noProgress, unfinished: null, goals, grade: 4, today };
const afterFirst = { done: { [first.id]: 9 }, words, lastNew: today, lastId: first.id };

describe("the day's session", () => {
  it('starts with a new lesson', () => {
    expect(nextUp(now)).toBe(`lesson-${first.id}`);
  });
  it('goes back to the lesson the bell cut short', () => {
    const unfinished = { page: `lesson-${second.id}`, steps: '', run: { queue: [0], at: 0, redo: [], first: {} } };
    expect(nextUp({ ...now, progress: afterFirst, unfinished })).toBe(`lesson-${second.id}`);
  });
  it('reviews the new lesson once, on the same day', () => {
    const withReview = { ...level, lessons: level.lessons.map((l) => ({ ...l, review: l.steps })) };
    const after = { ...now, level: withReview, progress: afterFirst };
    expect(nextUp(after)).toBe(`review-${first.id}`);
    expect(nextUp({ ...after, progress: { ...afterFirst, reviewed: [first.id] } })).toBe('skill-speaking');
    expect(nextUp({ ...after, today: '2027-01-21' })).toBe(`lesson-${second.id}`);
  });
  it('practices the first open goal after the new lesson', () => {
    expect(nextUp({ ...now, progress: afterFirst })).toBe('skill-speaking');
  });
  it('keeps practicing when all goals are done, without a second new lesson', () => {
    const done = goals.map((g) => ({ ...g, left: 0 }));
    expect(nextUp({ ...now, progress: afterFirst, goals: done })).toMatch(/^skill-/);
  });
  it('gives the next lesson on the next day', () => {
    expect(nextUp({ ...now, progress: { ...afterFirst, lastNew: '2027-01-19' } })).toBe(`lesson-${second.id}`);
  });
  it('still practices once every lesson is done', () => {
    const done = Object.fromEntries(level.lessons.map((l) => [l.id, 1]));
    expect(nextUp({ ...now, progress: { done, words } })).toBe('skill-speaking');
  });
});
