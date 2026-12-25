import { useSyncExternalStore } from 'react';
import { type Profile, currentProfile, loadFor, saveFor, useProfile } from '../lib/profiles';
import {
  choosePlan,
  isDayComplete,
  planFor,
  readState,
  record,
  type Activity,
  type GoalsState,
  type Plan,
  type WeekTarget,
} from './logic';

/** Goals of the current student, kept on this device through lib/profiles. */
const KEY = 'goals';

let cache: { student: Profile | null; state: GoalsState } | null = null;
const listeners = new Set<() => void>();

export function getGoals(): GoalsState {
  const student = currentProfile();
  // The profile is a new object after any edit, so a changed grade also reloads.
  if (cache?.student !== student)
    cache = { student, state: readState(loadFor<unknown>(KEY, null), planFor(student?.grade ?? 4)) };
  return cache.state;
}

function save(state: GoalsState) {
  cache = { student: currentProfile(), state };
  saveFor(KEY, state);
  listeners.forEach((l) => l());
}

/** Reads the saved copy again first, so that a second open tab does not undo this one's work. */
function change(update: (state: GoalsState) => GoalsState) {
  cache = null;
  save(update(getGoals()));
}

/**
 * Call when a student finishes an item, or a group of items in one skill. Returns true when this one
 * finished the day, by goals or by time: show the reward (#goals-done) at the next natural stop.
 */
export function recordActivity(activity: Activity): boolean {
  const now = new Date();
  const isDone = () => isDayComplete(getGoals(), now);
  const before = isDone();
  change((s) => record(s, activity, now));
  return !before && isDone();
}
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
