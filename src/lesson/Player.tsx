import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { onSoundChange, SLOW, soundBroken, speak, stopSpeaking } from '../lib/speech';
import { useRecorder } from '../lib/useRecorder';
import { Icon } from '../shell/Icon';
import { useProfile } from '../lib/profiles';
import { SoundCard } from '../sound/SoundCard';
import { VoiceWave } from '../sound/Wave';
import { Hear, Help } from '../shell/ui';
import { type Item, type Level, type Skill, type Step, idsOf, pictureUrl, skillOf } from './content';
import { type ChoiceStep, type Run, type TileStep, advance, answerOf, finished, shuffle, startRun, targetOf } from './logic';
import { Level2Step, opening } from './steps/level2';
import { LongStepView, isLong } from './steps/level3';
import './lesson.css';

interface Props {
  level: Level;
  steps: Step[];
  check?: boolean;
  /** Called as each item of a skill is finished, with the time it took. */
  onItem: (skill: Skill, seconds: number) => void;
  /** Where to go on from, when the student stopped partway. */
  from?: Run | null;
  /** Called after each step, so that the place can be saved. */
  onStep?: (run: Run) => void;
  onFinish: (run: Run) => void;
  onQuit: () => void;
}

const asks: Record<Step['type'], [string, string]> = {
  learn: ['New word', 'Palabra nueva'],
  listen: ['Listen. Tap the picture.', 'Escucha. Toca el dibujo.'],
  read: ['Read. Tap the picture.', 'Lee. Toca el dibujo.'],
  label: ['Tap the word.', 'Toca la palabra.'],
  sight: ['Listen. Tap the word.', 'Escucha. Toca la palabra.'],
  cloze: ['Tap the missing word.', 'Toca la palabra que falta.'],
  spell: ['Build the word.', 'Forma la palabra.'],
  order: ['Build the sentence.', 'Forma la oración.'],
  say: ['Listen. Then you say it.', 'Escucha. Luego dilo tú.'],
  match: ['Match. Tap a picture, then its word.', 'Une cada dibujo con su palabra.'],
  do: ['Listen. Do it!', 'Escucha. ¡Hazlo!'],
  story: ['Read and listen.', 'Lee y escucha.'],
  question: ['Tap the answer.', 'Toca la respuesta.'],
  sequence: ['Tap the pictures in order.', 'Toca los dibujos en orden.'],
  // These have screens of their own, in steps/level3.tsx.
  ...{ meaning: ['', ''], passage: ['', ''], talk: ['', ''], tell: ['', ''], compose: ['', ''] },
};
/** In these the words are what the student must work out, so nothing is read aloud first. */
const silent: Step['type'][] = ['read', 'label', 'cloze', 'match', 'story', 'question', 'sequence'];
const itemOf = (level: Level, s: Step): Item =>
  s.type === 'sight' ? { text: s.text, pic: '', kind: 'word' } : level.items[idsOf(s)[0]];
const hear = (i: Item, rate?: number) => void speak(i.say ?? i.text, rate);
/** A new word is followed by its meaning and its sentence. */
const spoken = (i: Item) => [i.say ?? i.text, i.mean, i.use].filter(Boolean).join('. ');

export function Player({ level, steps, check = false, onItem, from, onStep, onFinish, onQuit }: Props) {
  const [run, setRun] = useState(() => from ?? startRun(steps));
  const step = steps[run.queue[Math.min(run.at, run.queue.length - 1)]];
  const before = run.at ? steps[run.queue[run.at - 1]].type : null;
  const opened = useRef(Date.now());
  const next = (clean: boolean) => {
    const skill = skillOf(step);
    // A step left open while the student is away counts for one minute at most.
    if (skill) onItem(skill, Math.min(60, Math.round((Date.now() - opened.current) / 1000)));
    opened.current = Date.now();
    const r = advance(run, clean, check);
    if (finished(r)) {
      stopSpeaking();
      onFinish(r);
    } else {
      setRun(r);
      onStep?.(r);
      scrollTo(0, 0);
    }
  };
  useEffect(() => {
    const quit = (e: KeyboardEvent) => e.key === 'Escape' && onQuit();
    addEventListener('keydown', quit);
    return () => removeEventListener('keydown', quit);
  }, [onQuit]);
  useEffect(() => stopSpeaking, []);
  return (
    <div className="player">
      <div className="player-bar">
        <button type="button" className="hear" aria-label="Close lesson" onClick={onQuit}>
          <Icon name="close" width={2.6} />
        </button>
        <div
          className="track"
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={run.queue.length}
          aria-valuenow={run.at}
        >
          <i style={{ width: `${(run.at / run.queue.length) * 100}%` }} />
        </div>
      </div>
      {isLong(step) ? (
        <LongStepView key={run.at} level={level} step={step} check={check} onDone={next} />
      ) : (
        <StepView key={run.at} level={level} step={step} check={check} newKind={before !== step.type} onDone={next} />
      )}
    </div>
  );
}

