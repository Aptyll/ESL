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

function Cup({ x, label, wrapped }: { x: number; label: string; wrapped?: boolean }) {
  const ice: [number, number][] = wrapped
    ? [
        [-34, 214],
        [0, 210],
        [32, 216],
        [-20, 184],
        [14, 180],
      ]
    : [[-6, 232]];
  return (
    <g>
      <path d={`M${x - 62} 160h124l-14 178h-96z`} fill="#fff" opacity=".75" />
      <path d={wrapped ? `M${x - 52} 300h104l-4 38h-96z` : `M${x - 56} 238h112l-8 100h-96z`} fill={foam} />
      {ice.map(([dx, y]) => (
        <rect
          key={dx}
          x={x + dx - 14}
          y={y}
          width="30"
          height="30"
          rx="6"
          fill="#e8fbff"
          stroke={water}
          strokeWidth="3"
        />
      ))}
      {wrapped && (
        <>
          <path d={`M${x - 58} 252h116l-10 88h-96z`} fill={coral} />
          <path d={`M${x - 55} 280h110M${x - 53} 308h106`} stroke="#fff" strokeWidth="6" />
        </>
      )}
      <Sign x={x} y={382} w={92}>
        {label}
      </Sign>
    </g>
  );
}

function Lab() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <rect x="410" y="40" width="190" height="120" rx="10" fill={green} stroke={wood} strokeWidth="8" />
      <text x="505" y="94" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">
        After
      </text>
      <text x="505" y="126" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">
        30 minutes
      </text>
      <Person x={540} y={226} shirt="#fff" skin="#8d5a3b" hair={navy} long>
        <rect x="-26" y="-6" width="52" height="20" rx="9" fill={sky} stroke={navy} strokeWidth="4" />
        <circle cx="-10" cy="5" r="3" fill={navy} />
        <circle cx="10" cy="5" r="3" fill={navy} />
      </Person>
      <rect y="338" width="640" height="142" fill={wood} />
      <rect y="334" width="640" height="16" fill="#b56a45" />
      <Cup x={150} label="Cup A" wrapped />
      <Cup x={350} label="Cup B" />
    </>
  );
}

const recycled: [string, number][] = [
  ['Sept', 20],
  ['Oct', 35],
  ['Nov', 30],
  ['Dec', 50],
];

function Chart() {
  const y = (pounds: number) => 410 - pounds * 5.4;
  return (
    <>
      <rect width="640" height="480" fill={cream} />
      <text x="320" y="56" textAnchor="middle" fontSize="28" fontWeight="800" fill={navy}>
        Paper recycled (pounds)
      </text>
      {[0, 10, 20, 30, 40, 50].map((n) => (
        <g key={n}>
          <path d={`M84 ${y(n)}h520`} stroke={n ? '#e3c9a0' : navy} strokeWidth={n ? 2 : 4} />
          <text x="70" y={y(n) + 7} textAnchor="end" fontSize="20" fill={navy}>
            {n}
          </text>
        </g>
      ))}
      {recycled.map(([month, pounds], i) => (
        <g key={month}>
          <rect x={116 + i * 124} y={y(pounds)} width="80" height={410 - y(pounds)} rx="6" fill={leaf} />
          <text x={156 + i * 124} y={y(pounds) - 10} textAnchor="middle" fontSize="24" fontWeight="800" fill={navy}>
            {pounds}
          </text>
          <text x={156 + i * 124} y="444" textAnchor="middle" fontSize="24" fontWeight="700" fill={navy}>
            {month}
          </text>
        </g>
      ))}
    </>
  );
}

function Bus() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <rect x="0" y="60" width="190" height="180" fill={brick} />
      <rect x="190" y="96" width="170" height="144" fill="#e3c9a0" />
      <rect x="360" y="40" width="280" height="200" fill="#b56a45" />
      <g fill={cream}>
        {[24, 80, 136, 390, 450, 510, 570].map((x) => (
          <rect key={x} x={x} y="84" width="30" height="42" />
        ))}
        {[212, 262, 312].map((x) => (
          <rect key={x} x={x} y="116" width="30" height="42" />
        ))}
      </g>
      <rect y="240" width="640" height="130" fill="#6b7480" />
      <path d="M0 352h640" stroke={cream} strokeWidth="5" strokeDasharray="34 26" />
      <rect x="80" y="140" width="410" height="170" rx="24" fill={leaf} />
      <path d="M104 140h362a24 24 0 0 1 24 24v16H80v-16a24 24 0 0 1 24-24z" fill="#fff" />
      <g fill={sky}>
        {[104, 172, 240, 308].map((x) => (
          <rect key={x} x={x} y="190" width="54" height="50" rx="6" />
        ))}
        <rect x="446" y="190" width="44" height="60" rx="6" />
      </g>
      <g fill={wood}>
        {[122, 190, 258, 326].map((x) => (
          <rect key={x} x={x} y="216" width="24" height="24" rx="5" />
        ))}
      </g>
      <rect x="382" y="190" width="50" height="112" rx="5" fill={navy} />
      <circle cx="160" cy="312" r="28" fill={navy} />
      <circle cx="160" cy="312" r="11" fill="#fff" />
      <circle cx="410" cy="312" r="28" fill={navy} />
      <circle cx="410" cy="312" r="11" fill="#fff" />
      <rect y="370" width="640" height="110" fill="#e3c9a0" />
      <Person x={250} y={312} shirt={purple} skin="#8d5a3b" hair={navy}>
        <rect x="-32" y="-22" width="64" height="8" rx="4" fill={navy} />
      </Person>
      <Person x={380} y={318} shirt={yellow} skin="#6f4329" hair={navy} long />
      <Person x={510} y={312} shirt={coral} skin="#8d5a3b" hair="#3b2417" />
    </>
  );
}

