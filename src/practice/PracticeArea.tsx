import { type GradeGroup, groupOf, useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { Icon, type IconName } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { ChoicePractice } from './ChoicePractice';
import { setsFor } from './content';
import { loadResults, resultOf } from './progress';
import { practiceRoute, readRoute, skills } from './routes';
import { Scene } from './Scene';
import { Diagram } from './Diagram';
import { SpeakingPractice } from './SpeakingPractice';
import { hasSkill, type PracticeSet, type Skill } from './types';
import { WritingPractice } from './WritingPractice';
import './practice.css';

const about: Record<Skill, { title: string; icon: IconName; es: string; what: string; whatEs: string; test: string }> =
  {
    listening: {
      title: 'Listening',
      icon: 'listen',
      es: 'Escuchar',
      what: 'Hear it. Pick the answer.',
      whatEs: 'Escucha y elige la respuesta.',
      test: 'On the test, you usually hear each clip one time. Here you can hear it again.',
    },
    reading: {
      title: 'Reading',
      icon: 'read',
      es: 'Leer',
      what: 'Read it. Pick the answer.',
      whatEs: 'Lee y elige la respuesta.',
      test: 'On the test, you read by yourself. Here you can tap a sound button after you answer.',
    },
    speaking: {
      title: 'Speaking',
      icon: 'speak',
      es: 'Hablar',
      what: 'Hear an example. Then it is your turn.',
      whatEs: 'Escucha un ejemplo. Después es tu turno.',
      test: 'On the test, you also hear another student answer first. Say as much as you can.',
    },
    writing: {
      title: 'Writing',
      icon: 'write',
      es: 'Escribir',
      what: 'Look at the picture. Write your ideas.',
      whatEs: 'Mira el dibujo. Escribe tus ideas.',
      test: 'On the test, use your own words. Copying the question does not count.',
    },
  };

export function PracticeArea({ route }: { route: string }) {
  const { skill, set } = readRoute(route);
  const grades = groupOf(useProfile()?.grade ?? 4);
  if (!skill) return <SkillList grades={grades} />;
  if (!set) return <SetList skill={skill} grades={grades} />;
  const key = `${skill}:${set.id}`;
  if (skill === 'speaking') return hasSkill(set, skill) && <SpeakingPractice key={key} set={set} />;
  if (skill === 'writing') return hasSkill(set, skill) && <WritingPractice key={key} set={set} />;
  return <ChoicePractice key={key} skill={skill} set={set} questions={set[skill] ?? []} />;
}

function SkillList({ grades }: { grades: GradeGroup }) {
  const results = loadResults();
  return (
    <div className="page">
      <header>
        <h1>Practice</h1>
        <p className="row pa-lead">
          Try questions like the ones on the ACCESS test.
          <Hear text="Try questions like the ones on the ACCESS test." />
        </p>
        <Help es="Prueba preguntas parecidas a las del examen ACCESS." />
      </header>
      <ul className="pa-skills">
        {skills.map((skill) => {
          const { title, icon, es, what, whatEs } = about[skill];
          const sets = setsFor(grades, skill);
          const done = sets.filter((set) => resultOf(results, skill, set)).length;
          return (
            <li key={skill}>
              <button type="button" className={`pa-skill pa-${skill}`} onClick={() => go(practiceRoute(skill))}>
                <span className="pa-skill-icon">
                  <Icon name={icon} size={34} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <Help es={es} />
                  <span className="pa-what">{what}</span>
                  <Help es={whatEs} />
                </span>
                <span className="pa-count">
                  {done} of {sets.length} done
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SetList({ skill, grades }: { skill: Skill; grades: GradeGroup }) {
  const results = loadResults();
  const { title, es, test } = about[skill];
  return (
    <div className="page">
      <button type="button" className="btn quiet small pa-back" onClick={() => go(practiceRoute())}>
        <Icon name="back" size={20} />
        All practice
      </button>
      <header>
        <h1>{title}</h1>
        <Help es={es} />
        <p className="row pa-lead">
          {test}
          <Hear text={test} />
        </p>
      </header>
      <ul className="pa-sets">
        {setsFor(grades, skill).map((set) => (
          <li key={set.id}>
            <SetCard skill={skill} set={set} result={resultOf(results, skill, set)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function SetCard({ skill, set, result }: { skill: Skill; set: PracticeSet; result: ReturnType<typeof resultOf> }) {
  const total = skill === 'listening' || skill === 'reading' ? set[skill]?.length : undefined;
  const pictures = Object.values(set.listening?.[0]?.pictures ?? {});
  const score = result?.best === undefined ? 'Done' : `Best: ${result.best} of ${total}`;
  return (
    <button type="button" className="pa-set" onClick={() => go(practiceRoute(skill, set))}>
      {set.scene ? (
        <Scene id={set.scene} alt="" />
      ) : (
        <span className="pa-cover">
          {pictures.map((picture, i) => (
            <Diagram key={i} spec={picture} />
          ))}
        </span>
      )}
      <span className="pa-set-text">
        <strong>{set.title}</strong>
        <span className="note">{set.subject}</span>
        {result && (
          <span className="pa-done">
            <Icon name="check" size={18} width={3} />
            {score}
          </span>
        )}
      </span>
    </button>
  );
}