interface StepProps {
  level: Level;
  step: Step;
  check: boolean;
  /** The first step of its type in a row. */
  newKind: boolean;
  onDone: (clean: boolean) => void;
}

function StepView({ level, step, check, newKind, onDone }: StepProps) {
  // The youngest students cannot read the instructions yet, so they hear them.
  const readAsk = (useProfile()?.grade ?? 0) <= 1 && newKind;
  const item = itemOf(level, step);
  const [ask, es] = item.kind === 'phrase' && step.type === 'learn' ? ['New sentence', 'Oración nueva'] : asks[step.type];
  const [ready, setReady] = useState(step.type === 'learn');
  const [missed, setMissed] = useState(false);
  const [shown, setShown] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  // The sound card reads the instructions and the words by itself.
  const card = step.type === 'listen' || step.type === 'sight';
  const broken = useSyncExternalStore(onSoundChange, soundBroken);

  useEffect(() => {
    if (card) return;
    let live = true;
    void (async () => {
      if (readAsk) await speak(ask);
      if (live && !silent.includes(step.type)) step.type === 'learn' ? void speak(spoken(item)) : hear(item);
      const first = opening(level, step);
      if (live && first) void speak(first);
    })();
    return () => {
      live = false;
    };
    // Only when the step opens.
  }, []);
  useEffect(() => {
    if (ready && step.type !== 'learn') nextButton.current?.focus({ preventScroll: true });
  }, [ready, step.type]);

  const solve = () => {
    setReady(true);
    if (step.type !== 'match') hear(item);
  };
  const picture = item.pic && <Picture level={level} pic={item.pic} />;
  const word = <p className={item.text.length > 12 ? 'word long' : 'word'}>{item.text}</p>;
  const sound = (
    <div className="sound">
      <button type="button" className="play" aria-label="Listen" onClick={() => hear(item)}>
        <Icon name="sound" size={36} />
      </button>
      <button type="button" className="btn quiet small" onClick={() => hear(item, SLOW)}>
        Slow
      </button>
    </div>
  );

  return (
    <>
      <div className={`stage stage-${step.type}`}>
        <div className="ask">
          <div className="row">
            <h1>{ask}</h1>
            <Hear text={ask} label="Hear what to do" />
          </div>
          <Help es={es} />
        </div>
        {broken && !card && <p className="note">Sound is not working on this device. Ask your teacher for help.</p>}
        {step.type === 'learn' && (
          <>
            {picture}
            <div>
              {word}
              <Help es={item.es} />
              {item.mean && <p className="learn-mean">{item.mean}</p>}
              {item.use && <p className="learn-use">{item.use}</p>}
            </div>
            {sound}
          </>
        )}
        {step.type === 'say' && (
          <>
            {picture}
            {word}
            {sound}
            <Speak onDone={() => setReady(true)} />
          </>
        )}
        {step.type === 'do' && (
          <>
            {sound}
            {shown ? (
              <>
                {picture}
                {word}
              </>
            ) : (
              <button
                type="button"
                className="btn quiet show"
                onClick={() => {
                  setShown(true);
                  solve();
                }}
              >
                Show me
                <Help es="Muéstrame" />
              </button>
            )}
          </>
        )}
        <Level2Step level={level} step={step} check={check} onWrong={() => setMissed(true)} onDone={() => setReady(true)} />
        {step.type === 'match' && <Match level={level} ids={step.ids} onWrong={() => setMissed(true)} onDone={solve} />}
        {'choices' in step && (
          <>
            {card && (
              <SoundCard
                lines={[item.text]}
                say={item.say}
                intro={readAsk ? ask : undefined}
                hideWords={check || step.type === 'sight'}
                reveal={ready}
              />
            )}
            {step.type === 'read' && word}
            {(step.type === 'label' || step.type === 'cloze') && picture}
            {step.type === 'cloze' && <Gap text={item.text} blank={step.blank} filled={ready} />}
            <Choices
              level={level}
              step={step}
              check={check}
              solved={ready}
              onWrong={() => {
                setMissed(true);
                if (check) solve();
                else if (card) hear(item);
              }}
              onRight={solve}
            />
          </>
        )}
        {'tiles' in step && (
          <>
            {picture}
            {step.type === 'spell' && step.copy ? word : sound}
            <Tiles step={step} target={targetOf(step, item)} onWrong={() => setMissed(true)} onDone={solve} />
          </>
        )}
      </div>
      <div className="player-foot" aria-live="polite">
        {ready && (
          <button ref={nextButton} type="button" className="btn" onClick={() => onDone(!missed)}>
            {step.type === 'do' ? 'I did it' : 'Next'}
            <Icon name="next" size={26} width={2.8} />
          </button>
        )}
      </div>
    </>
  );
}

