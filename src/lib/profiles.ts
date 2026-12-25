import { useSyncExternalStore } from 'react';

/**
 * Students on this device. There are no accounts yet: a profile is a nickname and a picture kept in
 * this browser, and nothing is sent anywhere. Several students can share one school device.
 */
export type Lang = 'en' | 'es';
export type Avatar = 'rocket' | 'heron' | 'tree' | 'sun' | 'flower' | 'mountain';
/** 0 is kindergarten. */
export type Grade = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export const GRADES: Grade[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
/** WIDA's grade groups. Use these, not your own ranges, to choose content by age. */
export type GradeGroup = 'K' | '1' | '2-3' | '4-5' | '6-8' | '9-12';
export function groupOf(grade: Grade): GradeGroup {
  if (grade === 0) return 'K';
  if (grade === 1) return '1';
  if (grade <= 3) return '2-3';
  if (grade <= 5) return '4-5';
  return grade <= 8 ? '6-8' : '9-12';
}
export interface Profile {
  id: string;
  name: string;
  avatar: Avatar;
  /** Home language for help lines. The lessons themselves are always in English. */
  lang: Lang;
  grade: Grade;
}
interface Saved {
  profiles: Profile[];
  current: string | null;
}

const KEY = 'esl:profiles';
const empty: Saved = { profiles: [], current: null };
const listeners = new Set<() => void>();

/** Storage can be blocked or full on managed devices. The site then works, but forgets on reload. */
const memory = new Map<string, string>();
function getItem(key: string): string | null {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}
function setItem(key: string, value: string) {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    /* kept in memory */
  }
}
function parse<T>(text: string | null, fallback: T): T {
  if (text === null) return fallback;
  try {
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
}

let state: Saved = parse(getItem(KEY), empty);

function commit(next: Saved) {
  state = next;
  setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => void listeners.delete(cb);
};

export const useProfiles = () => useSyncExternalStore(subscribe, () => state.profiles);
export const currentProfile = () => state.profiles.find((p) => p.id === state.current) ?? null;
export const useProfile = () => useSyncExternalStore(subscribe, currentProfile);

export function addProfile(p: Omit<Profile, 'id'>) {
  const id = Math.random().toString(36).slice(2, 10);
  commit({ profiles: [...state.profiles, { ...p, id }], current: id });
  // Progress lives only here, so ask the browser not to clear it when space runs low.
  void navigator.storage?.persist?.().catch(() => false);
}
export function updateProfile(change: Partial<Omit<Profile, 'id'>>, id = state.current) {
  commit({
    ...state,
    profiles: state.profiles.map((p) => (p.id === id ? { ...p, ...change } : p)),
  });
}
export const choosePerson = (id: string) => commit({ ...state, current: id });
export const signOut = () => commit({ ...state, current: null });

/** Removes a student and everything saved for them on this device. */
export function removeProfile(id: string) {
  const prefix = `esl:${id}:`;
  for (const key of [...memory.keys()]) if (key.startsWith(prefix)) memory.delete(key);
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(prefix)) localStorage.removeItem(key);
  } catch {
    /* nothing stored */
  }
  commit({ profiles: state.profiles.filter((p) => p.id !== id), current: state.current === id ? null : state.current });
}

/** Save and load data for the current student. Each feature picks its own key, such as "goals". */
export function loadFor<T>(key: string, fallback: T): T {
  return state.current ? parse(getItem(`esl:${state.current}:${key}`), fallback) : fallback;
}
export function saveFor(key: string, value: unknown) {
  if (state.current) setItem(`esl:${state.current}:${key}`, JSON.stringify(value));
}
