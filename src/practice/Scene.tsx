import type { ReactNode } from 'react';
import type { SceneId } from './types';

const navy = '#14233f';
const coral = '#f0603f';
const yellow = '#ffc83d';
const green = '#1f6b4f';
const leaf = '#2f8a62';
const lime = '#8dc377';
const sky = '#cdebee';
const water = '#2489a0';
const foam = '#8fd3da';
const purple = '#5a62a3';
const brick = '#d96846';
const wood = '#8a4b2f';
const cream = '#fff6e0';

function Person(props: {
  x: number;
  y: number;
  shirt: string;
  skin: string;
  hair: string;
  long?: boolean;
  children?: ReactNode;
}) {
  const { x, y, shirt, skin, hair, long, children } = props;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-17" y="92" width="13" height="58" rx="5" fill={navy} />
      <rect x="4" y="92" width="13" height="58" rx="5" fill={navy} />
      {long && <path d="M-29 -2v42a10 10 0 0 0 10 10h38a10 10 0 0 0 10-10V-2z" fill={hair} />}
      <rect x="-7" y="22" width="14" height="22" fill={skin} />
      <path d="M-26 102V60a24 24 0 0 1 24-24h4a24 24 0 0 1 24 24v42z" fill={shirt} />
      <circle r="27" fill={skin} />
      <path d="M-29 0a29 29 0 0 1 58 0c-10-2-16-8-19-14C2-6-14-2-29 0z" fill={hair} />
      <circle cx="-9" cy="5" r="3" fill={navy} />
      <circle cx="9" cy="5" r="3" fill={navy} />
      <path d="M-8 13q8 8 16 0" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
      {children}
    </g>
  );
}

function Arm({ d, color, hand }: { d: string; color: string; hand: [number, number, string] }) {
  return (
    <>
      <path d={d} fill="none" stroke={color} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r="8" fill={hand[2]} />
    </>
  );
}

function Sign({ x, y, w = 128, children }: { x: number; y: number; w?: number; children: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 19} width={w} height="38" rx="9" fill="#fff" stroke={navy} strokeWidth="3" />
      <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill={navy}>
        {children}
      </text>
    </g>
  );
}

function Door({ x, color, label }: { x: number; color: string; label: string }) {
  return (
    <g>
      <rect x={x - 58} y="132" width="116" height="218" rx="6" fill={navy} />
      <rect x={x - 50} y="140" width="100" height="210" fill={color} />
      <rect x={x - 28} y="160" width="56" height="70" rx="6" fill={sky} />
      <circle cx={x + 36} cy="258" r="6" fill={yellow} />
      <Sign x={x} y={98}>
        {label}
      </Sign>
    </g>
  );
}

function Hallway() {
  return (
    <>
      <rect width="640" height="480" fill={cream} />
      <rect y="350" width="640" height="130" fill="#e3c9a0" />
      <rect y="350" width="640" height="10" fill={wood} />
      <Door x={110} color={purple} label="Office" />
      <Door x={320} color={leaf} label="Library" />
      <Door x={530} color={brick} label="Cafeteria" />
      <Person x={215} y={275} shirt={yellow} skin="#8d5a3b" hair={navy} long>
        <Arm d="M-22 62l-10 34" color={yellow} hand={[-33, 102, '#8d5a3b']} />
        <Arm d="M22 60l26-14 4-34" color={yellow} hand={[53, 5, '#8d5a3b']} />
      </Person>
      <Person x={430} y={275} shirt={water} skin="#c98d63" hair="#3b2417">
        <rect x="20" y="42" width="30" height="54" rx="12" fill={coral} />
        <rect x="28" y="66" width="22" height="20" rx="5" fill="#c74224" />
        <path d="M14 38q12 22 6 54" fill="none" stroke="#c74224" strokeWidth="7" />
        <Arm d="M-22 62l-8 32" color={water} hand={[-31, 100, '#c98d63']} />
      </Person>
    </>
  );
}

function Leaves({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={leaf}>
      <path d="M0 0q-44-6-50-38Q-10-42 0 0z" />
      <path d="M0 0q44-6 50-38Q10-42 0 0z" />
    </g>
  );
}

