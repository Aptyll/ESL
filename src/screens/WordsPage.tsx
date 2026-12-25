import { Picture } from '../lesson/Player';
import { useLevel } from '../lesson/content';
import { READY, useCurrentLevel } from '../lesson/levels';
import { noProgress } from '../lesson/logic';
import { useProgress } from '../lesson/useProgress';
import { loadFor } from '../lib/profiles';
import { speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { EmptyPage, Hear, Help } from '../shell/ui';
import { LoadError } from './LessonPage';

export function WordsPage() {
  const [current] = useCurrentLevel();
  // The newest level first. Words from earlier levels stay.
  const learned = [...READY].reverse().filter((n) => loadFor(`level-${n}`, noProgress).words.length > 0);
  if (!learned.length)
    return (
      <EmptyPage title="My words">
        <div className="row">
          <p>Your new words will be here.</p>
          <Hear text="Your new words will be here. Start a lesson!" />
        </div>
        <Help es="Tus palabras nuevas estarán aquí." />
        <div>
          <a className="btn" href={`#level-${current}`}>
            Start a lesson <Icon name="next" size={26} width={2.8} />
          </a>
        </div>
      </EmptyPage>
    );
  return (
    <div className="page">
      <div>
        <h1>My words</h1>
        <div className="row">
          <p>Tap a picture to hear the word.</p>
          <Hear text="Tap a picture to hear the word." />
        </div>
        <Help es="Toca un dibujo para escuchar." />
      </div>
      {learned.map((n) => (
        <LevelWords key={n} n={n} title={learned.length > 1} />
      ))}
    </div>
  );
}

function LevelWords({ n, title }: { n: number; title: boolean }) {
  const { level, failed, retry } = useLevel(n);
  const [progress] = useProgress(n);
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  const known = progress.words.filter((id) => id in level.items);
  const count = `${known.length} ${known.length === 1 ? 'word or sentence' : 'words and sentences'}`;
  return (
    <section>
      <h2>{title ? `Level ${n}: ${count}` : `You know ${count}`}</h2>
      <div className="cards">
        {[...known].reverse().map((id) => {
          const i = level.items[id];
          return (
            <button key={id} type="button" className="card" onClick={() => void speak(i.say ?? i.text)}>
              <Picture level={level} pic={i.pic} />
              {i.text}
              <Help es={i.es} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
