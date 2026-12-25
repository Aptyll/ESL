import { useSyncExternalStore } from 'react';
import { currentProfile, loadFor, saveFor, useProfile } from '../lib/profiles';
import { choosePlan, readState, record, type Activity, type GoalsState, type Plan, type WeekTarget } from './logic';

/** Goals of the current student, kept on this device through lib/profiles. */
const KEY = 'goals';

let cache: { student: string | null; state: GoalsState } | null = null;
const listeners = new Set<() => void>();

export function getGoals(): GoalsState {
  const student = currentProfile()?.id ?? null;
  if (cache?.student !== student) cache = { student, state: readState(loadFor<unknown>(KEY, null)) };
  return cache.state;
}

function save(state: GoalsState) {
  cache = { student: currentProfile()?.id ?? null, state };
  saveFor(KEY, state);
  listeners.forEach((l) => l());
}

/** Reads the saved copy again first, so that a second open tab does not undo this one's work. */
function change(update: (state: GoalsState) => GoalsState) {
  cache = null;
  save(update(getGoals()));
}

/** Call when a student finishes an item, or a group of items in one skill. Safe to call from anywhere. */
export const recordActivity = (activity: Activity) => change((s) => record(s, activity, new Date()));
export const savePlan = (plan: Plan) => change((s) => choosePlan(s, plan, new Date()));
export const saveWeekTarget = (weekTarget: WeekTarget) => change((s) => ({ ...s, weekTarget }));

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

export function useGoals(): GoalsState {
  useProfile(); // shows the new student's goals after a switch
  return useSyncExternalStore(subscribe, getGoals);
}
