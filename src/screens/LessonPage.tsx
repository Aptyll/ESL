import { useMemo, useRef, useState } from 'react';
import rocket from '../assets/rocket.svg';
import { recordActivity } from '../goals';
import { Picture, Player } from '../lesson/Player';
import { type Level, type Skill, type Step, stepsFor, useLevel } from '../lesson/content';
import { type Run, completeLesson, nextLesson, practiceSteps } from '../lesson/logic';
import { useProgress } from '../lesson/useProgress';
import { useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { EmptyPage, Hear, Help } from '../shell/ui';

export function LoadError({ retry }: { retry: () => void }) {
  return (
    <EmptyPage title="The lessons did not load.">
      <p>Check the internet, then try again.</p>
      <Help es="Revisa el internet e intenta otra vez." />
      <div>
        <button type="button" className="btn" onClick={retry}>
          Try again
        </button>
      </div>
    </EmptyPage>
  );
}

/** Reports items to the daily goals, and remembers whether one of them finished the day's goals. */
function useGoals() {
  const met = useRef(false);
  return {
    record: (skill: Skill, seconds: number) => {
      if (recordActivity({ skill, seconds })) met.current = true;
    },
    /** The last button of a lesson: shows the goals reward if it was just earned. */
    leave: (to: string) => go(met.current ? 'goals-done' : to),
    met,
  };
}

/** One lesson of a level, such as #lesson-hello-1. */
export function LessonPage({ id }: { id: string }) {
  const { level, failed, retry } = useLevel(1);
  const [progress, setProgress] = useProgress(1);
  const grade = useProfile()?.grade ?? 0;
  const [run, setRun] = useState<Run | null>(null);
  const goals = useGoals();
  const lesson = level?.lessons.find((l) => l.id === id);
  const steps = useMemo(() => (lesson ? stepsFor(lesson.steps, grade) : []), [lesson, grade]);
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  if (!lesson || !steps.length)
    return (
      <EmptyPage title="We can't find this lesson.">
        <div>
          <a className="btn" href="#level-1">
            See all lessons
          </a>
        </div>
      </EmptyPage>
    );
  if (!run)
    return (
      <Player
        level={level}
        steps={steps}
        check={lesson.check}
        onItem={goals.record}
        onQuit={() => go('level-1')}
        onFinish={(r) => {
          setProgress(completeLesson(progress, { ...lesson, steps }, r));
          setRun(r);
        }}
      />
    );
  const next = nextLesson(level, progress);
  const right = Object.values(run.first).filter(Boolean).length;
  return (
    <Finish
      level={level}
      title={lesson.check ? `${right} of ${steps.length}` : 'Great work!'}
      line={lesson.check ? 'You finished the check.' : 'You finished the lesson.'}
      es={lesson.check ? 'Terminaste la prueba.' : 'Terminaste la lección.'}
      words={steps.flatMap((s) => (s.type === 'learn' ? [s.id] : []))}
      more={next ? { label: 'Next lesson', run: () => goals.leave(`lesson-${next.id}`) } : undefined}
      onGoals={() => goals.leave('today')}
    />
  );
}

/** A few items of one skill from lessons already done, such as #skill-speaking. */
export function SkillPage({ skill }: { skill: Skill }) {
  const { level, failed, retry } = useLevel(1);
  const [progress] = useProgress(1);
  const grade = useProfile()?.grade ?? 0;
  const goals = useGoals();
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  // A new set each round, and the same set while the student works through it.
  const steps = useMemo<Step[]>(
    () => (level ? practiceSteps(level, progress, skill, grade) : []),
    [level, progress, skill, grade, round],
  );
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  // A new student has nothing to practice yet. The next lesson covers every skill.
  if (!steps.length) return <LessonPage id={(nextLesson(level, progress) ?? level.lessons[0]).id} />;
  if (!done)
    return (
      <Player key={round} level={level} steps={steps} onItem={goals.record} onQuit={() => go('today')} onFinish={() => setDone(true)} />
    );
  return (
    <Finish
      level={level}
      title="Great work!"
      line={`You practiced ${skill}.`}
      es="¡Buen trabajo!"
      words={[]}
      more={{
        label: 'Keep going',
        run: () => {
          if (goals.met.current) return goals.leave('today');
          setRound(round + 1);
          setDone(false);
        },
      }}
      onGoals={() => goals.leave('today')}
    />
  );
}

interface FinishProps {
  level: Level;
  title: string;
  line: string;
  es: string;
  words: string[];
  more?: { label: string; run: () => void };
  onGoals: () => void;
}
function Finish({ level, title, line, es, words, more, onGoals }: FinishProps) {
  return (
    <div className="finish">
      <div className="sky">
        <img src={rocket} alt="" />
      </div>
      <main>
        <div>
          <h1>{title}</h1>
          <div className="row">
            <p>{line}</p>
            <Hear text={`${title} ${line}`} />
          </div>
          <Help es={es} />
        </div>
        {words.length > 0 && (
          <div className="cards">
            {words.map((id) => (
              <button key={id} type="button" className="card" onClick={() => void speak(level.items[id].say ?? level.items[id].text)}>
                <Picture level={level} pic={level.items[id].pic} />
                {level.items[id].text}
              </button>
            ))}
          </div>
        )}
        <div className="row">
          <button type="button" className="btn quiet" onClick={onGoals}>
            See my goals
          </button>
          {more && (
            <button type="button" className="btn" onClick={more.run}>
              {more.label} <Icon name="next" size={26} width={2.8} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
