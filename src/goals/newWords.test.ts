import { describe, expect, it } from 'vitest';
import type { Level } from '../lesson/content';
import { newWords } from './newWords';

const lesson = (id: string, words: string[]) => ({ id, steps: words.map((w) => ({ type: 'learn', id: w })) });
const level = {
  items: { hi: { text: 'hello' }, bye: { text: 'goodbye' }, cat: { text: 'cat' } },
  lessons: [lesson('a', ['hi']), lesson('b', ['bye', 'cat', 'bye', 'gone'])],
} as unknown as Level;

describe('newWords', () => {
  const progress = { done: { a: 5, b: 4 }, words: ['hi', 'bye', 'cat'], lastNew: '2027-01-21' };
  it("lists the words of today's new lesson once each", () => {
    expect(newWords(level, progress, '2027-01-21')).toEqual(['goodbye', 'cat']);
  });
  it('lists nothing on a day without a new lesson', () => {
    expect(newWords(level, progress, '2027-01-22')).toEqual([]);
    expect(newWords(level, { done: {}, words: [] }, '2027-01-21')).toEqual([]);
    expect(newWords(null, progress, '2027-01-21')).toEqual([]);
  });
});
