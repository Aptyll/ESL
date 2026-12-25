import { describe, expect, it } from 'vitest';
import {
  ENOUGH_SECONDS,
  isDayComplete,
  choosePlan,
  dateKey,
  emptyState,
  normalizePlan,
  readState,
  record,
  skillProgress,
  skillToTryNext,
  todayGoals,
  weekDates,
  weekSummary,
  type GoalsState,
  type Skill,
} from './logic';

// 2027-01-18 is a Monday.
const day = (n: number, hour = 10) => new Date(2027, 0, 17 + n, hour);
const MON = day(1);
const WED = day(3);
const FRI = day(5);
const SAT = day(6);
const SUN = day(7);

function finishDay(state: GoalsState, date: Date): GoalsState {
  return state.plan.skills.reduce((s, skill) => record(s, { skill, items: s.plan.size }, date), state);
}

describe('dates', () => {
  it('uses the local date late in the evening', () => {
    expect(dateKey(day(1, 23))).toBe('2027-01-18');
  });
  it('runs Monday to Friday, and a weekend belongs to the week before it', () => {
    expect(weekDates(SUN).map(dateKey)).toEqual(weekDates(MON).map(dateKey));
    expect(dateKey(weekDates(SUN)[0])).toBe('2027-01-18');
    expect(dateKey(weekDates(SUN)[4])).toBe('2027-01-22');
  });
  it('keeps five different dates across the clock change', () => {
    expect(new Set(weekDates(new Date(2027, 2, 14, 12)).map(dateKey)).size).toBe(5);
  });
});

describe('daily goals', () => {
  it('always includes speaking and exactly three skills', () => {
    const picks: Skill[][] = [[], ['reading'], ['reading', 'writing'], ['listening', 'reading', 'writing']];
    for (const skills of picks) {
      const plan = normalizePlan({ skills, size: 5 });
      expect(plan.skills).toHaveLength(3);
      expect(plan.skills).toContain('speaking');
    }
    expect(normalizePlan({ skills: ['reading', 'writing'], size: 5 }).skills).toEqual([
      'speaking',
      'reading',
      'writing',
    ]);
  });
  it('completes only when all three goals are done', () => {
    let state = record(emptyState(), { skill: 'speaking', items: 5 }, MON);
    expect(todayGoals(state, MON).filter((g) => g.complete)).toHaveLength(1);
    expect(weekSummary(state, MON).days[0].status).toBe('some');
    state = finishDay(state, MON);
    expect(weekSummary(state, MON).days[0].status).toBe('done');
  });
  it('counts a day of slow, steady work even when goals are left', () => {
    let state = record(emptyState(), { skill: 'writing', items: 1, seconds: ENOUGH_SECONDS - 60 }, MON);
    expect(isDayComplete(state, MON)).toBe(false);
    state = record(state, { skill: 'writing', items: 1, seconds: 60 }, MON);
    expect(isDayComplete(state, MON)).toBe(true);
    expect(todayGoals(state, MON).every((g) => !g.complete)).toBe(true);
  });
  it('caps the shown count and ignores negative amounts', () => {
    let state = record(emptyState(), { skill: 'speaking', items: 50 }, MON);
    state = record(state, { skill: 'speaking', items: -40 }, MON);
    expect(todayGoals(state, MON).find((g) => g.skill === 'speaking')?.done).toBe(5);
  });
  it('keeps a finished day finished after picking bigger goals', () => {
    const state = choosePlan(finishDay(emptyState(), MON), { skills: ['reading', 'writing'], size: 8 }, MON);
    expect(weekSummary(state, MON).done).toBe(1);
  });
  it('does not change past days when the plan changes', () => {
    let state = record(emptyState(), { skill: 'speaking', items: 1 }, MON);
    state = choosePlan(state, { skills: ['reading', 'writing'], size: 8 }, WED);
    expect(state.days['2027-01-18'].plan.size).toBe(5);
    expect(todayGoals(state, WED)[0].target).toBe(8);
  });
  it('starts fresh the next day', () => {
    const state = finishDay(emptyState(), MON);
    expect(todayGoals(state, WED).every((g) => g.done === 0)).toBe(true);
  });
});

describe('weekly goal', () => {
  it('starts at four days, so one absence costs nothing', () => {
    const state = [MON, day(2), WED, FRI].reduce(finishDay, emptyState());
    expect(weekSummary(state, FRI)).toMatchObject({ done: 4, complete: true });
  });
  it('is only the five school days', () => {
    const state = [WED, SAT, SUN].reduce(finishDay, emptyState());
    expect(weekSummary(state, SUN)).toMatchObject({ done: 1, complete: false });
  });
  it('knows when the target is out of reach, counting today as still open', () => {
    const three = [MON, day(2), WED].reduce(finishDay, emptyState());
    expect(weekSummary(three, FRI).reachable).toBe(true);
    expect(weekSummary(three, SAT).reachable).toBe(false);
    expect(weekSummary(emptyState(), WED).reachable).toBe(false);
  });
  it('starts again on Monday', () => {
    const state = [MON, WED, FRI].reduce(finishDay, emptyState());
    expect(weekSummary(state, day(8)).done).toBe(0);
  });
});

describe('skill progress', () => {
  it('keeps the four skills apart, by week and in total', () => {
    let state = record(emptyState(), { skill: 'reading', items: 4 }, MON);
    state = record(state, { skill: 'reading', items: 2 }, day(8));
    expect(skillProgress(state, day(8)).find((p) => p.skill === 'reading')).toEqual({
      skill: 'reading',
      week: 2,
      total: 6,
    });
  });
  it('suggests the least practiced skill, and nothing before any practice', () => {
    expect(skillToTryNext(skillProgress(emptyState(), MON))).toBeNull();
    const state = finishDay(emptyState(), MON);
    expect(skillToTryNext(skillProgress(state, MON))).toBe('reading');
  });
});

describe('saved data', () => {
  it('survives a save and load', () => {
    const state = finishDay(emptyState(), MON);
    expect(readState(JSON.parse(JSON.stringify(state)))).toEqual(state);
  });
  it('opens safely when the data is missing or damaged', () => {
    for (const raw of [null, undefined, '', [], 7, { version: 2 }]) {
      expect(readState(raw)).toEqual(emptyState());
    }
    const damaged = {
      version: 1,
      plan: { skills: ['x'], size: 999 },
      weekTarget: 9,
      days: { bad: {}, '2027-01-18': { items: { reading: 'a' } } },
    };
    const state = readState(damaged);
    expect(state.weekTarget).toBe(4);
    expect(state.plan).toEqual(emptyState().plan);
    expect(Object.keys(state.days)).toEqual(['2027-01-18']);
    expect(state.days['2027-01-18'].items.reading).toBe(0);
  });
});
