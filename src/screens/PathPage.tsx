import { GoalsSummary } from '../goals';
import { useLevel } from '../lesson/content';
import { useProgress } from '../lesson/useProgress';
import { useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { Hear } from '../shell/ui';
import { PathMap, placeOf, stops } from './PathMap';

/** Only Level 1 has lessons so far, so every student starts there. */
export const CURRENT = 1;
export const currentStop = stops[CURRENT - 1];

export function PathPage() {
  const profile = useProfile();
  const { level } = useLevel(CURRENT);
  const [progress] = useProgress(CURRENT);
  const done = level?.lessons.filter((l) => l.id in progress.done).length ?? 0;
  const line = `You are at the ${placeOf(CURRENT)}.`;
  return (
    <div className="path-page">
      <PathMap
        current={CURRENT}
        note={level ? `${done} of ${level.lessons.length} lessons` : undefined}
        onPick={(n) => go(`level-${n}`)}
      >
        <h1>Hi, {profile?.name}!</h1>
        <div className="row">
          <p>{line}</p>
          <Hear text={`Hi, ${profile?.name}! ${line} Tap number ${CURRENT}.`} label="Hear this" />
        </div>
      </PathMap>
      <aside>
        <GoalsSummary onStart={(skill) => go(`skill-${skill}`)} />
      </aside>
    </div>
  );
}
