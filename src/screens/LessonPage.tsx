import { useMemo, useRef, useState } from 'react';
import rocket from '../assets/rocket.svg';
import { recordActivity } from '../goals';
import { dateKey } from '../goals/logic';
import { Picture, Player } from '../lesson/Player';
import { type Level, type Skill, type Step, stepsFor, useLevel } from '../lesson/content';
import { levelAfterCheck, levelOfLesson, useCurrentLevel } from '../lesson/levels';
import { type Run, type SavedRun, completeLesson, completeReview, nextLesson, practiceSteps, resume, saveRun } from '../lesson/logic';
import { useProgress } from '../lesson/useProgress';
import { loadFor, saveFor, useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { EmptyPage, Hear, Help } from '../shell/ui';

/** The one unfinished lesson of the current student. */
export const RUN_KEY = 'unfinished';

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
  };
}

/** One lesson of a level, such as #lesson-hello-1, or the review after it, such as #review-hello-1. */
export function LessonPage({ id, review = false }: { id: string; review?: boolean }) {
  const n = levelOfLesson(id);
  const { level, failed, retry } = useLevel(n);
  const [progress, setProgress] = useProgress(n);
  const [current, setCurrent] = useCurrentLevel();
  const grade = useProfile()?.grade ?? 0;
  const [run, setRun] = useState<Run | null>(null);
  // Read once: the player keeps its own place after that.
  const [saved] = useState(() => loadFor<SavedRun | null>(RUN_KEY, null));
  const goals = useGoals();
  const lesson = level?.lessons.find((l) => l.id === id);
  const [repeat] = useState(() => id in progress.done);
  const page = `${review ? 'review' : 'lesson'}-${id}`;
  const steps = useMemo(() => {
    if (!lesson) return [];
    if (review) return stepsFor(lesson.review ?? [], grade);
    return stepsFor([...((!repeat && lesson.warmup) || []), ...lesson.steps], grade);
  }, [lesson, review, repeat, grade]);
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  if (!lesson || !steps.length)
    return (
      <EmptyPage title="We can't find this lesson.">
        <div>
          <a className="btn" href={`#level-${current}`}>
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
        from={resume(saved, page, steps)}
        onStep={(r) => saveFor(RUN_KEY, saveRun(page, steps, r))}
        onQuit={() => go(`level-${n}`)}
        onFinish={(r) => {
          setProgress(
            review
              ? completeReview(progress, id)
              : completeLesson(progress, { ...lesson, steps }, r, dateKey(new Date())),
          );
          if (lesson.check && n === current) {
            const right = Object.values(r.first).filter(Boolean).length;
            setCurrent(levelAfterCheck(n, right, steps.length));
          }
          saveFor(RUN_KEY, null);
          setRun(r);
        }}
      />
    );
  const up = lesson.check && current > n;
  const right = Object.values(run.first).filter(Boolean).length;
  return (
    <Finish
      level={level}
      title={lesson.check ? `${right} of ${steps.length}` : 'Great work!'}
      line={up ? `Now you are in Level ${current}!` : lesson.check ? 'You finished the check.' : review ? 'You finished the review.' : 'You finished the lesson.'}
      es={up ? `¡Ahora estás en el nivel ${current}!` : lesson.check ? 'Terminaste la prueba.' : review ? 'Terminaste el repaso.' : 'Terminaste la lección.'}
      words={steps.flatMap((s) => (s.type === 'learn' ? [s.id] : []))}
      onMore={() => goals.leave('session')}
      onGoals={() => goals.leave('today')}
    />
  );
}

/** A few items of one skill from lessons already done, such as #skill-speaking. */
export function SkillPage({ skill }: { skill: Skill }) {
  const [current] = useCurrentLevel();
  const { level, failed, retry } = useLevel(current);
  const [progress] = useProgress(current);
  const grade = useProfile()?.grade ?? 0;
  const goals = useGoals();
  const [done, setDone] = useState(false);
  // The same set for as long as the student works through it.
  const steps = useMemo<Step[]>(
    () => (level ? practiceSteps(level, progress, skill, grade) : []),
    [level, progress, skill, grade],
  );
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  // A new student has nothing to practice yet. The next lesson covers every skill.
  if (!steps.length) return <LessonPage id={(nextLesson(level, progress) ?? level.lessons[0]).id} />;
  if (!done)
    return (
      <Player level={level} steps={steps} onItem={goals.record} onQuit={() => go('today')} onFinish={() => setDone(true)} />
    );
  return (
    <Finish
      level={level}
      title="Great work!"
      line={`You practiced ${skill}.`}
      es="¡Buen trabajo!"
      words={[]}
      onMore={() => goals.leave('session')}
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
  onMore: () => void;
  onGoals: () => void;
}
function Finish({ level, title, line, es, words, onMore, onGoals }: FinishProps) {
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
          <button type="button" className="btn" onClick={onMore}>
            Keep going <Icon name="next" size={26} width={2.8} />
          </button>
        </div>
      </main>
    </div>
  );
}
