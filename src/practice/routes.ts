import { practiceSets } from './content';
import { hasSkill, type PracticeSet, type Skill } from './types';

export const skills: Skill[] = ['listening', 'reading', 'speaking', 'writing'];

export const isPracticeRoute = (route: string) => route === 'practice' || route.startsWith('practice-');

/** A set fills the screen, without the menu. */
export const isPracticeSetRoute = (route: string) => isPracticeRoute(route) && readRoute(route).set !== undefined;

export const practiceRoute = (skill?: Skill, set?: PracticeSet) =>
  ['practice', skill, set?.id].filter(Boolean).join('-');

/** Reads #practice, #practice-reading and #practice-reading-our-town. Anything unknown is left out. */
export function readRoute(route: string): { skill?: Skill; set?: PracticeSet } {
  const skill = skills.find((s) => route === `practice-${s}` || route.startsWith(`practice-${s}-`));
  const set = skill && practiceSets.find((s) => hasSkill(s, skill) && route === practiceRoute(skill, s));
  return { skill, set };
}