function Job() {
  const books = [purple, coral, yellow, leaf, water, brick];
  return (
    <>
      <rect width="640" height="480" fill={cream} />
      {[0, 1].map((row) => (
        <g key={row}>
          {Array.from({ length: 12 }, (_, i) => (
            <rect
              key={i}
              x={36 + i * 24}
              y={52 + row * 104 + (i % 3) * 6}
              width="20"
              height={76 - (i % 3) * 6}
              rx="3"
              fill={books[(i + row * 2) % 6]}
            />
          ))}
          <rect x="24" y={128 + row * 104} width="308" height="12" fill={wood} />
        </g>
      ))}
      <rect x="396" y="50" width="208" height="86" rx="12" fill={yellow} stroke={navy} strokeWidth="5" />
      <text x="500" y="102" textAnchor="middle" fontSize="28" fontWeight="800" fill={navy}>
        Help wanted
      </text>
      <rect y="420" width="640" height="60" fill="#e3c9a0" />
      <Person x={170} y={236} shirt={purple} skin="#c98d63" hair="#3b2417" long>
        <Arm d="M22 62l40 22" color={purple} hand={[70, 88, '#c98d63']} />
        <rect x="58" y="44" width="46" height="58" rx="4" fill="#fff" stroke={navy} strokeWidth="3" />
        <path d="M66 58h30M66 70h30M66 82h20" stroke="#6b7480" strokeWidth="4" />
      </Person>
      <rect x="90" y="332" width="270" height="22" rx="8" fill="#b56a45" />
      <rect x="106" y="354" width="238" height="86" fill={wood} />
      <path d="M520 316v116M430 432v-60h90" fill="none" stroke={navy} strokeWidth="12" strokeLinejoin="round" />
      <g transform="translate(474 236)">
        <path d="M-4 118h-46v66" fill="none" stroke={navy} strokeWidth="24" strokeLinejoin="round" />
        <rect x="-7" y="22" width="14" height="22" fill="#8d5a3b" />
        <path d="M-26 128V60a24 24 0 0 1 24-24h4a24 24 0 0 1 24 24v68z" fill={water} />
        <circle r="27" fill="#8d5a3b" />
        <path d="M-29 0a29 29 0 0 1 58 0c-10-2-16-8-19-14C2-6-14-2-29 0z" fill={navy} />
        <circle cx="-14" cy="5" r="3" fill={navy} />
        <circle cx="4" cy="5" r="3" fill={navy} />
        <path d="M-13 13q8 8 16 0" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" />
        <Arm d="M-20 64l-34 26" color={water} hand={[-60, 94, '#8d5a3b']} />
      </g>
    </>
  );
}

function Wetland() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <circle cx="560" cy="70" r="40" fill={yellow} />
      <path d="M190 300h450v180H190z" fill={water} />
      <path d="M0 210h150q50 10 80 90t180 120 230 34v26H0z" fill={wood} />
      <path d="M0 200h150q36 6 60 60l-16 10q-20-40-50-42H0z" fill={lime} />
      {[24, 62, 100, 138].map((x) => (
        <g key={x} transform={`translate(${x} 202)`}>
          <Leaves x={0} y={0} s={0.42} />
          <circle cy="-20" r="7" fill={yellow} />
        </g>
      ))}
      <g stroke={green} strokeWidth="7" strokeLinecap="round">
        {[232, 252, 272, 296, 318, 380, 402, 424].map((x, i) => (
          <path key={x} d={`M${x} ${340 + i * 8}q-4-60 ${i % 2 ? 10 : -8}-${120 + (i % 3) * 14 + i * 6}`} fill="none" />
        ))}
      </g>
      <g transform="translate(348 236)">
        <path d="M-6 60v96M8 60v96" stroke={navy} strokeWidth="5" />
        <path d="M-34 52q2-36 36-36 20-22 8-52-10-24 10-30 18-4 20 12-14 4-12 18 18 44-10 86-26 14-52 2z" fill="#fff" />
        <path d="M34-58l34 6-34 6z" fill={yellow} />
        <circle cx="26" cy="-56" r="3" fill={navy} />
      </g>
      {[
        [520, 370, coral],
        [590, 410, yellow],
      ].map(([x, y, color]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill={color as string}>
          <ellipse rx="26" ry="13" />
          <path d="M20 0l22-13v26z" />
          <circle cx="-14" cy="-3" r="3" fill={navy} />
        </g>
      ))}
      <Sign x={78} y={122} w={100}>
        Farm
      </Sign>
      <Sign x={318} y={122} w={120}>
        Wetland
      </Sign>
      <Sign x={552} y={262} w={84}>
        Bay
      </Sign>
    </>
  );
}

