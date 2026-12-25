import { useEffect, useState } from 'react';
import { SLOW, speak } from '../../lib/speech';
import { Icon } from '../../shell/Icon';
import { Hear, Help } from '../../shell/ui';
import type { Level, Step } from '../content';
import { shuffle } from '../logic';
import { Picture } from '../Player';
import './level2.css';

/** A picture story, a page at a time. Nothing to get wrong. */
export interface StoryStep {
  type: 'story';
  title: string;
  titleEs?: string;
  /** Item ids, in order. */
  pages: string[];
}
/** A question about one item, with short answers to choose from. */
export interface QuestionStep {
  type: 'question';
  id: string;
  ask: string;
  askEs?: string;
  options: string[];
  answer: string;
  /** Hide the item's words, so that the student has to listen to them. */
  heard?: boolean;
}
/** The pages of a story to put back in order. `ids` is the right order. */
export interface SequenceStep {
  type: 'sequence';
  ids: string[];
}
type Own = StoryStep | QuestionStep | SequenceStep;

/** What to read aloud when one of these steps opens. */
export function opening(level: Level, step: Step): string | null {
  if (step.type === 'story') return level.items[step.pages[0]].text;
  if (step.type === 'question') return step.heard ? `${level.items[step.id].text} ${step.ask}` : step.ask;
  return null;
}

interface Props<S> {
  level: Level;
  step: S;
  check: boolean;
  onWrong: () => void;
  onDone: () => void;
}
export function Level2Step(props: Props<Step>) {
  const { step } = props;
  if (step.type === 'story') return <Story {...props} step={step} />;
  if (step.type === 'question') return <Question {...props} step={step} />;
  if (step.type === 'sequence') return <Sequence {...props} step={step} />;
  return null;
}

function Story({ level, step, onDone }: Props<Extract<Own, { type: 'story' }>>) {
  const [at, setAt] = useState(0);
  const last = step.pages.length - 1;
  const { text, es, pic } = level.items[step.pages[at]];
  const turn = (to: number) => {
    setAt(to);
    void speak(level.items[step.pages[to]].text);
    if (to === last) onDone();
  };
  return (
    <>
      <div>
        <h2>{step.title}</h2>
        <Help es={step.titleEs} />
      </div>
      <Picture level={level} pic={pic} />
      <div aria-live="polite">
        <p className="word long">{text}</p>
        <Help es={es} />
      </div>
      <div className="sound">
        <button type="button" className="play" aria-label="Listen" onClick={() => void speak(text)}>
          <Icon name="sound" size={36} />
        </button>
        <button type="button" className="btn quiet small" onClick={() => void speak(text, SLOW)}>
          Slow
        </button>
      </div>
      <div className="story-turn">
        <button type="button" className="btn quiet small" disabled={at === 0} onClick={() => turn(at - 1)}>
          <Icon name="back" size={22} /> Back
        </button>
        <strong>
          {at + 1} of {last + 1}
        </strong>
        <button type="button" className="btn small" disabled={at === last} onClick={() => turn(at + 1)}>
          More <Icon name="next" size={22} width={2.8} />
        </button>
      </div>
    </>
  );
}

function Question({ level, step, check, onWrong, onDone }: Props<Extract<Own, { type: 'question' }>>) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const { text, pic } = level.items[step.id];
  const finish = () => {
    setSolved(true);
    onDone();
  };
  const choose = (o: string) => {
    if (solved || wrong.includes(o)) return;
    void speak(o);
    if (o === step.answer) return finish();
    setWrong([...wrong, o]);
    onWrong();
    if (check) finish();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const o = step.options[Number(e.key) - 1];
      if (o && !e.ctrlKey && !e.metaKey && !e.altKey) choose(o);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  return (
    <>
      <Picture level={level} pic={pic} />
      <div className="row question-line">
        {(!step.heard || solved) && <p>{text}</p>}
        <Hear text={text} label="Hear the sentence" />
      </div>
      <div className="row question-line">
        <h2>{step.ask}</h2>
        <Hear text={step.ask} label="Hear the question" />
      </div>
      <Help es={step.askEs} />
      <div className="options">
        {step.options.map((o) => {
          const state = solved && o === step.answer ? 'right' : wrong.includes(o) ? 'wrong' : undefined;
          return (
            <div key={o} className={state}>
              <button type="button" disabled={solved || state === 'wrong'} onClick={() => choose(o)}>
                {o}
                {state && <Icon name={state === 'right' ? 'check' : 'close'} size={24} width={3.5} />}
                {state && <span className="unseen-label">{state}</span>}
              </button>
              <Hear text={o} />
            </div>
          );
        })}
      </div>
    </>
  );
}

function Sequence({ level, step, onWrong, onDone }: Props<Extract<Own, { type: 'sequence' }>>) {
  const { ids } = step;
  const [shown] = useState(() => {
    const mixed = shuffle(ids);
    return mixed.every((id, i) => id === ids[i]) ? [...ids].reverse() : mixed;
  });
  const [placed, setPlaced] = useState(0);
  const [shake, setShake] = useState<string | null>(null);
  const place = (id: string) => {
    if (id !== ids[placed]) {
      setShake(id);
      return onWrong();
    }
    void speak(level.items[id].text);
    setPlaced(placed + 1);
    if (placed + 1 === ids.length) onDone();
  };
  return (
    <div className="sequence">
      {shown.map((id) => {
        const at = ids.indexOf(id);
        const done = at < placed;
        return (
          <button
            key={id}
            type="button"
            className={[done && 'done', shake === id && 'shake'].filter(Boolean).join(' ')}
            disabled={done}
            onAnimationEnd={() => setShake(null)}
            onClick={() => place(id)}
          >
            <Picture level={level} pic={level.items[id].pic} />
            {level.items[id].text}
            {done && <span className="pair">{at + 1}</span>}
          </button>
        );
      })}
    </div>
  );
}