export function Picture({ level, pic, alt = '' }: { level: Level; pic: string; alt?: string }) {
  return <img className="picture" src={pictureUrl(level.level, pic)} alt={alt} draggable={false} />;
}

function Gap({ text, blank, filled }: { text: string; blank: string; filled: boolean }) {
  const at = text.indexOf(blank);
  return (
    <p className="word long">
      {text.slice(0, at)}
      <span className="gap">{filled ? blank : <span className="unseen">blank</span>}</span>
      {text.slice(at + blank.length)}
    </p>
  );
}

function Choices({
  level,
  step,
  check,
  solved,
  onWrong,
  onRight,
}: {
  level: Level;
  step: ChoiceStep;
  check: boolean;
  solved: boolean;
  onWrong: () => void;
  onRight: () => void;
}) {
  const [wrong, setWrong] = useState<string[]>([]);
  const answer = answerOf(step);
  const pictures = step.type === 'listen' || step.type === 'read';
  const choose = (c: string) => {
    if (solved || wrong.includes(c)) return;
    if (c === answer) return onRight();
    setWrong([...wrong, c]);
    onWrong();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const c = step.choices[Number(e.key) - 1];
      if (c && !e.ctrlKey && !e.metaKey && !e.altKey) choose(c);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  return (
    <div className={pictures ? 'choices' : 'choices text'} data-check={check || undefined}>
      {step.choices.map((c, i) => {
        const state = solved && c === answer ? 'right' : wrong.includes(c) ? 'wrong' : undefined;
        return (
          <button
            key={c}
            type="button"
            className={state}
            disabled={solved || state === 'wrong'}
            aria-label={pictures ? `Picture ${i + 1}${state ? `, ${state}` : ''}` : undefined}
            onClick={() => choose(c)}
          >
            {pictures ? (
              <Picture level={level} pic={level.items[c].pic} />
            ) : step.type === 'label' ? (
              level.items[c].text
            ) : (
              c
            )}
            {state && (
              <span className="mark">
                <Icon name={state === 'right' ? 'check' : 'close'} size={20} width={3.5} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Pictures on one side, words on the other. A pair locks when it is right. */
function Match({ level, ids, onWrong, onDone }: { level: Level; ids: string[]; onWrong: () => void; onDone: () => void }) {
  const [pictures] = useState(() => shuffle(ids));
  const [words] = useState(() => shuffle(ids));
  const [picked, setPicked] = useState<{ side: 'picture' | 'word'; id: string } | null>(null);
  const [paired, setPaired] = useState<string[]>([]);
  const [shake, setShake] = useState<string | null>(null);
  const pick = (side: 'picture' | 'word', id: string) => {
    if (side === 'word') hear(level.items[id]);
    // Either side can go first, and a second tap on the same side changes the choice.
    if (!picked || picked.side === side) return setPicked({ side, id });
    setPicked(null);
    if (picked.id !== id) {
      setShake(`${side} ${id}`);
      return onWrong();
    }
    const now = [...paired, id];
    setPaired(now);
    if (now.length === ids.length) onDone();
  };
  const button = (side: 'picture' | 'word', id: string, i: number) => {
    const done = paired.includes(id);
    const on = picked?.side === side && picked.id === id;
    const { text, pic } = level.items[id];
    return (
      <button
        key={id}
        type="button"
        className={[side, done && 'done', shake === `${side} ${id}` && 'shake'].filter(Boolean).join(' ')}
        disabled={done}
        aria-pressed={on}
        aria-label={side === 'picture' ? `Picture ${i + 1}${done ? `, ${text}` : ''}` : text}
        onAnimationEnd={() => setShake(null)}
        onClick={() => pick(side, id)}
      >
        {side === 'picture' ? <Picture level={level} pic={pic} /> : text}
        {done && (
          <span className="pair">
            {paired.indexOf(id) + 1}
          </span>
        )}
      </button>
    );
  };
  return (
    <div className="match">
      <div>{pictures.map((id, i) => button('picture', id, i))}</div>
      <div>{words.map((id, i) => button('word', id, i))}</div>
    </div>
  );
}

function Tiles({
  step,
  target,
  onWrong,
  onDone,
}: {
  step: TileStep;
  target: string[];
  onWrong: () => void;
  onDone: () => void;
}) {
  const [used, setUsed] = useState<number[]>([]);
  const [shake, setShake] = useState<number | null>(null);
  const place = (i: number) => {
    if (used.length === target.length || used.includes(i)) return;
    if (step.tiles[i] !== target[used.length]) {
      setShake(i);
      onWrong();
      return;
    }
    const now = [...used, i];
    setUsed(now);
    if (now.length === target.length) onDone();
  };
  useEffect(() => {
    if (step.type !== 'spell') return;
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key)) return;
      const same = step.tiles.flatMap((t, i) => (t.toLowerCase() === e.key.toLowerCase() && !used.includes(i) ? [i] : []));
      if (same.length) place(same[0]);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });
  return (
    <>
      <div className="slots" role="img" aria-label={`You built: ${used.map((i) => step.tiles[i]).join(step.type === 'order' ? ' ' : '') || 'nothing yet'}`}>
        {target.map((t, i) => (
          <span key={i} style={{ minWidth: step.type === 'order' ? `${t.length * 0.62 + 0.4}em` : undefined }}>
            {i < used.length ? t : ''}
          </span>
        ))}
      </div>
      <div className="tiles">
        {step.tiles.map((t, i) => (
          <button
            key={i}
            type="button"
            className={shake === i ? 'shake' : undefined}
            disabled={used.includes(i)}
            onAnimationEnd={() => setShake(null)}
            onClick={() => place(i)}
          >
            {t}
          </button>
        ))}
      </div>
    </>
  );
}

export function Speak({ onDone }: { onDone: () => void }) {
  const { state, live: stream, start, stop, play } = useRecorder();
  useEffect(() => {
    if (state === 'recorded') onDone();
    // Only when the recording ends.
  }, [state]);
  const live = state === 'recording';
  return (
    <div className="speak">
      {state !== 'unavailable' && (
        <button
          type="button"
          className={live ? 'mic live' : 'mic'}
          aria-label={live ? 'Stop recording' : 'Record your voice'}
          disabled={state === 'asking'}
          onClick={() => {
            stopSpeaking();
            if (live) stop();
            else void start();
          }}
        >
          <Icon name="speak" size={52} />
        </button>
      )}
      {live && <VoiceWave stream={stream} />}
      <div aria-live="polite">
        {state === 'idle' && (
          <>
            <strong>Tap and speak</strong>
            <Help es="Toca y habla" />
          </>
        )}
        {state === 'asking' && <strong>Tap Allow to use the microphone</strong>}
        {live && (
          <>
            <strong>Listening to you...</strong>
            <Help es="Te escucho. Toca para terminar." />
          </>
        )}
        {state === 'unavailable' && (
          <>
            <strong>No microphone. Say it out loud!</strong>
            <Help es="No hay micrófono. ¡Dilo en voz alta!" />
          </>
        )}
      </div>
      {state === 'recorded' && (
        <button type="button" className="btn quiet small" onClick={play}>
          <Icon name="play" size={20} /> Hear me
        </button>
      )}
      {(state === 'idle' || state === 'unavailable') && (
        <button type="button" className="btn quiet small" onClick={onDone}>
          I said it
        </button>
      )}
    </div>
  );
}
