import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { units as before } from '../level-1/content.mjs';

const level = JSON.parse(readFileSync(new URL('../../public/levels/2/level.json', import.meta.url), 'utf8'));

test('public/levels/2 matches its source', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('./build.mjs', import.meta.url)), '--check'], { stdio: 'pipe' });
});

test('lesson ids start with the level, and every grade gets a full lesson', () => {
  for (const l of level.lessons) {
    expect(l.id).toMatch(/^2-/);
    for (let grade = 0; grade <= 12; grade++)
      expect(l.steps.filter((s) => (s.minGrade ?? 0) <= grade && grade <= (s.maxGrade ?? 12)).length, `${l.id} grade ${grade}`).toBeGreaterThanOrEqual(12);
  }
});

test.each([0, 5, 6, 12])('nothing is asked before it is taught, grade %i', (grade) => {
  const suits = (steps) => steps.filter((s) => s.minGrade <= grade && grade <= s.maxGrade);
  const met = new Set(Object.keys(level.items).filter((id) => id.startsWith('old.')));
  for (const l of level.lessons.filter((l) => !l.check)) {
    const taught = (s) => [s.id ?? s.ids ?? s.pages ?? []].flat();
    for (const s of suits(l.warmup)) for (const id of taught(s)) expect(met.has(id), `${l.id} warm-up ${id}`).toBe(true);
    for (const s of suits(l.steps)) {
      const isNew = s.type === 'learn' || s.type === 'story' || s.type === 'do' || !taught(s).some((id) => level.items[id].kind === 'word');
      for (const id of taught(s)) isNew ? met.add(id) : expect(met.has(id), `${l.id} ${id}`).toBe(true);
    }
    for (const s of suits(l.review)) for (const id of taught(s)) expect(met.has(id), `${l.id} review ${id}`).toBe(true);
  }
});

test.each([5, 12])('grade %i learns 80 new words that Level 1 does not teach', (grade) => {
  const known = before.flatMap((u) => u.words.map(([text]) => text));
  const steps = level.lessons.flatMap((l) => l.steps).filter((s) => s.type === 'learn' && s.minGrade <= grade && grade <= s.maxGrade);
  const words = [...new Set(steps.map((s) => level.items[s.id]))].filter((i) => i.kind === 'word').map((i) => i.text);
  expect(words).toHaveLength(80);
  expect(words.filter((w) => known.includes(w))).toEqual([]);
});
