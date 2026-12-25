/**
 * Daily and weekly goal rules. Pure functions, no storage and no React.
 *
 * - A day has three small goals. Speaking is always one; the student picks the other two.
 * - Students have one 20-minute session a day, at school, Monday to Friday.
 * - A day counts when its three goals are done, or after 12 minutes of practice, so slow work counts too.
 * - The student picks how many days a week (3 to 5). It starts at 4, so an absence costs nothing.
 * - Progress is practice done in each skill. It is never a predicted WIDA level.
 */

export const SKILLS = ['listening', 'speaking', 'reading', 'writing'] as const;
export type Skill = (typeof SKILLS)[number];

export const SIZES = [2, 3, 5, 8] as const;
export type GoalSize = (typeof SIZES)[number];

export const WEEK_TARGETS = [3, 4, 5] as const;
export type WeekTarget = (typeof WEEK_TARGETS)[number];

/** Leaves room in a 20-minute session for signing in, new words and the reward. */
export const ENOUGH_SECONDS = 12 * 60;

export interface Activity {
  skill: Skill;
  /** How many items the student finished. One question or one spoken phrase is one item. */
  items?: number;
  seconds?: number;
}

export interface Plan {
  skills: Skill[];
  size: GoalSize;
}

export interface DayRecord {
  /** Copied from the student's plan on the first activity, so later changes don't rewrite the past. */
  plan: Plan;
  items: Record<Skill, number>;
  seconds: number;
  /** Goals done, or enough time spent. Stays true once reached, even if the student then picks bigger goals. */
  complete: boolean;
}

export interface GoalsState {
  version: 1;
  plan: Plan;
  weekTarget: WeekTarget;
  /** Keyed by local date, YYYY-MM-DD. */
  days: Record<string, DayRecord>;
}

export const DEFAULT_PLAN: Plan = { skills: ['listening', 'speaking', 'writing'], size: 5 };

/** Kindergarten and 1st grade start with reading, because early lessons have little or no writing for them. */
const YOUNG_PLAN: Plan = { skills: ['listening', 'speaking', 'reading'], size: 3 };
export const isYoung = (grade: number) => grade <= 1;
export const planFor = (grade: number): Plan => (isYoung(grade) ? YOUNG_PLAN : DEFAULT_PLAN);
export const sizesFor = (grade: number): GoalSize[] => (isYoung(grade) ? [2, 3, 5] : [3, 5, 8]);

export function emptyState(plan: Plan = DEFAULT_PLAN): GoalsState {
  return { version: 1, plan, weekTarget: 4, days: {} };
}

/** The student's own calendar date. toISOString would give the UTC date, which is tomorrow by evening in Alabama. */
export function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** The school days, Monday to Friday, of the week that holds `date`. Weeks start on Monday. */
export function weekDates(date: Date): Date[] {
  const sinceMonday = (date.getDay() + 6) % 7;
  return Array.from(
    { length: 5 },
    (_, i) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - sinceMonday + i),
  );
}

/** Puts a plan in a valid form: speaking plus exactly two other skills, in a fixed order. */
export function normalizePlan(plan: Plan): Plan {
  const others = plan.skills.filter((s) => s !== 'speaking');
  const filled = [...new Set([...others, ...DEFAULT_PLAN.skills, ...SKILLS])]
    .filter((s) => s !== 'speaking')
    .slice(0, 2);
  return {
    skills: SKILLS.filter((s) => s === 'speaking' || filled.includes(s)),
    size: SIZES.includes(plan.size) ? plan.size : DEFAULT_PLAN.size,
  };
}

function newDay(plan: Plan): DayRecord {
  return {
    plan,
    items: { listening: 0, speaking: 0, reading: 0, writing: 0 },
    seconds: 0,
    complete: false,
  };
}

function withCompletion(day: DayRecord): DayRecord {
  const complete =
    day.complete || day.seconds >= ENOUGH_SECONDS || day.plan.skills.every((s) => day.items[s] >= day.plan.size);
  return { ...day, complete };
}

const amount = (value: number | undefined, fallback: number) =>
  value !== undefined && Number.isFinite(value) ? Math.max(0, value) : fallback;

export function record(state: GoalsState, activity: Activity, now: Date): GoalsState {
  const key = dateKey(now);
  const day = state.days[key] ?? newDay(state.plan);
  const updated = withCompletion({
    ...day,
    items: {
      ...day.items,
      [activity.skill]: day.items[activity.skill] + amount(activity.items, 1),
    },
    seconds: day.seconds + amount(activity.seconds, 0),
  });
  return { ...state, days: { ...state.days, [key]: updated } };
}

