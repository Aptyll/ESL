import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';
import tall from '../assets/scenes/path-tall.svg';
import wide from '../assets/scenes/path-wide.svg';
import wider from '../assets/scenes/path-wider.svg';
import { Icon } from '../shell/Icon';
import './path.css';

/** Where each level stands on the three drawings, in percent: wide, wider (short laptop windows), tall (phones). */
export const stops = [
  { n: 1, name: 'Entering', place: 'Gulf Shore', wide: [9, 83.7], wider: [7.9, 83.7], tall: [21.8, 87.2] },
  { n: 2, name: 'Emerging', place: 'River Delta', wide: [25.6, 77.7], wider: [22.9, 77.7], tall: [73, 78.5] },
  { n: 3, name: 'Developing', place: 'Pine Woods', wide: [44.8, 83.7], wider: [41.8, 83.7], tall: [27, 68] },
  { n: 4, name: 'Expanding', place: 'Caverns', wide: [58.2, 65.5], wider: [57.1, 65.5], tall: [73, 54.5] },
  { n: 5, name: 'Bridging', place: 'Mountains', wide: [76.3, 53.4], wider: [75.7, 53.4], tall: [36, 39] },
  { n: 6, name: 'Reaching', place: 'Space', wide: [88.3, 20.6], wider: [90, 20.6], tall: [67.2, 16] },
];
export const placeOf = (n: number) => stops[n - 1].place;

interface Props {
  /** The words in the top corner. */
  children: ReactNode;
  current: number;
  /** Shown under the current level instead of its place. */
  note?: string;
  onPick: (level: number) => void;
}

export function PathMap({ children, current, note, onPick }: Props) {
  // On short phones the map is taller than the window. Open it where the student is.
  const here = useRef<HTMLLIElement>(null);
  useEffect(() => {
    here.current?.scrollIntoView({ block: 'nearest' });
  }, []);
  return (
    <section className="map" aria-label="The path of six levels">
      <picture>
        <source media="(max-width: 640px)" srcSet={tall} />
        <source media="(min-width: 1101px) and (min-aspect-ratio: 185/100)" srcSet={wider} />
        <img src={wide} alt="" />
      </picture>
      <div className="hello">{children}</div>
      <ol>
        {stops.map((s) => {
          const style = {
            '--wide-x': `${s.wide[0]}%`,
            '--wide-y': `${s.wide[1]}%`,
            '--wider-x': `${s.wider[0]}%`,
            '--wider-y': `${s.wider[1]}%`,
            '--tall-x': `${s.tall[0]}%`,
            '--tall-y': `${s.tall[1]}%`,
          } as CSSProperties;
          const on = s.n === current;
          return (
            <li key={s.n} ref={on ? here : undefined} style={style} className={on ? 'stop current' : s.n < current ? 'stop passed' : 'stop'}>
              <button
                type="button"
                onClick={() => onPick(s.n)}
                aria-label={`Level ${s.n}, ${s.name}, ${s.place}${on ? ', you are here' : ''}`}
              >
                <span className="dot">{s.n < current ? <Icon name="check" size={28} width={3.2} /> : s.n}</span>
                <span className="sign">
                  <strong>{s.name}</strong>
                  {(on && note) || s.place}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
