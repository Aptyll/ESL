import { expect, it } from 'vitest';
import { levelAfterCheck, levelOfLesson } from './levels';

it('reads the level from a lesson id', () => {
  expect(['hello-1', 'check', '2-day-1', '3-check'].map(levelOfLesson)).toEqual([1, 1, 2, 3]);
});
it('moves up after a good check, but only to a level that is ready', () => {
  expect(levelAfterCheck(1, 14, 20, [1, 2])).toBe(2);
  expect(levelAfterCheck(1, 13, 20, [1, 2])).toBe(1);
  expect(levelAfterCheck(1, 20, 20, [1])).toBe(1);
});