function Solar() {
  return (
    <>
      <rect width="640" height="480" fill={sky} />
      <circle cx="540" cy="76" r="50" fill={yellow} />
      <path d="M0 380q320-40 640 0v100H0z" fill={lime} />
      <rect x="70" y="210" width="380" height="190" fill={cream} />
      <path d="M50 214l60-104h300l60 104z" fill={brick} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${124 + i * 72} 126)`}>
          <path d="M6 0h54l6 68H-4z" fill="#21507a" stroke="#fff" strokeWidth="4" />
          <path d="M1 34h62M33 0l-2 68" stroke="#fff" strokeWidth="3" />
        </g>
      ))}
      <rect x="230" y="310" width="60" height="90" fill={navy} />
      <g fill={water}>
        {[96, 160, 312, 376].map((x) => (
          <rect key={x} x={x} y="246" width="48" height="44" rx="4" />
        ))}
      </g>
      <rect x="540" y="370" width="14" height="80" fill={wood} />
      <rect x="454" y="262" width="176" height="116" rx="10" fill="#fff" stroke={navy} strokeWidth="5" />
      <g fontSize="21" fontWeight="700" fill={navy} textAnchor="middle">
        <text x="542" y="298">
          Cost: $60,000
        </text>
        <text x="542" y="332">
          Saves: $10,000
        </text>
        <text x="542" y="358">
          each year
        </text>
      </g>
    </>
  );
}

function Pine({ x, y, big }: { x: number; y: number; big?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${big ? 1.25 : 1})`}>
      <rect x="-3" y="77" width="6" height="13" fill="#5b3a2e" />
      <path d="M-24 78L0 38l24 40zM-19 54L0 18l19 36zM-14 32L0 0l14 32z" fill={big ? '#17553f' : leaf} />
    </g>
  );
}

/** The river picture from the approved mockup. */
function Fishing() {
  return (
    <>
      <rect width="640" height="590" fill={sky} />
      <circle cx="470" cy="150" r="66" fill={yellow} />
      <path d="M0 250l120-80 90 60 110-80 130 90 90-50 100 60v80H0z" fill={purple} />
      <path d="M0 262q320-36 640 0v98H0z" fill={green} />
      <Pine x={60} y={184} />
      <Pine x={120} y={170} big />
      <Pine x={560} y={166} big />
      <Pine x={612} y={182} />
      <rect y="300" width="640" height="290" fill={water} />
      <path d="M0 214h640v24H0z" fill="#b94f33" />
      <path d="M0 238h640v92h-40q-40-84-140-84T330 330h-30q-20-84-120-84T45 330H0z" fill={brick} />
      <path
        d="M0 196h640M20 196v18M100 196v18M180 196v18M260 196v18M340 196v18M420 196v18M500 196v18M580 196v18"
        stroke="#933a24"
        strokeWidth="6"
      />
      <path
        d="M40 400h80M480 390h90M210 480h100M520 450h50M70 460h50"
        stroke={foam}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M210 392h230l-32 50H242z" fill="#fff" />
      <path d="M222 411h206l-7 11H229z" fill={coral} />
      <path d="M362 398l93-108" stroke={navy} strokeWidth="4" />
      <path d="M455 290v114" stroke="#fff" strokeWidth="2" />
      <path d="M296 394q-4-52 26-52t28 52z" fill={navy} />
      <circle cx="322" cy="325" r="18" fill="#a9663f" />
      <path d="M298 322q2-22 24-22t24 22z" fill={yellow} />
      <path d="M334 352l32 28" stroke={navy} strokeWidth="11" strokeLinecap="round" />
      <g transform="translate(0 70)">
        <path d="M0 520v-70q90-10 170 70z" fill={lime} />
        <path d="M82 482v-52M94 482v-52" stroke={navy} strokeWidth="4" />
        <path
          d="M60 430Q60 396 98 400 110 372 98 358 92 340 110 338L136 346 112 352Q124 376 116 404 112 432 88 434z"
          fill="#fff"
        />
        <path d="M112 340l26 6-26 5z" fill={yellow} />
      </g>
    </>
  );
}

const scenes = {
  hallway: Hallway,
  garden: Garden,
  river: River,
  store: Store,
  town: Town,
  lab: Lab,
  chart: Chart,
  bus: Bus,
  job: Job,
  wetland: Wetland,
  solar: Solar,
  fishing: Fishing,
};

const tall: SceneId[] = ['fishing'];

export function Scene({ id, alt }: { id: SceneId; alt: string }) {
  const Picture = scenes[id];
  return (
    <svg
      className="pa-scene"
      viewBox={tall.includes(id) ? '0 0 640 590' : '0 0 640 480'}
      preserveAspectRatio={tall.includes(id) ? 'xMidYMid slice' : undefined}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <Picture />
    </svg>
  );
}
