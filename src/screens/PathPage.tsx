import { GoalsSummary } from '../goals';
import { useLevel } from '../lesson/content';
import { useCurrentLevel } from '../lesson/levels';
import { useProgress } from '../lesson/useProgress';
import { useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { Hear } from '../shell/ui';
import { PathMap, placeOf } from './PathMap';

export function PathPage() {
  const profile = useProfile();
  const [current] = useCurrentLevel();
  const { level } = useLevel(current);
  const [progress] = useProgress(current);
  const done = level?.lessons.filter((l) => l.id in progress.done).length ?? 0;
  const line = current === 6 ? 'You are in Space!' : `You are ${current === 1 ? 'at' : 'in'} the ${placeOf(current)}.`;
  return (
    <div className="path-page">
      <PathMap
        current={current}
        note={level ? `${done} of ${level.lessons.length} lessons` : undefined}
        onPick={(n) => go(`level-${n}`)}
      >
        <h1>Hi, {profile?.name}!</h1>
        <div className="row">
          <p>{line}</p>
          <Hear text={`Hi, ${profile?.name}! ${line} Tap number ${current}.`} label="Hear this" />
        </div>
      </PathMap>
      <aside>
        <GoalsSummary onStart={(skill) => go(`skill-${skill}`)} />
      </aside>
    </div>
  );
}
