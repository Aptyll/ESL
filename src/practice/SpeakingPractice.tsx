import { useState } from 'react';
import { speak, stopSpeaking } from '../lib/speech';
import { useRecorder } from '../lib/useRecorder';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { Finished, PracticeFrame } from './PracticeFrame';
import { saveResult } from './progress';
import { useGoals } from './useGoals';
import type { PracticeSet, SpeakingTask } from './types';
import { Words } from './Words';

export function SpeakingPractice({ set }: { set: PracticeSet }) {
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
    <PracticeFrame skill="speaking" set={set} step={step} steps={steps}>
      {!task && <Finished skill="speaking" goalsMet={goals.met} title="Great speaking!" onAgain={() => setStep(0)} />}
      {task && step % 2 === 0 && <Model key={task.id} task={task} onNext={next} />}
      {task && step % 2 === 1 && <YourTurn key={task.id} task={task} onNext={next} />}
    </PracticeFrame>
  );
}

function Model({ task, onNext }: { task: SpeakingTask; onNext: () => void }) {
  const { question, answer } = task.model;
  return (
    <>
      <div>
        <h1>Example</h1>
        <Help es="Escucha cómo responde otro estudiante." />
      </div>
      <button type="button" className="btn pa-play" onClick={() => void speak(`${question} ${answer}`)}>
        <Icon name="sound" size={30} />
        Listen
      </button>
      <div className="pa-source">
        <p>
          <strong>{question}</strong>
          <br />
          {answer}
        </p>
      </div>
      <div className="pa-actions">
        <button type="button" className="btn" onClick={onNext}>
          My turn
          <Icon name="next" />
        </button>
      </div>
    </>
  );
}

function YourTurn({ task, onNext }: { task: SpeakingTask; onNext: () => void }) {
  const { state, start, stop, play } = useRecorder(60_000);
  const recording = state === 'recording';
  function press() {
    stopSpeaking();
    if (recording) stop();
    else void start();
  }
  return (
    <>
      <div>
        <div className="row">
          <h2>{task.question}</h2>
          <Hear text={task.question} />
        </div>
        <Help es="Ahora te toca a ti. Di todo lo que puedas." />
      </div>
      <div className="pa-source">
        <p>
          <span className="pa-label">You can start with</span>
          {task.starter} ...
        </p>
        <Hear text={task.starter} />
      </div>
      <Words words={task.words} />
      {state === 'unavailable' ? (
        <div className="pa-feedback" role="status">
          <strong>The microphone is off.</strong>
          <p>Say your answer out loud, or tell a friend. Then tap "I'm done".</p>
          <Help es="El micrófono está apagado. Di tu respuesta en voz alta." />
        </div>
      ) : (
        <div className="pa-record">
          <button
            type="button"
            className={`pa-mic ${recording ? 'is-on' : ''}`}
            aria-label={recording ? 'Stop' : 'Record'}
            disabled={state === 'asking'}
            onClick={press}
          >
            <Icon name={recording ? 'stop' : 'speak'} size={46} />
          </button>
          <p role="status">
            {recording
              ? 'Listening to you. Tap to stop.'
              : state === 'recorded'
                ? 'Tap to record again.'
                : 'Tap to talk.'}
          </p>
          {state === 'recorded' && (
            <button type="button" className="btn quiet small" onClick={play}>
              <Icon name="play" size={20} />
              Hear myself
            </button>
          )}
        </div>
      )}
      <div className="pa-actions">
        <button
          type="button"
          className="btn"
          disabled={state !== 'recorded' && state !== 'unavailable'}
          onClick={onNext}
        >
          I'm done
          <Icon name="next" />
        </button>
      </div>
    </>
  );
}
