import { useEffect, type ReactNode } from 'react';
import { go } from '../lib/router';
import { stopSpeaking } from '../lib/speech';
import { Icon } from '../shell/Icon';
import { Hear, Help } from '../shell/ui';
import { practiceRoute } from './routes';
import { Scene } from './Scene';
import type { PracticeSet, Skill } from './types';

/** The layout every practice screen shares: close button, progress, picture, and the work beside it. */
export function PracticeFrame(props: {
  skill: Skill;
  set: PracticeSet;
  step: number;
  steps: number;
  children: ReactNode;
}) {
  const { skill, set, step, steps, children } = props;
  useEffect(() => {
    scrollTo(0, 0);
    return stopSpeaking;
  }, [step]);
  return (
    <div className="page pa-player">
      <div className="pa-top">
        <button type="button" className="hear" aria-label="Close" onClick={() => go(practiceRoute(skill))}>
          <Icon name="close" />
        </button>
        <div
          className="pa-bar"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={steps}
          aria-valuenow={step}
        >
          <span style={{ width: `${(100 * step) / steps}%` }} />
        </div>
      </div>
      <div className="pa-split">
        <Scene id={set.scene} alt={set.sceneAlt} />
        <div className="pa-work">{children}</div>
      </div>
    </div>
  );
}

export function Finished(props: {
  skill: Skill;
  title: string;
  goalsMet: boolean;
  onAgain: () => void;
  children?: ReactNode;
}) {
  const { skill, title, goalsMet, onAgain, children } = props;
  // The day's goals were just finished, so the reward comes before anything else.
  const next = goalsMet ? 'goals-done' : practiceRoute(skill);
  return (
    <>
      <div role="status">
        <h1 className="row">
          {title}
          <Hear text={title} />
        </h1>
        <Help es="¡Terminaste!" />
      </div>
      {children}
      <div className="pa-actions">
        {!goalsMet && (
          <button type="button" className="btn quiet" onClick={onAgain}>
            Try again
          </button>
        )}
        <button type="button" className="btn" onClick={() => go(next)}>
          {goalsMet ? 'Next' : 'More practice'}
          <Icon name="next" />
        </button>
      </div>
    </>
  );
}
