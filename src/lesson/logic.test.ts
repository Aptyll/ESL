import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { type Level, type Step, idsOf, prepare, skillOf } from './content';
import { advance, answerOf, completeLesson, finished, nextLesson, noProgress, practiceSteps, resultsOf, resume, saveRun, startRun, targetOf } from './logic';

const level = prepare(JSON.parse(readFileSync('public/levels/1/level.json', 'utf8')) as Level);
const steps: Step[] = [
  { type: 'learn', id: 'a' },
  { type: 'listen', id: 'a', choices: ['a', 'b', 'c'] },
  { type: 'say', id: 'a' },
];
const items: Level['items'] = { a: { text: 'apple', pic: 'apple', kind: 'word' } };

describe('a lesson run', () => {
  it('brings a missed question back once, and still counts it as missed', () => {
    let run = advance(startRun(steps), true, false);
    run = advance(run, false, false);
    expect(run.queue).toEqual([0, 1, 2, 1]);
    run = advance(run, true, false);
    run = advance(run, false, false);
    expect(run.queue).toHaveLength(4);
    expect(finished(run)).toBe(true);
    expect(run.first[1]).toBe(false);
  });
  it('gives no second try in a check', () => {
    expect(advance(startRun(steps), false, true).queue).toHaveLength(3);
  });
  it('reports each skill and leaves out learn cards', () => {
    let run = startRun(steps);
    for (const clean of [true, false, true, true]) run = advance(run, clean, false);
    expect(resultsOf(steps, run, items)).toEqual([
      { skill: 'listening', correct: 0, total: 1, words: ['apple'] },
      { skill: 'speaking', correct: 1, total: 1, words: ['apple'] },
    ]);
  });
});

describe('an unfinished lesson', () => {
  const run = advance(startRun(steps), true, false);
  const saved = saveRun('one', steps, run);
  it('goes on from the same step', () => {
    expect(resume(JSON.parse(JSON.stringify(saved)), 'one', steps)).toEqual(run);
  });
  it('starts again when it is another lesson or its steps have changed', () => {
    expect(resume(saved, 'two', steps)).toBeNull();
    expect(resume(saved, 'one', steps.slice(1))).toBeNull();
    expect(resume(null, 'one', steps)).toBeNull();
  });
});

describe('level progress', () => {
  it('moves to the next lesson and keeps the best score', () => {
    const [first, second] = level.lessons;
    let run = startRun(first.steps);
    while (!finished(run)) run = advance(run, true, false);
    const p = completeLesson(noProgress, first, run, '2027-01-19');
    expect(p.done[first.id]).toBe(first.steps.length);
    expect(p.words).toHaveLength(4);
    expect(nextLesson(level, p)?.id).toBe(second.id);
    expect(completeLesson(p, first, startRun(first.steps), '2027-01-20')).toMatchObject({
      done: { [first.id]: first.steps.length },
      lastNew: '2027-01-19',
    });
  });
  it('practices one skill, only from finished lessons, with no repeats', () => {
    expect(practiceSteps(level, noProgress, 'listening')).toEqual([]);
    const p = { done: { [level.lessons[0].id]: 1 }, words: [] };
    const set = practiceSteps(level, p, 'listening');
    expect(set.length).toBeGreaterThan(1);
    expect(set.every((s) => skillOf(s) === 'listening' && level.lessons[0].steps.includes(s))).toBe(true);
    expect(new Set(set.map((s) => JSON.stringify(s))).size).toBe(set.length);
  });
});

describe('Level 1 content', () => {
  it('drops steps the site does not know', () => {
    const odd = { ...level, lessons: [{ ...level.lessons[0], steps: [...steps, { type: 'dance' } as unknown as Step] }] };
    expect(prepare(odd).lessons[0].steps).toHaveLength(3);
  });
  it('can be answered in every step', () => {
    for (const l of level.lessons)
      for (const s of [...l.warmup!, ...l.steps, ...l.review!]) {
        for (const id of idsOf(s)) expect(level.items[id], `${l.id} ${s.type}`).toBeDefined();
        if ('choices' in s) expect(s.choices).toContain(answerOf(s));
        if ('tiles' in s) expect([...s.tiles].sort()).toEqual([...targetOf(s, level.items[s.id])].sort());
      }
  });
  it('has a picture for every item', () => {
    for (const i of Object.values(level.items)) expect(() => readFileSync(`public/levels/1/pictures/${i.pic}.svg`)).not.toThrow();
  });
});
