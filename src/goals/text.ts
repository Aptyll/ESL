import type { Skill } from './logic';

/** Every line on the goals screens, in simple English with a Spanish help line. The Spanish needs a fluent check. */
export interface Line {
  en: string;
  es: string;
}

export const SKILL_NAMES: Record<Skill, Line> = {
  listening: { en: 'Listening', es: 'Escuchar' },
  speaking: { en: 'Speaking', es: 'Hablar' },
  reading: { en: 'Reading', es: 'Leer' },
  writing: { en: 'Writing', es: 'Escribir' },
};

export const goalLine = (skill: Skill, n: number): Line =>
  ({
    listening: { en: `Listen ${n} times`, es: `Escucha ${n} veces` },
    speaking: { en: `Speak ${n} times`, es: `Habla ${n} veces` },
    reading: { en: `Read ${n} times`, es: `Lee ${n} veces` },
    writing: { en: `Write ${n} times`, es: `Escribe ${n} veces` },
  })[skill];

export const TEXT = {
  today: { en: 'Today', es: 'Hoy' },
  allDone: { en: 'You did it! See you next time.', es: '¡Lo lograste! Hasta la próxima.' },
  youDidIt: { en: 'You did it!', es: '¡Lo lograste!' },
  allThree: { en: 'All 3 goals are done today.', es: 'Las 3 metas de hoy están listas.' },
  seeYou: { en: 'See you next time', es: 'Hasta la próxima' },
  start: { en: 'Start', es: 'Empezar' },
  keepGoing: { en: 'Keep going', es: 'Seguir' },
  practiceMore: { en: 'Practice more', es: 'Practicar más' },
  thisWeek: { en: 'This week', es: 'Esta semana' },
  weekDone: { en: 'Week goal done! Great work.', es: '¡Meta de la semana lista! Buen trabajo.' },
  weekOpen: { en: 'Pick any days. Missing a day is OK.', es: 'Elige los días. Está bien faltar un día.' },
  weekNext: {
    en: 'Keep practicing. A new week starts Monday.',
    es: 'Sigue practicando. El lunes empieza otra semana.',
  },
  mySkills: { en: 'My skills', es: 'Mis habilidades' },
  skillsNote: { en: 'Your practice this week', es: 'Tu práctica de esta semana' },
  tryNext: { en: 'Try this next', es: 'Prueba esto ahora' },
  myGoals: { en: 'My goals', es: 'Mis metas' },
  pickSkills: { en: 'Pick two with speaking', es: 'Elige dos, además de hablar' },
  pickSize: { en: 'How many each day?', es: '¿Cuántas cada día?' },
  pickDays: { en: 'How many days a week?', es: '¿Cuántos días por semana?' },
} satisfies Record<string, Line>;

export const goalsDone = (done: number, total: number): Line => ({
  en: `${done} of ${total} goals done`,
  es: `${done} de ${total} metas listas`,
});

export const daysDone = (done: number, target: number): Line => ({
  en: `${done} of ${target} days`,
  es: `${done} de ${target} días`,
});

/** What the sound buttons say. */
export const hearGoals = (goals: { skill: Skill; target: number }[]) =>
  `Today. ${goals.map((g) => `${goalLine(g.skill, g.target).en}.`).join(' ')}`;

/** Monday first, to match weekDates. */
export const DAY_NAMES: Line[] = [
  { en: 'Mon', es: 'lun' },
  { en: 'Tue', es: 'mar' },
  { en: 'Wed', es: 'mié' },
  { en: 'Thu', es: 'jue' },
  { en: 'Fri', es: 'vie' },
  { en: 'Sat', es: 'sáb' },
  { en: 'Sun', es: 'dom' },
];

export const DAY_STATUS = { done: 'done', some: 'started', none: 'not yet' } as const;
