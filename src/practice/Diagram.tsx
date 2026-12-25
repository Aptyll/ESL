import type { ReactNode } from 'react';
import { pictureUrl } from '../lesson/content';
import type { PictureSpec } from './types';

/** Small pictures to choose between. The part to notice is in color and the rest is gray. */
const navy = '#14233f';
const coral = '#f0603f';
const yellow = '#ffc83d';
const leaf = '#2f8a62';
const water = '#2489a0';
const foam = '#8fd3da';
const brick = '#d96846';
const soil = '#8a5a3c';
const gray = '#b8cad2';
const pale = '#d9e3e6';

type Of<K extends PictureSpec['kind']> = Extract<PictureSpec, { kind: K }>;

function Plant({ part }: Of<'plant'>) {
  const color = (name: typeof part, on: string) => (part === name ? on : gray);
  return (
    <>
      <path d="M0 88h150v52H0z" fill={part === 'roots' ? soil : pale} />
      <path
        d="M75 88v40M75 98q-19 4-25 24M75 98q19 4 25 24M75 108q-11 4-13 22M75 108q11 4 13 22"
        fill="none"
        stroke={color('roots', '#ffe3b0')}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M75 74q-25 2-33-20 26-2 33 20zM75 66q25 0 33-22-26 0-33 22z" fill={color('leaves', leaf)} />
      <path d="M75 90V38" stroke={color('stem', leaf)} strokeWidth={part === 'stem' ? 9 : 6} strokeLinecap="round" />
      <g fill={color('flower', coral)}>
        <circle cx="75" cy="13" r="10" />
        <circle cx="88" cy="23" r="10" />
        <circle cx="83" cy="37" r="10" />
        <circle cx="67" cy="37" r="10" />
        <circle cx="62" cy="23" r="10" />
      </g>
      <circle cx="75" cy="26" r="8" fill={part === 'flower' ? yellow : '#dce6ea'} />
    </>
  );
}

function Arrow({ d, color }: { d: string; color: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />;
}

function Water({ part }: Of<'water'>) {
  return (
    <>
      <circle cx="24" cy="24" r="14" fill={part === 'evaporation' ? yellow : gray} />
      <path d="M78 116l32-62 40 50v16z" fill={gray} />
      <path d="M0 112h84q30 2 66-6v34H0z" fill={part === 'evaporation' || part === 'river' ? water : pale} />
      <g fill={part === 'condensation' ? water : part === 'rain' ? '#4a5872' : gray}>
        <circle cx="92" cy="28" r="13" />
        <circle cx="108" cy="21" r="15" />
        <circle cx="124" cy="29" r="12" />
        <rect x="80" y="27" width="56" height="14" rx="7" />
      </g>
      {part === 'evaporation' && (
        <Arrow color={coral} d="M22 104V62m-7 8l7-8 7 8M46 104V54m-7 8l7-8 7 8M70 104V62m-7 8l7-8 7 8" />
      )}
      {part === 'condensation' && (
        <g fill={foam}>
          <circle cx="94" cy="30" r="4" />
          <circle cx="108" cy="22" r="4" />
          <circle cx="122" cy="31" r="4" />
        </g>
      )}
      {part === 'condensation' && <Arrow color={coral} d="M46 84q8-34 26-46m-11 1l12-1-3 11" />}
      {part === 'rain' && <Arrow color={water} d="M88 50l-5 14M104 50l-5 14M120 50l-5 14M98 74l-4 11M114 72l-4 11" />}
      {part === 'river' && <path d="M110 54q-16 22 0 34t-26 30h26q22-16 12-32t-12-32z" fill={water} />}
      {part === 'river' && <Arrow color={coral} d="M72 128H34m9-8l-9 8 9 8" />}
    </>
  );
}

function Bird({ where }: Of<'bird'>) {
  const [x, y] = { on: [100, 41], under: [98, 108], over: [66, 21], 'next to': [20, 79] }[where] as [number, number];
  return (
    <>
      <path d="M0 106h150v34H0z" fill={foam} />
      <path d="M58 64h92v52h-12q-4-38-36-38t-34 38H58z" fill={brick} />
      <path d="M52 57h98v10H52z" fill="#b94f33" />
      {where === 'next to' && <path d="M0 96h50v26H0z" fill={leaf} />}
      <g transform={`translate(${x} ${y}) scale(1.4)`}>
        {(where === 'on' || where === 'next to') && <path d="M-3 4v8M3 4v8" stroke={navy} strokeWidth="2" />}
        <path d="M-13 1q12-14 22-5a5 5 0 0 1 5-7 5 5 0 0 1 3 8q-2 10-14 11-12 0-16-7z" fill={navy} />
        <path d="M17-8l8 3-8 2z" fill={coral} />
        {where === 'over' && <path d="M4 0q-6-12-18-13 2 11 8 16z" fill={water} />}
      </g>
    </>
  );
}

function Shape({ shape }: Of<'shape'>) {
  if (shape === 'circle') return <circle cx="75" cy="70" r="46" fill={coral} />;
  if (shape === 'square') return <rect x="31" y="26" width="88" height="88" rx="3" fill={yellow} />;
  if (shape === 'triangle') return <path d="M75 22l54 92H21z" fill={leaf} strokeLinejoin="round" />;
  return <rect x="12" y="42" width="126" height="58" rx="3" fill={water} />;
}

function Clock({ hour, minute }: Of<'clock'>) {
  const hand = (turn: number, length: number, width: number, color: string) => (
    <path
      d={`M75 70v${-length}`}
      transform={`rotate(${turn} 75 70)`}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
  return (
    <>
      <circle cx="75" cy="70" r="62" fill="#fff" stroke={navy} strokeWidth="5" />
      <g fontSize="15" fontWeight="700" fill={navy} textAnchor="middle">
        {Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) * Math.PI) / 6;
          return (
            <text key={i} x={75 + 48 * Math.sin(a)} y={75.5 - 48 * Math.cos(a)}>
              {i + 1}
            </text>
          );
        })}
      </g>
      {hand(hour * 30 + minute / 2, 24, 7, coral)}
      {hand(minute * 6, 37, 4, navy)}
      <circle cx="75" cy="70" r="5" fill={navy} />
    </>
  );
}

