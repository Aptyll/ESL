import { describe, expect, it } from 'vitest';
import { practiceSets } from './content';
import { practiceRoute, readRoute, skills } from './routes';

const questions = practiceSets.flatMap((set) => [...set.listening, ...set.reading]);

describe('practice content', () => {
  it('has no repeated ids', () => {
    const ids = practiceSets.flatMap((set) => [
      set.id,
      set.writing.id,
      ...[...set.listening, ...set.reading, ...set.speaking].map((q) => q.id),
    ]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(questions)('$id has three or four different choices', (q) => {
    const choices = [q.answer, ...q.distractors];
    expect(new Set(choices).size).toBe(choices.length);
    expect([3, 4]).toContain(choices.length);
  });

  it.each(questions)('$id only quotes words that are in its text', (q) => {
    const plain = (s: string) => s.toLowerCase();
    for (const [, quote] of q.why.matchAll(/"([^"]+)"/g)) {
      expect(plain(q.source + q.question)).toContain(plain(quote!).replace(/[.,]$/, ''));
    }
  });

  it('writes an example that uses the words it offers', () => {
    for (const { writing } of practiceSets) {
      const used = writing.words.filter((w) => writing.example.toLowerCase().includes(w.toLowerCase()));
      expect(used.length, writing.id).toBeGreaterThanOrEqual(2);
      expect(writing.example.startsWith(writing.starter), writing.id).toBe(true);
    }
  });
});

describe('practice routes', () => {
  it('reads back every address it makes', () => {
    for (const skill of skills) {
      expect(readRoute(practiceRoute(skill))).toEqual({ skill, set: undefined });
      for (const set of practiceSets) expect(readRoute(practiceRoute(skill, set))).toEqual({ skill, set });
    }
  });
  it('falls back to the list for an unknown address', () => {
    expect(readRoute('practice-cooking')).toEqual({ skill: undefined, set: undefined });
    expect(readRoute('practice-reading-nothing')).toMatchObject({ set: undefined });
  });
});