function Garden() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <circle cx="90" cy="82" r="50" fill={yellow} />
      <path d="M0 320q160-60 330-22t310-10v192H0z" fill={lime} />
      <rect x="150" y="380" width="150" height="46" rx="10" fill={wood} />
      <path d="M226 382V170" stroke={green} strokeWidth="9" strokeLinecap="round" />
      <Leaves x={226} y={352} s={1.1} />
      <Leaves x={226} y={286} s={1.2} />
      <Leaves x={226} y={222} />
      <g fill={coral}>
        <circle cx="190" cy="322" r="15" />
        <circle cx="262" cy="260" r="15" />
        <circle cx="196" cy="246" r="13" />
        <circle cx="258" cy="336" r="14" />
      </g>
      <Person x={78} y={258} shirt={coral} skin="#c98d63" hair="#3b2417" long>
        <Arm d="M22 62l34 14" color={coral} hand={[60, 78, '#c98d63']} />
        <g transform="translate(58 72)">
          <rect y="6" width="38" height="34" rx="6" fill={purple} />
          <path d="M36 20l24-14" stroke={purple} strokeWidth="8" strokeLinecap="round" />
          <path d="M66 12v14M74 18v20M64 34v16" stroke={water} strokeWidth="5" strokeLinecap="round" />
        </g>
      </Person>
      <ellipse cx="500" cy="414" rx="132" ry="34" fill={green} opacity=".45" />
      <rect x="546" y="210" width="34" height="200" fill={wood} />
      <g fill={green}>
        <circle cx="560" cy="110" r="86" />
        <circle cx="484" cy="158" r="62" />
        <circle cx="620" cy="172" r="60" />
      </g>
      <rect x="400" y="392" width="116" height="38" rx="10" fill={wood} />
      <path d="M458 394v-40" stroke={green} strokeWidth="6" strokeLinecap="round" />
      <Leaves x={458} y={376} s={0.55} />
    </>
  );
}

