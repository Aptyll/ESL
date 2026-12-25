import { Fragment, type ReactNode, useState } from 'react';
import { speak, stopSpeaking } from '../lib/speech';
import { useRecorder } from '../lib/useRecorder';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { Finished, PracticeFrame } from './PracticeFrame';
import { saveResult } from './progress';
import { useGoals } from './useGoals';
import type { PracticeSet, SetWith, SpeakingTask } from './types';
import { Scene } from './Scene';
import { SoundCard } from '../sound/SoundCard';
import { VoiceWave } from '../sound/Wave';
import { Words } from './Words';

export function SpeakingPractice({ set }: { set: SetWith<'speaking'> }) {
  const tasks = set.speaking;
  const goals = useGoals('speaking');
  const [step, setStep] = useState(0);
  const steps = tasks.length * 2;
  const task = tasks[Math.floor(step / 2)];
  function next() {
    if (step % 2 === 1) goals.record(1);
    if (step + 1 === steps) saveResult('speaking', set);
    setStep(step + 1);
  }
  return (
    <PracticeFrame skill="speaking" set={set} step={step} steps={steps} plain={task !== undefined}>
      {!task && <Finished skill="speaking" goalsMet={goals.met} title="Great speaking!" onAgain={() => setStep(0)} />}
      {task && step % 2 === 0 && <Model key={task.id} set={set} task={task} onNext={next} />}
      {task && step % 2 === 1 && <YourTurn key={task.id} set={set} task={task} onNext={next} />}
    </PracticeFrame>
  );
}

interface PartProps {
  set: PracticeSet;
  task: SpeakingTask;
  onNext: () => void;
}

/** The picture with the work beside it, or below it on a phone. */
function Talk({
  set,
  foot,
  words,
  children,
}: {
  set: PracticeSet;
  foot: ReactNode;
  words?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="pa-talk">
      {set.scene && <Scene id={set.scene} alt={set.sceneAlt ?? ''} />}
      <div className="pa-talk-work">{children}</div>
      {words}
      <div className="pa-foot pa-actions">{foot}</div>
    </div>
  );
}

/** Another student answers a question like it first, as on the real test. */
function Model({ set, task, onNext }: PartProps) {
  const { question, answer } = task.model;
  return (
    <Talk
      set={set}
      foot={
        <button type="button" className="btn" onClick={onNext}>
          My turn
          <Icon name="next" />
        </button>
      }
    >
      <div>
        <div className="row">
          <h1>First, listen.</h1>
          <Hear text="First, listen to another student." label="Hear what to do" />
        </div>
        <Help es="Primero, escucha cómo responde otro estudiante." />
      </div>
      <SoundCard lines={[question, answer]} reveal />
    </Talk>
  );
}

function YourTurn({ set, task, onNext }: PartProps) {
  const { state, live, start, stop, play } = useRecorder(60_000);
  const recording = state === 'recording';
  const recorded = state === 'recorded';
  function record() {
    stopSpeaking();
    void start();
  }
  return (
    <Talk
      set={set}
      // The words are not read aloud while recording, or the microphone would hear them.
      words={<Words words={task.words} onTap={(word) => recording || state === 'asking' || void speak(word)} />}
      foot={
        <>
          {(recording || recorded) && (
            <button type="button" className="btn quiet" onClick={record}>
              Try again
              <Icon name="again" width={2.8} />
            </button>
          )}
          <button
            type="button"
            className="btn"
            disabled={state === 'idle' || state === 'asking'}
            onClick={recording ? stop : onNext}
          >
            {recorded ? 'Next' : "I'm done"}
            <Icon name="next" width={2.8} />
          </button>
        </>
      }
    >
      <div>
        <h1>{task.question}</h1>
        <div className="row pa-talk-help">
          <Help es={task.es ?? 'Ahora te toca a ti. Di todo lo que puedas.'} />
          <Hear text={task.question} />
        </div>
      </div>
      <div className="pa-source">
        <p>
          <span className="pa-label">You can start with</span>
          <Starter text={task.starter} />
        </p>
        <Hear text={task.starter.replace(/ ?_{2,}/g, ', blank,')} label="Hear how to start" />
      </div>
      {state === 'unavailable' ? (
        <div className="pa-feedback">
          <strong role="status">The microphone is off.</strong>
          <div className="row">
            <p>Say your answer out loud. Then tap "I'm done".</p>
            <Hear text="Say your answer out loud. Then tap, I'm done." />
          </div>
          <Help es="El micrófono está apagado. Di tu respuesta en voz alta." />
        </div>
      ) : (
        <div className="pa-record">
          <button
            type="button"
            className={`pa-mic ${recording ? 'is-on' : ''}`}
            aria-label={recording ? 'Stop' : recorded ? 'Hear myself' : 'Record'}
            disabled={state === 'asking'}
            onClick={recording ? stop : recorded ? play : record}
          >
            <Icon name={recorded ? 'play' : 'speak'} size={62} />
          </button>
          {recording && <VoiceWave stream={live} />}
          <div role="status">
            <strong>
              {recording
                ? 'Listening to you...'
                : recorded
                  ? 'Hear yourself'
                  : state === 'asking'
                    ? 'Tap Allow to use the microphone'
                    : 'Tap and speak'}
            </strong>
            <Help
              es={
                recording
                  ? 'Te escucho...'
                  : recorded
                    ? 'Escúchate'
                    : state === 'asking'
                      ? 'Toca Permitir para usar el micrófono'
                      : 'Toca y habla'
              }
            />
          </div>
        </div>
      )}
    </Talk>
  );
}

/** Shows each ____ as a gap to fill in by speaking. */
function Starter({ text }: { text: string }) {
  const [first, ...rest] = (/_{2,}/.test(text) ? text : `${text} ____`).split(/_{2,}/);
  return (
    <span className="pa-starter">
      {first}
      {rest.map((part, i) => {
        // A period stays on the same line as the gap before it.
        const end = /^\S*/.exec(part)![0];
        return (
          <Fragment key={i}>
            <span className="pa-gap-end">
              <span className="pa-gap" />
              {end}
            </span>
            {part.slice(end.length)}
          </Fragment>
        );
      })}
    </span>
  );
}