/** Changes today's goals and the goals for the days after it. */
export function choosePlan(state: GoalsState, plan: Plan, now: Date): GoalsState {
  const next = normalizePlan(plan);
  const key = dateKey(now);
  const today = state.days[key];
  const days = today ? { ...state.days, [key]: withCompletion({ ...today, plan: next }) } : state.days;
  return { ...state, plan: next, days };
}

export interface Goal {
  skill: Skill;
  done: number;
  target: number;
  complete: boolean;
}

export function todayGoals(state: GoalsState, now: Date): Goal[] {
  const day = state.days[dateKey(now)] ?? newDay(state.plan);
  return day.plan.skills.map((skill) => ({
    skill,
    done: Math.min(day.items[skill], day.plan.size),
    target: day.plan.size,
    complete: day.items[skill] >= day.plan.size,
  }));
}

export const isDayComplete = (state: GoalsState, now: Date) => state.days[dateKey(now)]?.complete ?? false;

export type DayStatus = 'done' | 'some' | 'none';

export interface WeekDay {
  date: Date;
  status: DayStatus;
  isToday: boolean;
  isFuture: boolean;
}

export interface Week {
  days: WeekDay[];
  done: number;
  target: WeekTarget;
  complete: boolean;
  /** False when too few days are left. The page then points to next week and does not show a loss. */
  reachable: boolean;
}

export function weekSummary(state: GoalsState, now: Date): Week {
  const today = dateKey(now);
  const days = weekDates(now).map((date): WeekDay => {
    const key = dateKey(date);
    const day = state.days[key];
    const practiced = day !== undefined && SKILLS.some((s) => day.items[s] > 0);
    return {
      date,
      status: day?.complete ? 'done' : practiced ? 'some' : 'none',
      isToday: key === today,
      isFuture: key > today,
    };
  });
  const done = days.filter((d) => d.status === 'done').length;
  const open = days.filter((d) => d.status !== 'done' && (d.isToday || d.isFuture)).length;
  return {
    days,
    done,
    target: state.weekTarget,
    complete: done >= state.weekTarget,
    reachable: done + open >= state.weekTarget,
  };
}

export interface SkillProgress {
  skill: Skill;
  week: number;
  total: number;
}

export function skillProgress(state: GoalsState, now: Date): SkillProgress[] {
  const thisWeek = weekDates(now).map(dateKey);
  return SKILLS.map((skill) => ({
    skill,
    week: thisWeek.reduce((sum, key) => sum + (state.days[key]?.items[skill] ?? 0), 0),
    total: Object.values(state.days).reduce((sum, day) => sum + day.items[skill], 0),
  }));
}

/** The skill with the least practice this week, or null when there is nothing to compare yet. */
export function skillToTryNext(progress: SkillProgress[]): Skill | null {
  const weeks = progress.map((p) => p.week);
  const least = Math.min(...weeks);
  if (least === Math.max(...weeks)) return null;
  return progress.find((p) => p.week === least)?.skill ?? null;
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function parsePlan(value: unknown): Plan {
  if (!isObject(value) || !Array.isArray(value.skills)) return DEFAULT_PLAN;
  return normalizePlan({
    skills: SKILLS.filter((s) => (value.skills as unknown[]).includes(s)),
    size: value.size as GoalSize,
  });
}

/** Reads saved data. Anything damaged falls back to a safe value so the page always opens. */
export function readState(raw: unknown, plan: Plan = DEFAULT_PLAN): GoalsState {
  if (!isObject(raw) || raw.version !== 1) return emptyState(plan);
  const days: GoalsState['days'] = {};
  for (const [key, value] of Object.entries(isObject(raw.days) ? raw.days : {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !isObject(value)) continue;
    const day = newDay(parsePlan(value.plan));
    const items = isObject(value.items) ? value.items : {};
    for (const skill of SKILLS) day.items[skill] = amount(items[skill] as number | undefined, 0);
    day.seconds = amount(value.seconds as number | undefined, 0);
    day.complete = value.complete === true;
    days[key] = day;
  }
  return {
    version: 1,
    plan: parsePlan(raw.plan),
    weekTarget: WEEK_TARGETS.find((t) => t === raw.weekTarget) ?? 4,
    days,
  };
}
