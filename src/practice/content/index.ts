import type { GradeGroup } from '../../lib/profiles';
import { hasSkill, type PracticeSet, type SetWith, type Skill } from '../types';
import { grade1 } from './grade-1';
import { grades2to3 } from './grades-2-3';
import { grades4to5 } from './grades-4-5';
import { grades6to8 } from './grades-6-8';
import { grades9to12 } from './grades-9-12';
import { kindergarten } from './kindergarten';
import { pictureListening } from './picture-listening';
import { riverSpeaking } from './river-speaking';

export const practiceSets: PracticeSet[] = [
  ...pictureListening,
  ...riverSpeaking,
  ...kindergarten,
  ...grade1,
  ...grades2to3,
  ...grades4to5,
  ...grades6to8,
  ...grades9to12,
];

export const setsFor = <S extends Skill>(grades: GradeGroup, skill: S): SetWith<S>[] =>
  practiceSets.filter((set) => set.grades === grades).filter((set) => hasSkill(set, skill));