function Fraction({ shaded, parts }: Of<'fraction'>) {
  const at = (i: number) => {
    const a = (i * 2 * Math.PI) / parts;
    return `${75 + 58 * Math.sin(a)} ${70 - 58 * Math.cos(a)}`;
  };
  return (
    <g stroke={navy} strokeWidth="4" strokeLinejoin="round">
      {Array.from({ length: parts }, (_, i) => (
        <path key={i} d={`M75 70L${at(i)}A58 58 0 0 1 ${at(i + 1)}z`} fill={i < shaded ? coral : '#fff'} />
      ))}
    </g>
  );
}

function Bars({ values }: Of<'bars'>) {
  return (
    <>
      {values.map((v, i) => (
        <g key={i}>
          <rect x={24 + i * 38} y={112 - v} width="28" height={v} rx="3" fill={[coral, yellow, water][i]} />
          <text x={38 + i * 38} y="132" textAnchor="middle" fontSize="15" fontWeight="700" fill={navy}>
            {['Mon', 'Tue', 'Wed'][i]}
          </text>
        </g>
      ))}
      <path d="M14 8v104h126" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Line({ points }: Of<'line'>) {
  const step = 112 / (points.length - 1);
  return (
    <>
      <path d="M24 40h116M24 76h116" stroke={gray} strokeWidth="1.5" />
      <path d="M20 8v104h122" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
      <path
        d={points.map((v, i) => `${i ? 'L' : 'M'}${25 + i * step} ${108 - v}`).join('')}
        fill="none"
        stroke={coral}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="81" y="133" textAnchor="middle" fontSize="15" fontWeight="700" fill={navy}>
        Time
      </text>
    </>
  );
}

function Bulb({ x, lit }: { x: number; lit: boolean }) {
  return (
    <g transform={`translate(${x} 30)`}>
      {lit && (
        <path d="M0-24v-2M-19-13l-3-3M19-13l3-3M-24 4h-3M24 4h3" stroke={coral} strokeWidth="4" strokeLinecap="round" />
      )}
      <circle r="15" fill={lit ? yellow : '#fff'} stroke={navy} strokeWidth="3" />
      <rect x="-6" y="12" width="12" height="9" rx="2" fill={navy} />
    </g>
  );
}

function Circuit({ bulbs, switchClosed, battery }: Of<'circuit'>) {
  const lit = switchClosed && battery;
  return (
    <>
      <path
        d={`M${battery ? 52 : 40} 112H16V50h118v62h-24M${battery ? 78 : 72} 112h4`}
        fill="none"
        stroke={navy}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {battery ? (
        <>
          <rect x="36" y="101" width="36" height="22" rx="4" fill={leaf} />
          <rect x="72" y="107" width="6" height="10" fill={navy} />
          <path d="M42 112h9M58 112h9M62.500 107.500v9" stroke="#fff" strokeWidth="3" />
        </>
      ) : (
        <rect
          x="36"
          y="101"
          width="38"
          height="22"
          rx="4"
          fill="none"
          stroke={gray}
          strokeWidth="3"
          strokeDasharray="6 5"
        />
      )}
      <path d={switchClosed ? 'M82 112h28' : 'M82 112l22-22'} stroke={coral} strokeWidth="5" strokeLinecap="round" />
      <circle cx="82" cy="112" r="4" fill={navy} />
      <circle cx="110" cy="112" r="4" fill={navy} />
      {bulbs === 1 ? (
        <Bulb x={75} lit={lit} />
      ) : (
        <>
          <Bulb x={48} lit={lit} />
          <Bulb x={102} lit={lit} />
        </>
      )}
    </>
  );
}

function draw(spec: Exclude<PictureSpec, { kind: 'level1' }>): ReactNode {
  switch (spec.kind) {
    case 'plant':
      return <Plant {...spec} />;
    case 'water':
      return <Water {...spec} />;
    case 'bird':
      return <Bird {...spec} />;
    case 'shape':
      return <Shape {...spec} />;
    case 'clock':
      return <Clock {...spec} />;
    case 'fraction':
      return <Fraction {...spec} />;
    case 'bars':
      return <Bars {...spec} />;
    case 'line':
      return <Line {...spec} />;
    case 'circuit':
      return <Circuit {...spec} />;
  }
}

/** Decorative on its own: the label around it must say what it shows. */
export function Diagram({ spec }: { spec: PictureSpec }) {
  if (spec.kind === 'level1')
    return <img className="pa-diagram" src={pictureUrl(1, spec.name)} alt="" draggable={false} />;
  return (
    <svg className="pa-diagram" viewBox="0 0 150 140" aria-hidden="true">
      {draw(spec)}
    </svg>
  );
}
