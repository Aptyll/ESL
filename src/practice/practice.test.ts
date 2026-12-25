import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GRADES, groupOf } from '../lib/profiles';
import { practiceSets, setsFor } from './content';
import { practiceRoute, readRoute, skills } from './routes';
import { type ChoiceQuestion, hasSkill } from './types';

const questions = practiceSets.flatMap((set) => [...(set.listening ?? []), ...(set.reading ?? [])]);

describe('practice content', () => {
  it('has no repeated ids', () => {
    const ids = practiceSets.flatMap((set) => [
      set.id,
      ...(set.writing ? [set.writing.id] : []),
      ...[...(set.listening ?? []), ...(set.reading ?? []), ...(set.speaking ?? [])].map((q) => q.id),
    ]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  /** Sets with one big picture and words to choose from follow the test's own counts. */
  const testSets = practiceSets.filter((set) => !set.listening?.[0]?.pictures && set.reading);

  it('still has the sets modeled on the test', () => expect(testSets.length).toBeGreaterThanOrEqual(20));

  it.each(testSets)('$id has the number of choices the test uses', (set) => {
    const older = ['4-5', '6-8', '9-12'].includes(set.grades);
    const count = (q: ChoiceQuestion) => new Set([q.answer, ...q.distractors]).size;
    expect(set.listening?.map(count)).toEqual([3, 3, 3]);
    expect(set.reading?.map(count)).toEqual(older ? [3, 4, 4] : [3, 3, 3]);
  });

  it('has sets for every grade', () => {
    for (const grade of GRADES)
      for (const skill of skills)
        expect(setsFor(groupOf(grade), skill).length, `${skill} in grade ${grade}`).toBeGreaterThanOrEqual(3);
  });

  it('has a picture for every answer of a picture question', () => {
    const asked = questions.filter((q) => q.pictures);
    expect(asked.length).toBeGreaterThan(0);
    for (const q of asked) {
      expect(Object.keys(q.pictures!).sort(), q.id).toEqual([q.answer, ...q.distractors].sort());
      expect(q.distractors.length, q.id).toBe(3);
      for (const p of Object.values(q.pictures!))
        if (p.kind === 'level1') expect(existsSync(`public/levels/1/pictures/${p.name}.svg`), p.name).toBe(true);
    }
  });

  it('gives every picture-listening set for a grade group each picture as an answer once', () => {
    for (const set of practiceSets.filter((s) => s.listening?.[0]?.pictures))
      expect(new Set(set.listening!.map((q) => q.answer)).size, set.id).toBe(4);
  });

  it.each(questions)('$id only quotes words that are in its text', (q) => {
    const plain = (s: string) => s.toLowerCase();
    for (const [, quote] of q.why.matchAll(/"([^"]+)"/g)) {
      expect(plain(q.source + q.question)).toContain(plain(quote!).replace(/[.,]$/, ''));
    }
  });

  it('writes an example that uses the words it offers', () => {
    for (const { writing } of practiceSets) {
      if (!writing) continue;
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
      for (const set of practiceSets.filter((s) => hasSkill(s, skill)))
        expect(readRoute(practiceRoute(skill, set))).toEqual({ skill, set });
    }
  });
  it('falls back to the list for an unknown address', () => {
    expect(readRoute('practice-cooking')).toEqual({ skill: undefined, set: undefined });
    expect(readRoute('practice-reading-nothing')).toMatchObject({ set: undefined });
    expect(readRoute('practice-writing-plant-parts')).toEqual({ skill: 'writing', set: undefined });
  });
});
