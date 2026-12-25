import { useEffect, useRef } from 'react';
import tall from '../assets/scenes/path-tall.svg';
import wide from '../assets/scenes/path-wide.svg';
import { GoalsSummary } from '../goals';
import { useLevel } from '../lesson/content';
import { useProgress } from '../lesson/useProgress';
import { useProfile } from '../lib/profiles';
import { go } from '../lib/router';
import { Hear } from '../shell/ui';
import './path.css';

/** Places on the two map pictures, in percent: [wide x, wide y, tall x, tall y]. */
const stops = [
  { n: 1, name: 'Entering', place: 'Gulf Shore', at: [9, 83.7, 21.8, 87.2] },
  { n: 2, name: 'Emerging', place: 'River Delta', at: [25.6, 77.7, 73, 78.5] },
  { n: 3, name: 'Developing', place: 'Pine Woods', at: [44.8, 83.7, 27, 68] },
  { n: 4, name: 'Expanding', place: 'Caverns', at: [58.2, 65.5, 73, 54.5] },
  { n: 5, name: 'Bridging', place: 'Mountains', at: [76.3, 53.4, 36, 39] },
  { n: 6, name: 'Reaching', place: 'Space', at: [88.3, 20.6, 67.2, 16] },
];
/** Only Level 1 has lessons so far, so every student starts there. */
export const CURRENT = 1;
export const currentStop = stops[CURRENT - 1];

export function PathPage() {
  const profile = useProfile();
  const { level } = useLevel(CURRENT);
  const [progress] = useProgress(CURRENT);
  // On short screens the map is taller than the window. Open it where the student is.
  const here = useRef<HTMLLIElement>(null);
  useEffect(() => {
    here.current?.scrollIntoView({ block: 'nearest' });
  }, []);
  const total = level?.lessons.length ?? 0;
  const done = level?.lessons.filter((l) => l.id in progress.done).length ?? 0;
  return (
    <div className="path-page">
      <section className="map" aria-label="Your path">
        <picture>
          <source media="(max-width: 640px)" srcSet={tall} />
          <img src={wide} alt="" />
        </picture>
        <div className="hello">
          <h1>Hi, {profile?.name}!</h1>
          <div className="row">
            <p>You are at the Gulf Shore.</p>
            <Hear text={`Hi, ${profile?.name}! You are at the Gulf Shore. Tap number 1.`} label="Hear this" />
          </div>
        </div>
        <ol>
          {stops.map((s) => {
            const [x, y, tx, ty] = s.at;
            const style = { '--x': `${x}%`, '--y': `${y}%`, '--tx': `${tx}%`, '--ty': `${ty}%` } as React.CSSProperties;
            const current = s.n === CURRENT;
            return (
              <li key={s.n} ref={current ? here : undefined} style={style} className={current ? 'stop current' : 'stop'}>
                <button
                  type="button"
                  onClick={() => go(`level-${s.n}`)}
                  aria-label={`Level ${s.n}, ${s.name}, ${s.place}${current ? ', you are here' : ', not ready yet'}`}
                >
                  <span className="dot">{s.n}</span>
                  <span className="sign">
                    <strong>{s.name}</strong>
                    {current && total ? `${done} of ${total} lessons` : s.place}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>
      <aside>
        <GoalsSummary onStart={(skill) => go(`skill-${skill}`)} />
      </aside>
    </div>
  );
}
