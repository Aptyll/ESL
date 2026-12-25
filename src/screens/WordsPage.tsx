import { Picture } from '../lesson/Player';
import { useLevel } from '../lesson/content';
import { useProgress } from '../lesson/useProgress';
import { speak } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { EmptyPage, Hear, Help } from '../shell/ui';
import { LoadError } from './LessonPage';

export function WordsPage() {
  const { level, failed, retry } = useLevel(1);
  const [progress] = useProgress(1);
  if (failed) return <LoadError retry={retry} />;
  if (!level) return null;
  const known = progress.words.filter((id) => id in level.items);
  if (!known.length)
    return (
      <EmptyPage title="My words">
        <div className="row">
          <p>Your new words will be here.</p>
          <Hear text="Your new words will be here. Start a lesson!" />
        </div>
        <Help es="Tus palabras nuevas estarán aquí." />
        <div>
          <a className="btn" href="#level-1">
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
          <p>
            You know {known.length} {known.length === 1 ? 'word or sentence' : 'words and sentences'}. Tap to hear.
          </p>
          <Hear text="Tap a picture to hear the word." />
        </div>
        <Help es="Toca un dibujo para escuchar." />
      </div>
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
    </div>
  );
}
