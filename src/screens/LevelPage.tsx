import { pictureUrl, stepsFor, titleFor, useLevel, wordsFor } from '../lesson/content';
import { READY, useCurrentLevel } from '../lesson/levels';
import { nextLesson } from '../lesson/logic';
import { useProgress } from '../lesson/useProgress';
import { useProfile } from '../lib/profiles';
import { Icon } from '../shell/Icon';
import { EmptyPage, Hear, Help } from '../shell/ui';
import { LoadError } from './LessonPage';
import './path.css';

export function LevelPage({ n }: { n: number }) {
  const [current] = useCurrentLevel();
  if (!READY.includes(n))
    return (
      <EmptyPage title={`Level ${n}`}>
        <div className="row">
          <p>We are still making these lessons.</p>
          <Hear text={`We are still making these lessons. Go to level ${current}.`} />
        </div>
        <Help es="Todavía estamos haciendo estas lecciones." />
        <div>
          <a className="btn" href={`#level-${current}`}>
            Go to Level {current} <Icon name="next" size={26} />
          </a>
        </div>
      </EmptyPage>
    );
  return <Lessons n={n} />;
}

function Lessons({ n }: { n: number }) {
  const { level, failed, retry } = useLevel(n);
  const [progress] = useProgress(n);
  const grade = useProfile()?.grade ?? 0;
  const [current, setCurrent] = useCurrentLevel();
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  const next = nextLesson(level, progress);
  const checks = level.lessons.filter((l) => l.check);
  const link = (l: (typeof level.lessons)[number], label: string) => (
    <a key={l.id} href={`#lesson-${l.id}`} className={l.id === next?.id ? 'next' : undefined}>
      <span>{label}</span>
      {l.id in progress.done ? (
        <span className="row" style={{ gap: 6 }}>
          {l.check && `Best ${progress.done[l.id]} of ${stepsFor(l.steps, grade).length}`}
          <Icon name="check" width={3.2} />
          <span className="unseen-label">Done</span>
        </span>
      ) : (
        <Icon name="next" width={2.6} />
      )}
    </a>
  );
  return (
    <div className="page">
      <div className="row level-head">
        <a className="hear" href="#path" aria-label="Back to my path">
          <Icon name="back" />
        </a>
        <h1>
          Level {n} {level.name}
        </h1>
        {n !== current && (
          <button type="button" className="btn" onClick={() => setCurrent(n)}>
            Work in Level {n}
          </button>
        )}
      </div>
      <div className="units">
        {level.units.map((u) => (
          <section key={u.id} className="unit" style={{ background: u.color }}>
            <div className="row">
              <div>
                <h2>{u.title}</h2>
                <Help es={u.es} />
              </div>
              <Hear text={u.title} />
            </div>
            <div className="trio">
              {wordsFor(level, u, grade).slice(0, 3).map((id) => (
                <img key={id} src={pictureUrl(n, level.items[id].pic)} alt="" loading="lazy" />
              ))}
            </div>
            <div className="lessons">
              {level.lessons.filter((l) => l.unit === u.id).map((l) => link(l, `${l.day}. ${titleFor(l, grade)}`))}
            </div>
          </section>
        ))}
        {checks.map((l) => (
          <section key={l.id} className="unit" style={{ background: 'var(--line)' }}>
            <h2>{l.title}</h2>
            <p>What do you know now?</p>
            <div className="lessons">{link(l, 'Listening and reading')}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