function River() {
  return (
    <>
      <rect width="640" height="480" fill="#b9dce4" />
      <path d="M0 220l130-90 110 74 120-100 150 108 130-66v110H0z" fill={purple} />
      <g fill="#4a5872">
        <circle cx="400" cy="72" r="40" />
        <circle cx="452" cy="54" r="48" />
        <circle cx="508" cy="74" r="38" />
        <rect x="380" y="72" width="150" height="40" rx="20" />
      </g>
      <rect y="226" width="640" height="254" fill={water} />
      <g fill={foam}>
        <rect x="330" y="262" width="90" height="8" rx="4" />
        <rect x="530" y="300" width="80" height="8" rx="4" />
        <rect x="320" y="426" width="120" height="8" rx="4" />
        <rect x="520" y="446" width="90" height="8" rx="4" />
      </g>
      <path d="M0 262q160 10 214 90t60 128H0z" fill={lime} />
      <g transform="translate(470 296)">
        <path d="M-30 52q-8-40 24-44h22q18 4 18 44z" fill="#a0623a" />
        <ellipse cx="22" cy="-10" rx="26" ry="23" fill="#a0623a" />
        <ellipse cx="42" cy="-2" rx="15" ry="11" fill="#c98d63" />
        <circle cx="54" cy="-6" r="5" fill={navy} />
        <circle cx="26" cy="-15" r="3.5" fill={navy} />
        <path d="M4-28q-20 4-14 34 14 2 18-22z" fill="#6d3f22" />
        <path d="M-28 40q-24-8-22-34" fill="none" stroke="#a0623a" strokeWidth="9" strokeLinecap="round" />
      </g>
      <path d="M360 342h220l-34 62H394z" fill="#fff" />
      <path d="M371 362h198l-7 14H379z" fill={coral} />
      <Person x={150} y={222} shirt={coral} skin="#8d5a3b" hair={navy} long>
        <Arm d="M22 62l34 8" color={coral} hand={[60, 71, '#8d5a3b']} />
        <Arm d="M-22 62l-8 32" color={coral} hand={[-31, 100, '#8d5a3b']} />
      </Person>
      <path d="M212 294q80 84 156 54" fill="none" stroke="#f3d9a4" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function Price({ x, children }: { x: number; children: string }) {
  return (
    <g>
      <rect x={x - 38} y="312" width="76" height="46" rx="10" fill={yellow} />
      <text x={x} y="345" textAnchor="middle" fontSize="30" fontWeight="800" fill={navy}>
        {children}
      </text>
    </g>
  );
}

function Store() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <path d="M50 40h540v52H50z" fill={coral} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${50 + i * 60} 92h60a30 26 0 0 1-60 0z`} fill={i % 2 ? '#fff' : coral} />
      ))}
      <rect x="60" y="92" width="14" height="300" fill={wood} />
      <rect x="566" y="92" width="14" height="300" fill={wood} />
      <text x="320" y="76" textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff">
        Class Store
      </text>
      <rect x="30" y="288" width="580" height="160" rx="12" fill={wood} />
      <rect x="20" y="272" width="600" height="28" rx="10" fill="#b56a45" />
      <g transform="translate(150 206) rotate(24)">
        <rect x="-11" y="-58" width="22" height="96" fill={yellow} />
        <rect x="-11" y="-72" width="22" height="16" rx="5" fill={coral} />
        <path d="M-11 38h22L0 66z" fill="#f3d9a4" />
        <path d="M-4 56h8L0 66z" fill={navy} />
      </g>
      <rect x="272" y="160" width="96" height="112" rx="8" fill={purple} />
      <rect x="290" y="184" width="60" height="26" rx="5" fill="#fff" />
      <path d="M282 160v112" stroke={navy} strokeWidth="6" />
      <circle cx="490" cy="222" r="50" fill={leaf} />
      <path d="M440 222h100M490 172q-34 50 0 100M490 172q34 50 0 100" fill="none" stroke="#fff" strokeWidth="5" />
      <Price x={150}>$1</Price>
      <Price x={320}>$3</Price>
      <Price x={490}>$5</Price>
    </>
  );
}

function House({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-22" width="44" height="36" fill={color} />
      <path d="M-30 2L0-26 30 2z" fill={navy} />
      <rect x="-7" y="14" width="14" height="22" fill={cream} />
    </g>
  );
}

function Town() {
  return (
    <>
      <rect width="640" height="480" fill={lime} />
      <g fill="none" stroke="#f7e6c0" strokeWidth="24" strokeLinejoin="round">
        <path d="M160 130v240M480 130v240M160 250h320" />
      </g>
      <path d="M330-10q-40 130-6 250t-14 250" fill="none" stroke={water} strokeWidth="84" />
      <path
        d="M322 20q-16 60-10 120M326 330q8 60-4 120"
        fill="none"
        stroke={foam}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect x="258" y="226" width="128" height="48" fill={brick} />
      <path d="M258 226h128M258 274h128" stroke={navy} strokeWidth="7" />
      <Sign x={322} y={204} w={96}>
        Bridge
      </Sign>

      <rect x="122" y="66" width="76" height="66" fill={coral} />
      <path d="M112 68l48-38 48 38z" fill={navy} />
      <path d="M144 132V96h32v36M144 96l32 36M176 96l-32 36" fill="none" stroke="#fff" strokeWidth="5" />
      <g stroke={green} strokeWidth="6" strokeLinecap="round">
        <path d="M48 132V96M70 132V96M92 132V96" />
      </g>
      <g fill={yellow}>
        <ellipse cx="48" cy="92" rx="7" ry="14" />
        <ellipse cx="70" cy="92" rx="7" ry="14" />
        <ellipse cx="92" cy="92" rx="7" ry="14" />
      </g>
      <Sign x={160} y={160} w={90}>
        Farm
      </Sign>

      <rect x="108" y="352" width="104" height="58" fill={wood} />
      <path d="M98 352l12-34h100l12 34z" fill={coral} />
      <path d="M130 318l-6 34h24l2-34zM170 318l2 34h24l-6-34z" fill="#fff" />
      <g fill={yellow}>
        <circle cx="130" cy="376" r="9" />
        <circle cx="152" cy="376" r="9" />
      </g>
      <g fill={leaf}>
        <circle cx="174" cy="376" r="9" />
        <circle cx="194" cy="376" r="9" />
      </g>
      <Sign x={160} y={434} w={100}>
        Market
      </Sign>

      <rect x="416" y="72" width="128" height="62" fill={yellow} />
      <path d="M456 72l24-30 24 30z" fill={navy} />
      <path d="M480 42V16h24v14h-24" fill={coral} stroke={navy} strokeWidth="3" />
      <rect x="468" y="100" width="24" height="34" fill={navy} />
      <g fill="#fff">
        <rect x="428" y="88" width="24" height="20" />
        <rect x="508" y="88" width="24" height="20" />
      </g>
      <Sign x={480} y={160} w={100}>
        School
      </Sign>

      <House x={430} y={364} color={purple} />
      <House x={494} y={374} color={coral} />
      <House x={558} y={362} color={water} />
      <Sign x={494} y={434} w={100}>
        Homes
      </Sign>
    </>
  );
}

const scenes = { hallway: Hallway, garden: Garden, river: River, store: Store, town: Town };

export function Scene({ id, alt }: { id: SceneId; alt: string }) {
  const Picture = scenes[id];
  return (
    <svg className="pa-scene" viewBox="0 0 640 480" role="img" aria-label={alt}>
      <Picture />
    </svg>
  );
}
