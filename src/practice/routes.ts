import { practiceSets } from './content';
import type { PracticeSet, Skill } from './types';

export const skills: Skill[] = ['listening', 'reading', 'speaking', 'writing'];

export const isPracticeRoute = (route: string) => route === 'practice' || route.startsWith('practice-');

export const practiceRoute = (skill?: Skill, set?: PracticeSet) =>
  ['practice', skill, set?.id].filter(Boolean).join('-');

/** Reads #practice, #practice-reading and #practice-reading-our-town. Anything unknown is left out. */
export function readRoute(route: string): { skill?: Skill; set?: PracticeSet } {
  const skill = skills.find((s) => route === `practice-${s}` || route.startsWith(`practice-${s}-`));
  const set = skill && practiceSets.find((s) => route === practiceRoute(skill, s));
  return { skill, set };
}
