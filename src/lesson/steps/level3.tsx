import { Fragment, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { loadFor, saveFor, useProfile } from '../../lib/profiles';
import { onSoundChange, soundBroken, speak } from '../../lib/speech';
import { Words } from '../../practice/Words';
import '../../practice/practice.css';
import { Icon } from '../../shell/Icon';
import { Hear, Help } from '../../shell/ui';
import { SoundCard } from '../../sound/SoundCard';
import type { Level, Source, Step } from '../content';
import { Picture, Speak } from '../Player';
import './level3.css';

/** Steps for longer language: word meanings, texts, open speaking and open writing. */
export type LongStep = Extract<Step, { type: 'meaning' | 'passage' | 'talk' | 'tell' | 'compose' }>;
const types: Step['type'][] = ['meaning', 'passage', 'talk', 'tell', 'compose'];
export const isLong = (s: Step): s is LongStep => types.includes(s.type);

interface Props<S extends LongStep = LongStep> {
  level: Level;
  step: S;
  check: boolean;
  onDone: (clean: boolean) => void;
}
type Of<T extends LongStep['type']> = Props<Extract<LongStep, { type: T }>>;

export function LongStepView({ step, ...rest }: Props) {
  if (step.type === 'meaning') return <Meaning step={step} {...rest} />;
  if (step.type === 'tell') return <Tell step={step} {...rest} />;
  if (step.type === 'compose') return <Compose step={step} {...rest} />;
  return <Text step={step} {...rest} />;
}

/** A talk of more characters than this, about 30 seconds, is not played again by itself for its other questions. */
const LONG_TALK = 400;

/** Kindergarten and grade 1 hear everything. */
const useYoung = () => (useProfile()?.grade ?? 0) <= 1;

function Ask({ text, es }: { text: string; es: string }) {
  return (
    <div className="ask">
      <div className="row">
        <h1>{text}</h1>
        <Hear text={text} label="Hear what to do" />
      </div>
      <Help es={es} />
    </div>
  );
}

function Foot({ onNext, children = 'Next' }: { onNext?: () => void; children?: ReactNode }) {
  return (
    <div className="player-foot">
      {onNext && (
        <button type="button" className="btn" onClick={onNext}>
          {children}
          <Icon name="next" size={26} width={2.8} />
        </button>
      )}
    </div>
  );
}

function Meaning({ level, step, check, onDone }: Of<'meaning'>) {
  const item = level.items[step.id];
  const [solved, setSolved] = useState(false);
  const missed = useRef(false);
  return (
    <>
      <div className="stage">
        <Ask text="Which word means this?" es="¿Qué palabra significa esto?" />
        <div className="row meaning">
          <p className="word long">{item.mean}</p>
          <Hear text={item.mean ?? ''} />
        </div>
        <Options
          options={step.options}
          answer={item.text}
          check={check}
          onWrong={() => (missed.current = true)}
          onSolved={() => {
            setSolved(true);
            void speak(item.text);
          }}
        />
        {solved && item.pic && <Picture level={level} pic={item.pic} />}
      </div>
      <Foot onNext={solved ? () => onDone(!missed.current) : undefined} />
    </>
  );
}

function Text({ level, step, check, onDone }: Of<'passage' | 'talk'>) {
  const young = useYoung();
  const talk = step.type === 'talk';
  const [solved, setSolved] = useState(false);
  const missed = useRef(false);
  const why = useRef<HTMLDivElement>(null);
  const noSound = useSyncExternalStore(onSoundChange, soundBroken);
  useEffect(() => {
    if (talk) return;
    // Only the youngest students hear the text before they answer. For the others this is reading.
    if (young) void speak(step.part ? step.question : `${step.title}. ${step.text} ${step.question}`);
    // Only when the step opens.
  }, []);
  useEffect(() => {
    // The explanation opens below the choices, which is off the screen on a phone.
    if (solved) why.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [solved]);
  const paragraphs = step.text.split('\n\n');
  return (
    <>
      <div className="stage long-step">
        <Ask
          text={talk ? 'Listen. Then answer.' : young ? 'Listen and read. Then answer.' : 'Read. Then answer.'}
          es={talk ? 'Escucha. Luego responde.' : young ? 'Escucha y lee. Luego responde.' : 'Lee. Luego responde.'}
        />
        <div className={!talk && step.part ? 'long-split again' : 'long-split'}>
          {talk ? (
            <div className="long-text">
              {step.pic && <Picture level={level} pic={step.pic} />}
              <SoundCard lines={paragraphs} hideWords reveal={solved} wait={step.part > 0 && step.text.length > LONG_TALK} />
            </div>
          ) : (
            <article className="long-text">
              {step.pic && <Picture level={level} pic={step.pic} />}
              <div className="row">
                <h2>{step.title}</h2>
                {(young || solved) && <Hear text={`${step.title}. ${step.text}`} label="Hear the text" />}
              </div>
              <Paragraphs text={step.text} />
            </article>
          )}
          <div className="long-answer">
            <div className="row">
              <h2>{step.question}</h2>
              {(talk || young || solved) && <Hear text={step.question} />}
            </div>
            <Options
              options={step.options}
              answer={step.answer}
              check={check}
              hear={young && !noSound}
              long
              onWrong={() => (missed.current = true)}
              onSolved={() => setSolved(true)}
            />
            <div role="status" ref={why}>
              {solved && (
                <div className="pa-feedback is-right row">
                  <p>{step.why}</p>
                  <Hear text={step.why} label="Hear why" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Foot onNext={solved ? () => onDone(!missed.current) : undefined} />
    </>
  );
}

function Options(props: {
  options: string[];
  answer: string;
  check: boolean;
  /** A button beside each choice reads it aloud. */
  hear?: boolean;
  /** Whole sentences, one under the other. */
  long?: boolean;
  onWrong: () => void;
  onSolved: () => void;
}) {
  const { options, answer, check, hear, long } = props;
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const solve = () => {
    setSolved(true);
    props.onSolved();
  };
  const choose = (o: string) => {
    if (solved || wrong.includes(o)) return;
    if (o === answer) return solve();
    setWrong([...wrong, o]);
    props.onWrong();
    if (check) solve();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const o = options[Number(e.key) - 1];
      if (o && !e.ctrlKey && !e.metaKey && !e.altKey) choose(o);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  return (
    <div className={long ? 'choices text long-choices' : 'choices text'}>
      {options.map((o) => {
        const state = solved && o === answer ? 'right' : wrong.includes(o) ? 'wrong' : undefined;
        const button = (
          <button key={o} type="button" className={state} disabled={solved || state === 'wrong'} onClick={() => choose(o)}>
            <span>{o}</span>
            {state && (
              <span className="mark">
                <Icon name={state === 'right' ? 'check' : 'close'} size={20} width={3.5} />
                <span className="unseen-label">{state}</span>
              </span>
            )}
          </button>
        );
        return hear ? (
          <div key={o} className="row">
            {button}
            <Hear text={o} />
          </div>
        ) : (
          button
        );
      })}
    </div>
  );
}

function Tell({ level, step, onDone }: Of<'tell'>) {
  const [said, setSaid] = useState(false);
  useEffect(() => void speak(step.question), []);
  return (
    <>
      <div className="stage long-step">
        <Ask text="Now you talk." es="Ahora habla tú. Di todo lo que puedas." />
        {step.pic && <Picture level={level} pic={step.pic} />}
        <div className="row">
          <h2>{step.question}</h2>
          <Hear text={step.question} />
        </div>
        {step.source && <SourceText {...step.source} />}
        {step.starter && <Starter text={`${step.starter} ...`} />}
        <Words words={step.words} onTap={(w) => void speak(w)} />
        <Speak onDone={() => setSaid(true)} />
        {said && <Example text={step.model} />}
      </div>
      <Foot onNext={said ? () => onDone(true) : undefined} />
    </>
  );
}

/** A text can hold two sources or poems. The first line of each, such as "Source 1: ...", is its heading. */
const Paragraphs = ({ text }: { text: string }) =>
  text.split('\n\n').map((p) => {
    const heading = /^(?:Source|Poem) \d: .*(?=\n)/.exec(p)?.[0];
    return (
      <Fragment key={p}>
        {heading && <h3>{heading}</h3>}
        <p>{heading ? p.slice(heading.length + 1) : p}</p>
      </Fragment>
    );
  });

/** The text the task is about, closed at first so that the question stays in view. */
const SourceText = ({ title, text }: Source) => (
  <details className="long-source">
    <summary>
      Read "{title}" again
      <Help es="Lee el texto otra vez" />
    </summary>
    <Paragraphs text={text} />
  </details>
);

const Starter = ({ text }: { text: string }) => (
  <div className="pa-source">
    <p>
      <span className="pa-label">You can start with</span>
      {text}
    </p>
    <Hear text={text} />
  </div>
);
const Example = ({ text }: { text: string }) => (
  <div className="pa-source">
    <p>
      <span className="pa-label">Here is one way to answer</span>
      {text}
    </p>
    <Hear text={text} label="Hear the example" />
  </div>
);

/** Enough to be a real try, low enough for a student who is unsure. */
const FEWEST_WORDS = 5;

function Compose({ level, step, onDone }: Of<'compose'>) {
  const grade = useProfile()?.grade ?? 0;
  // Grades K to 3 write by hand on the WIDA test, and the youngest cannot type yet.
  const paper = grade <= 3;
  const key = `draft-${step.key}`;
  const [text, setText] = useState(() => loadFor(key, ''));
  const [checking, setChecking] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    if (grade <= 1) void speak(step.prompt);
  }, []);
  useEffect(() => void scrollTo(0, 0), [checking]);
  const count = text.trim().split(/\s+/).filter(Boolean).length;
  if (checking)
    return (
      <>
        <div className="stage long-step">
          <Ask text="Read your writing. What did you do?" es="Lee lo que escribiste. Marca lo que hiciste." />
          {!paper && (
            <div className="pa-source">
              <p>{text}</p>
              <Hear text={text} label="Hear my writing" />
            </div>
          )}
          <div className="pa-options">
            {step.checklist.map((c) => (
              <div key={c} className="pa-choice">
                <label className="pa-option">
                  <input
                    type="checkbox"
                    checked={done.includes(c)}
                    onChange={() => setDone(done.includes(c) ? done.filter((d) => d !== c) : [...done, c])}
                  />
                  <span>{c}</span>
                </label>
                <Hear text={c} />
              </div>
            ))}
          </div>
          <Example text={step.example} />
          <button type="button" className="btn quiet" onClick={() => setChecking(false)}>
            Change my writing
          </button>
        </div>
        <Foot onNext={() => onDone(true)}>I'm done</Foot>
      </>
    );
  return (
    <>
      <div className="stage long-step">
        <Ask text={grade <= 1 ? 'Draw and write.' : 'Now you write.'} es="Escribe en inglés con tus propias palabras." />
        {step.pic && <Picture level={level} pic={step.pic} />}
        <div className="row">
          <h2 id={step.key}>{step.prompt}</h2>
          <Hear text={step.prompt} />
        </div>
        {step.source && <SourceText {...step.source} />}
        {step.starter && <Starter text={step.starter} />}
        <Words words={step.words} onTap={(w) => void speak(w)} />
        {paper ? (
          <div className="row pa-get-paper">
            <Icon name="write" size={34} />
            <div>
              <strong>Get paper and a pencil.</strong>
              <Help es="Busca papel y un lápiz." />
            </div>
            <Hear text="Get paper and a pencil." />
          </div>
        ) : (
          <div>
            <textarea
              className="pa-paper"
              aria-labelledby={step.key}
              rows={7}
              value={text}
              spellCheck={false}
              onChange={(e) => {
                setText(e.target.value);
                saveFor(key, e.target.value);
              }}
            />
            <p className="note">
              {count} {count === 1 ? 'word' : 'words'}
            </p>
          </div>
        )}
      </div>
      <Foot onNext={paper || count >= FEWEST_WORDS ? () => setChecking(true) : undefined}>
        {paper ? 'I wrote it' : 'Check my writing'}
      </Foot>
    </>
  );
}
