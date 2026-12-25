// Pictures for Level 1. Objects come from Microsoft Fluent Emoji (MIT). People and scenes are drawn here.
import { readFileSync } from 'fs';
const icons = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url), 'utf8')).icons;
export const used = new Set();
const font = JSON.parse(readFileSync(new URL('./letters.json', import.meta.url), 'utf8'));
export const em = (name, x = 20, y = 20, s = 160) => {
  if (!icons[name]) throw new Error('No icon ' + name);
  used.add(name);
  return `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 32 32">${icons[name].body}</svg>`;
};
const L = (pts, c, w) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const R = (x, y, w, h, r, c, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;
// Text as outlines (Andika Bold), so letters look the same on every device. x is the center.
const T = (x, y, size, t, c = '#1d2142') => {
  const k = size / font.unitsPerEm, g = [...String(t)].map(ch => font.glyphs[ch] ?? (() => { throw new Error('No letter ' + ch); })());
  let at = -g.reduce((n, l) => n + l.w, 0) / 2;
  return `<g transform="translate(${x} ${y}) scale(${+k.toFixed(5)} ${+(-k).toFixed(5)})" fill="${c}">${g.map(l => { const p = l.d && `<path transform="translate(${at} 0)" d="${l.d}"/>`; at += l.w; return p; }).join('')}</g>`;
};
// Another level adds its own icons and letters here before it draws.
export const extend = more => { Object.assign(icons, more.icons); Object.assign(font.glyphs, more.glyphs); };
const G = (x, y, s, body, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${body}</g>`;
const INK = '#1d2142', RED = '#e5383b', BLUE = '#2f6fde';

const LOOK = {
  ana: { skin: '#c98d62', hair: '#2c1b18', shirt: '#e5484d', pants: '#2b3a67', long: true },
  leo: { skin: '#8d5a3b', hair: '#1c1412', shirt: '#2f6fde', pants: '#4a4e69' },
  mei: { skin: '#f0c9a0', hair: '#1a1a24', shirt: '#f4a300', pants: '#33415c', long: true },
  sam: { skin: '#e2ac7f', hair: '#5a3620', shirt: '#7b4bc4', pants: '#2b3a67' },
  tea: { skin: '#a86f48', hair: '#2c1b18', shirt: '#0f8b8d', pants: '#22223b', long: true },
};
// A person about 130 tall, feet at y=0. arms: [elbow, hand] for left and right. legs: [knee, foot].
export const person = (who, o = {}) => {
  const p = { ...LOOK[who], ...o };
  const [la, ra] = o.arms || [[[-23, -64], [-22, -46]], [[23, -64], [22, -46]]];
  const [ll, rl] = o.legs || [[[-8, -22], [-9, -2]], [[8, -22], [9, -2]]];
  const arm = (s, a) => L([[s, -84], ...a], p.shirt, 11) + C(...a[a.length - 1], 7, p.skin);
  const leg = (s, a) => L([[s, -44], ...a], p.pants, 13) + L([[a[1][0], a[1][1]], [a[1][0] + (o.toe ?? (s < 0 ? -5 : 5)), a[1][1]]], INK, 9);
  const mouth = o.sad ? 'M-6 -101q6 -6 12 0' : 'M-6 -105q6 7 12 0';
  return (p.long ? `<path d="M-19 -112q0 -20 19 -20t19 20v26h-38z" fill="${p.hair}"/>` : '')
    + leg(-8, ll) + leg(8, rl) + R(-17, -91, 34, 50, 10, p.shirt) + R(-5, -97, 10, 10, 2, p.skin)
    + (o.behind ? '' : arm(-14, la) + arm(14, ra))
    + C(0, -111, 17, p.skin) + `<path d="M-17 -112q0 -20 17 -20t17 20q-8 -10 -17 -9t-17 9z" fill="${p.hair}"/>`
    + C(-6, -110, 2.2, INK) + C(6, -110, 2.2, INK) + `<path d="${mouth}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
};
const UP = { wave: [[[-23, -64], [-22, -46]], [[27, -92], [32, -116]]], waveL: [[[-27, -92], [-32, -116]], [[23, -64], [22, -46]]],
  high: [[[-23, -64], [-22, -46]], [[20, -108], [22, -142]]], give: [[[-20, -66], [0, -62]], [[26, -70], [42, -72]]],
  hold: [[[-22, -66], [-8, -60]], [[22, -66], [8, -60]]], point: [[[-23, -64], [-22, -46]], [[28, -84], [46, -86]]],
  open: [[[-26, -68], [-38, -78]], [[26, -68], [38, -78]]] };
const SIT = [[[14, -40], [16, -4]], [[26, -40], [28, -4]]];
const P = (who, x, y, s, o, flip) => G(x, y, s, person(who, o), flip);
const arrow = (x1, y1, x2, y2, c = RED) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 15, q = d => [x2 - h * Math.cos(a + d), y2 - h * Math.sin(a + d)].map(n => +n.toFixed(1));
  return L([[x1, y1], [x2, y2]], c, 8) + L([q(.6), [x2, y2], q(-.6)], c, 8);
};
const bubble = (x, y, w, h, tail) => R(x, y, w, h, 16, '#fff', `stroke="${INK}" stroke-width="3"`) + `<path d="${tail}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
const floor = (y = 186) => L([[14, y], [186, y]], '#d9cdb8', 5);
const seat = (x, y) => L([[x - 26, y - 82], [x - 26, y]], '#a8662f', 8) + L([[x - 26, y - 38], [x + 24, y - 38]], '#c98242', 10) + L([[x + 22, y - 36], [x + 22, y]], '#a8662f', 8);
const bookShape = (x, y, c, s = 1) => G(x, y, s, R(-32, -42, 64, 84, 6, c) + R(-24, 30, 56, 8, 2, '#fff') + R(-32, -42, 11, 84, 5, 'rgba(0,0,0,.22)') + R(-10, -26, 32, 14, 3, 'rgba(255,255,255,.8)'));
const crayon = c => G(100, 100, 1, `<g transform="rotate(40)">${`<path d="M-20 -48L-8 -82h16L20 -48z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + R(-22, -48, 44, 122, 6, c, `stroke="${INK}" stroke-width="3"`) + R(-22, -30, 44, 8, 0, 'rgba(0,0,0,.35)') + R(-22, 50, 44, 8, 0, 'rgba(0,0,0,.35)')}</g>`);
const glass = c => `<path d="M58 34h84l-12 136q-1 8 -9 8H79q-8 0 -9 -8z" fill="#eaf4fb" stroke="${INK}" stroke-width="4"/><path d="M62.500 70h75l-9 98q-.5 5 -6 5H77.500q-5.500 0 -6 -5z" fill="${c}"/>`;
// n counters in rows of five, with the numeral
const count = n => T(100, 88, 82, n) + Array.from({ length: n }, (_, i) => {
  const row = i / 5 | 0, inRow = Math.min(5, n - row * 5), k = i % 5;
  return C(100 + (k - (inRow - 1) / 2) * 33, n > 5 ? 128 + row * 34 : 145, 12, RED);
}).join('');
// Family portrait with one person ringed
const FAM = [['grandfather', 'sam', 34, 88, .56, { hair: '#dcdcdc', shirt: '#6b705c' }], ['grandmother', 'ana', 78, 88, .54, { hair: '#dcdcdc', shirt: '#b5527a' }], ['father', 'sam', 124, 90, .6, { shirt: '#2f6fde' }], ['mother', 'ana', 168, 90, .57, { shirt: '#0f8b8d' }],
  ['brother', 'sam', 48, 182, .47, { shirt: '#f4a300' }], ['sister', 'ana', 100, 182, .47, { shirt: '#7b4bc4' }], ['baby', 'sam', 152, 182, .33, { shirt: '#f7b2c4', hair: '#5a3620' }]];
const family = who => {
  const all = FAM.map(([n, w, x, y, s, o]) => {
    const on = who === 'family' || n === who, h = 133 * s;
    return (n === who ? `<ellipse cx="${x}" cy="${y - h / 2}" rx="25" ry="${h / 2 + 9}" fill="#ffd43b" stroke="${RED}" stroke-width="5"/>` : '') + `<g opacity="${on ? 1 : .32}">${P(w, x, y, s, o)}</g>`;
  });
  return all.join('') + (who === 'family' ? `<rect x="6" y="6" width="188" height="188" rx="14" fill="none" stroke="${RED}" stroke-width="6"/>` : '');
};
const objs = (name, n, s, y) => Array.from({ length: n }, (_, i) => em(name, 100 + (i - n / 2) * s, y, s)).join('');

export const pics = {
  // 1 Hello
  hello: P('ana', 55, 186, 1.05, { arms: UP.wave }) + P('leo', 145, 186, 1.05, { arms: UP.waveL }) + floor(),
  goodbye: em('bus', 90, 78, 106) + P('mei', 52, 186, 1.05, { arms: UP.waveL }) + arrow(120, 52, 178, 52) + floor(),
  yes: em('thumbs-up', 8, 40, 110) + em('check-mark-button', 112, 58, 78), no: em('cross-mark'),
  name: P('ana', 100, 196, 1.35, { arms: UP.hold }) + R(66, 104, 68, 38, 6, '#fff', `stroke="${INK}" stroke-width="3"`) + T(100, 132, 26, 'Ana'),
  teacher: R(76, 20, 112, 78, 6, '#2e6b4f', 'stroke="#a8662f" stroke-width="6"') + T(134, 70, 34, 'A B C', '#fff') + P('tea', 48, 186, 1.15, { arms: UP.point }) + floor(),
  friends: P('leo', 66, 186, 1.1, { arms: [[[-23, -64], [-22, -46]], [[26, -86], [44, -82]]] }) + P('mei', 130, 186, 1.1, { arms: [[[-26, -86], [-38, -76]], [[23, -64], [22, -46]]] }) + em('red-heart', 80, 2, 40) + floor(),
  thankyou: P('leo', 46, 186, 1, { arms: UP.give }) + P('ana', 154, 186, 1, { arms: UP.hold }) + em('wrapped-gift', 84, 88, 44) + em('red-heart', 134, 6, 40) + floor(),
  goodmorning: em('sun', 100, 4, 88) + P('sam', 62, 186, 1.15, { arms: UP.wave }) + floor(),
  mynameis: bubble(72, 14, 122, 58, 'M92 71l-12 20 28 -20') + T(133, 53, 30, 'Ana!') + P('ana', 50, 190, 1.05, { arms: [[[-23, -64], [-22, -46]], [[24, -66], [4, -70]]] }) + floor(190),
  student: P('leo', 82, 188, 1.25, { arms: UP.hold }) + bookShape(82, 114, RED, .5) + em('backpack', 124, 104, 72) + floor(188),
  nicetomeet: P('tea', 52, 186, 1.1, { arms: [[[-23, -64], [-22, -46]], [[28, -70], [44, -64]]] }) + P('sam', 148, 186, 1.1, { arms: [[[-28, -70], [-44, -64]], [[23, -64], [22, -46]]] }) + floor(),
  // 2 Classroom
  book: bookShape(100, 100, RED, 1.7), pencil: em('pencil'), paper: em('page-facing-up'), backpack: em('backpack'), chair: em('chair'), computer: em('laptop'), scissors: em('scissors'), ruler: em('straight-ruler'),
  seepencil: P('mei', 46, 186, 1.05, { arms: UP.point }) + em('pencil', 104, 50, 88) + floor(),
  mybackpack: P('leo', 58, 186, 1.1, { arms: UP.give }) + em('backpack', 98, 78, 84) + floor(),
  seecomputer: P('sam', 46, 186, 1.05, { arms: UP.point }) + em('laptop', 98, 74, 96) + floor(),
  mybook: P('ana', 58, 186, 1.1, { arms: UP.give }) + bookShape(136, 100, BLUE, .85) + floor(),
  // 3 Directions
  standup: seat(66, 186) + P('leo', 118, 186, 1.15) + arrow(172, 136, 172, 62) + floor(),
  sitdown: seat(92, 186) + P('leo', 88, 186, 1.02, { legs: SIT, toe: 6 }) + arrow(172, 62, 172, 136) + floor(),
  raisehand: P('mei', 92, 190, 1.2, { arms: UP.high }) + arrow(156, 90, 156, 28) + floor(190),
  lineup: ['ana', 'leo', 'mei', 'sam'].map((w, i) => P(w, 28 + i * 40, 178, .78)).join('') + R(178, 72, 18, 108, 3, '#a8662f') + L([[14, 186], [186, 186]], RED, 6),
  listen: em('ear', 14, 40, 124) + [0, 1, 2].map(i => `<path d="M${136 + i * 16} ${78 - i * 10}q${12 + i * 4} ${24 + i * 10} 0 ${48 + i * 20}" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`).join(''),
  look: em('eyes'), write: em('page-facing-up', 6, 50, 130) + em('writing-hand', 74, 62, 116),
  reading: P('ana', 100, 194, 1.35, { arms: UP.hold }) + `<path d="M100 98q-18 -12 -42 -6v40q24 -6 42 6q18 -12 42 -6V92q-24 -6 -42 6z" fill="${BLUE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + L([[100, 98], [100, 138]], INK, 3) + floor(194),
  openbook: em('open-book', 25, 40, 150) + arrow(76, 32, 30, 32) + arrow(124, 32, 170, 32),
  closebook: bookShape(100, 100, BLUE, 1.3) + arrow(14, 100, 48, 100) + arrow(186, 100, 152, 100),
  writename: R(26, 40, 148, 104, 6, '#fff', `stroke="${INK}" stroke-width="4"`) + L([[42, 116], [158, 116]], BLUE, 3) + T(82, 108, 44, 'Ana') + em('pencil', 112, 66, 84),
  lookboard: R(80, 24, 108, 78, 6, '#2e6b4f', 'stroke="#a8662f" stroke-width="6"') + T(134, 74, 34, '1 + 1', '#fff') + P('sam', 44, 186, 1.05, { arms: UP.point }) + em('eyes', 74, 116, 60) + floor(),
  // 4 Numbers
  ...Object.fromEntries('one two three four five six seven eight nine ten'.split(' ').map((w, i) => [w, count(i + 1)])),
  onebackpack: P('leo', 50, 186, 1.05, { arms: UP.give }) + em('backpack', 90, 72, 100) + floor(),
  threepencils: objs('pencil', 3, 62, 70), fiveapples: objs('red-apple', 3, 60, 36) + objs('red-apple', 2, 60, 104),
  twobooks: bookShape(40, 100, BLUE, .8) + bookShape(100, 100, BLUE, .8) + em('pencil', 134, 68, 62),
  // 5 Colors
  ...Object.fromEntries(Object.entries({ red: '#e02b2b', blue: '#2563eb', yellow: '#ffd21f', green: '#2e9e44', black: '#1c1c1c', white: '#ffffff', orange: '#ff8a1f', purple: '#8238c7' }).map(([k, c]) => [k, crayon(c)])),
  orangeball: em('basketball'), yellowbus: em('bus'), greenfrog: em('frog'),
  bluebooks: bookShape(62, 104, '#2563eb', 1.15) + bookShape(142, 104, '#2563eb', 1.15),
  // 6 Family
  ...Object.fromEntries('mother father sister brother grandmother grandfather baby family'.split(' ').map(w => [w, family(w)])),
  mymother: P('ana', 66, 186, 1.2, { shirt: '#0f8b8d', arms: [[[-23, -64], [-22, -46]], [[24, -72], [40, -60]]] }) + P('sam', 136, 186, .82, { arms: [[[-28, -86], [-34, -96]], [[23, -64], [22, -46]]] }) + floor(),
  hebrother: P('ana', 54, 186, .95, { shirt: '#7b4bc4', arms: UP.point }) + P('sam', 142, 186, .95, { shirt: '#f4a300', arms: UP.wave }) + floor(),
  shesister: P('sam', 54, 186, .95, { shirt: '#f4a300', arms: UP.point }) + P('ana', 142, 186, .95, { shirt: '#7b4bc4', arms: UP.wave }) + floor(),
  lovefamily: P('sam', 40, 186, .95, { shirt: '#2f6fde' }) + P('ana', 160, 186, .92, { shirt: '#0f8b8d' }) + P('ana', 82, 186, .66, { shirt: '#7b4bc4' }) + P('sam', 120, 186, .66, { shirt: '#f4a300' }) + em('red-heart', 68, 14, 64) + floor(),
  // 7 Body and feelings
  eye: em('eye'), ear: em('ear'), hand: em('raised-hand'), foot: em('foot'), happy: em('smiling-face-with-smiling-eyes'), sad: em('crying-face'), sick: em('face-with-thermometer'), tired: em('yawning-face'),
  iamsick: R(16, 140, 168, 28, 8, '#a8662f') + R(20, 116, 160, 34, 10, '#bfe0f5') + R(18, 92, 48, 34, 10, '#fff', `stroke="${INK}" stroke-width="2"`) + em('face-with-thermometer', 14, 52, 72) + L([[24, 168], [24, 186]], '#a8662f', 9) + L([[176, 168], [176, 186]], '#a8662f', 9),
  foothurts: P('leo', 82, 186, 1.2, { sad: true, arms: [[[-23, -64], [-22, -46]], [[24, -58], [22, -40]]] }) + `<circle cx="94" cy="182" r="19" fill="none" stroke="${RED}" stroke-width="5"/>` + L([[122, 160], [138, 146]], RED, 6) + L([[128, 176], [150, 172]], RED, 6),
  helpme: P('mei', 62, 186, 1.1, { sad: true, arms: UP.high }) + [[118, 172, RED], [150, 172, BLUE], [134, 152, '#f4a300']].map(([x, y, c]) => R(x - 26, y - 9, 58, 18, 4, c)).join('') + T(150, 92, 74, '?', RED) + floor(),
  wehappy: ['ana', 'leo', 'mei'].map((w, i) => P(w, 38 + i * 62, 186, 1, { arms: UP.open })).join('') + em('smiling-face-with-smiling-eyes', 76, 2, 48) + floor(),
  // 8 Food
  apple: em('red-apple'), banana: em('banana'), milk: '', water: glass('#4aa8ee'), bread: em('bread'), rice: em('cooked-rice'), chicken: em('poultry-leg'), pizza: em('pizza'),
  likepizza: P('sam', 50, 186, 1.05, { arms: UP.give }) + em('pizza', 92, 84, 92) + em('red-heart', 112, 16, 56) + floor(),
  wantwater: P('ana', 48, 186, 1.05) + bubble(92, 14, 96, 104, 'M100 114l-22 14 40 -12') + G(90, 16, .5, glass('#4aa8ee')) + floor(),
  notmilk: P('leo', 48, 186, 1.05, { sad: true }) + em('glass-of-milk', 92, 58, 100) + `<circle cx="142" cy="108" r="50" fill="none" stroke="${RED}" stroke-width="9"/>` + L([[107, 73], [177, 143]], RED, 9) + floor(),
  wantapple: P('tea', 46, 186, 1.05, { arms: UP.give }) + P('sam', 158, 186, .85, { arms: UP.open }) + em('red-apple', 84, 88, 42) + T(106, 72, 60, '?', RED) + floor(),
  // 9 Places and signs
  bathroom: em('restroom'), nurse: em('health-worker'), library: R(20, 22, 160, 156, 6, '#a8662f') + [0, 1, 2].map(r => R(28, 30 + r * 50, 144, 42, 2, '#5f3714') + Array.from({ length: 9 }, (_, i) => R(31 + i * 15.5, 36 + r * 50 + (i * 7 + r * 3) % 8, 13, 36 - (i * 7 + r * 3) % 8, 1, [RED, BLUE, '#f4a300', '#2e9e44', '#7b4bc4', '#fff'][(i * 5 + r * 2) % 6])).join('')).join(''),
  cafeteria: R(14, 58, 172, 104, 16, '#8fa3b8') + R(22, 66, 156, 88, 12, '#c4d1de') + em('pizza', 28, 76, 64) + em('red-apple', 92, 94, 46) + em('glass-of-milk', 132, 74, 48),
  gym: em('basketball', 72, 92, 84) + R(48, 14, 104, 58, 5, '#fff', `stroke="${INK}" stroke-width="5"`) + L([[74, 76], [126, 76]], '#ff6a00', 8) + L([[78, 78], [86, 104], [114, 104], [122, 78]], '#9aa3b2', 3),
  bus: em('bus'), exit: R(14, 44, 172, 112, 10, RED) + R(116, 58, 54, 84, 3, '#fff') + G(74, 144, .62, C(6, -120, 14, '#fff') + L([[2, -98], [-6, -52]], '#fff', 18) + L([[2, -94], [26, -82], [42, -92]], '#fff', 10) + L([[2, -94], [-24, -86], [-32, -66]], '#fff', 10) + L([[-6, -52], [18, -36], [14, -6]], '#fff', 12) + L([[-6, -52], [-14, -26], [-42, -20]], '#fff', 12)) ,
  stop: `<path d="M65 14h70l51 51v70l-51 51H65l-51 -51V65z" fill="${RED}" stroke="#fff" stroke-width="6"/>` + G(100, 158, 1, R(-31, -62, 62, 62, 14, '#fff') + [-24, -8, 8, 24].map((x, i) => L([[x, -55], [x, -100 + [10, 0, 0, 8][i]]], '#fff', 13)).join('') + L([[-28, -22], [-47, -48]], '#fff', 13)),
  gobathroom: P('sam', 44, 186, 1.02, { arms: UP.high }) + bubble(86, 22, 104, 92, 'M96 110l-20 14 40 -11') + em('restroom', 99, 29, 78) + floor(),
  wherelibrary: P('ana', 44, 186, 1.05, { arms: UP.open }) + em('books', 98, 88, 92) + T(140, 78, 72, '?', RED) + floor(),
  gonurse: P('leo', 36, 186, .95, { sad: true }) + arrow(66, 110, 108, 110) + em('health-worker', 104, 72, 96) + floor(),
  bushere: em('bus', 62, 62, 130) + P('mei', 34, 186, .9, { arms: UP.point }) + floor(),
  // 10 Weather and nature
  sun: em('sun'), rain: em('cloud-with-rain'), snow: em('snowflake'), cloud: em('cloud'), tree: em('deciduous-tree'), flower: em('tulip'), hot: em('hot-face'), cold: em('cold-face'),
  itiscold: em('snowflake', 6, 10, 48) + em('snowflake', 142, 24, 48) + P('mei', 98, 186, 1.2, { arms: UP.hold, shirt: '#3b82c4' }) + R(76, 72, 44, 13, 6, RED) + L([[110, 80], [114, 104]], RED, 11) + L([[14, 188], [186, 188]], '#cfe6f5', 12),
  sunsky: R(0, 0, 200, 200, 0, '#8fd0f5') + em('sun', 62, 14, 86) + em('cloud', 4, 70, 56) + em('cloud', 138, 84, 52) + R(0, 158, 200, 42, 0, '#74b85c'),
  bigtree: em('deciduous-tree', 44, 4, 180) + P('leo', 36, 186, .5, { arms: UP.point }) + floor(),
  littleflower: P('ana', 62, 186, 1.2, { arms: UP.point }) + em('tulip', 130, 138, 48) + floor(),
};
pics.milk = em('glass-of-milk');

// Pictures for mix.mjs, made from the same parts
const see = (who, thing) => P(who, 46, 186, 1.05, { arms: UP.point }) + thing + floor();
const mine = (who, thing) => P(who, 58, 186, 1.1, { arms: UP.give }) + thing + floor();
const want = (who, thing) => P(who, 48, 186, 1.05) + bubble(92, 14, 96, 104, 'M100 114l-22 14 40 -12') + thing + floor();
const like = (who, thing) => P(who, 50, 186, 1.05, { arms: UP.give }) + thing + em('red-heart', 112, 16, 56) + floor();
const goTo = (who, thing) => P(who, 36, 186, .95) + arrow(66, 110, 100, 110) + thing + floor();
const where = (who, thing) => P(who, 44, 186, 1.05, { arms: UP.open }) + thing + T(140, 74, 68, '?', RED) + floor();
const small = (name, x, y, s) => G(x, y, s / 200, pics[name]);
const books = (n, c) => [[[100, 100, 1.5]], [[58, 100, 1], [142, 100, 1]], [[56, 56, .9], [144, 56, .9], [100, 146, .9]], [[56, 54, .9], [144, 54, .9], [56, 146, .9], [144, 146, .9]]][n - 1].map(([x, y, s]) => bookShape(x, y, c, s)).join('');
const rows = (name, n, per, s, y) => Array.from({ length: Math.ceil(n / per) }, (_, r) => { const k = Math.min(per, n - r * per); return Array.from({ length: k }, (_, i) => em(name, 100 + (i - k / 2) * s, y + r * s * 1.05, s)).join(''); }).join('');
const cross = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${RED}" stroke-width="9"/>` + L([[x - r * .7, y - r * .7], [x + r * .7, y + r * .7]], RED, 9);
Object.assign(pics, {
  seechair: see('leo', em('chair', 98, 84, 98)), seebook: see('ana', bookShape(140, 96, RED, 1)), seeruler: see('sam', em('straight-ruler', 96, 44, 94)),
  mypencil: mine('sam', em('pencil', 104, 74, 78)), mycomputer: mine('mei', em('laptop', 98, 74, 94)),
  myteacher: R(84, 14, 104, 66, 6, '#2e6b4f', 'stroke="#a8662f" stroke-width="6"') + P('tea', 140, 186, 1.1, { arms: UP.wave }) + P('leo', 46, 186, .85, { arms: UP.point }) + floor(),
  lookcomputer: P('ana', 44, 186, 1.05, { arms: UP.point }) + em('laptop', 98, 84, 96) + em('eyes', 114, 22, 58) + floor(),
  lookbook: P('leo', 44, 186, 1.05, { arms: UP.point }) + bookShape(142, 124, BLUE, .95) + em('eyes', 114, 14, 58) + floor(),
  listenteacher: P('tea', 50, 186, 1.15, { arms: UP.point }) + em('ear', 112, 60, 80) + [0, 1].map(i => `<path d="M${100 + i * 12} ${74 - i * 8}q8 ${14 + i * 8} 0 ${28 + i * 16}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`).join('') + floor(),
  twochairs: rows('chair', 2, 2, 92, 54), fourbooks: books(4, BLUE), sixpencils: rows('pencil', 6, 3, 60, 36), eightapples: rows('red-apple', 8, 4, 47, 50),
  books1red: books(1, '#e02b2b'), books3red: books(3, '#e02b2b'), books1blue: books(1, '#2563eb'), books4blue: books(4, '#2563eb'), books2yellow: books(2, '#ffd21f'), books3black: books(3, '#1c1c1c'),
  myfather: P('sam', 66, 186, 1.25, { shirt: '#2f6fde', arms: [[[-23, -64], [-22, -46]], [[24, -72], [40, -60]]] }) + P('ana', 138, 186, .82, { shirt: '#7b4bc4', arms: UP.waveL }) + floor(),
  mygrandmother: P('ana', 66, 186, 1.12, { hair: '#dcdcdc', shirt: '#b5527a', arms: [[[-23, -64], [-22, -46]], [[24, -72], [40, -60]]] }) + P('sam', 134, 186, .82, { shirt: '#f4a300', arms: UP.waveL }) + floor(),
  lovegrandfather: P('sam', 62, 186, 1.15, { hair: '#dcdcdc', shirt: '#6b705c' }) + P('ana', 134, 186, .82, { shirt: '#7b4bc4' }) + em('red-heart', 84, 6, 52) + floor(),
  iamhappy: want('ana', em('smiling-face-with-smiling-eyes', 100, 26, 80)), iamsad: want('leo', em('crying-face', 100, 26, 80)), iamtired: want('mei', em('yawning-face', 100, 26, 80)),
  handhurts: P('sam', 82, 186, 1.2, { sad: true }) + `<circle cx="109" cy="131" r="17" fill="none" stroke="${RED}" stroke-width="5"/>` + L([[136, 116], [152, 104]], RED, 6) + L([[138, 134], [160, 134]], RED, 6) + floor(),
  wantmilk: want('sam', em('glass-of-milk', 102, 28, 76)), wantbread: want('mei', em('bread', 102, 28, 76)), wantrice: want('leo', em('cooked-rice', 102, 28, 76)),
  likechicken: like('ana', em('poultry-leg', 94, 88, 86)), likeapples: like('mei', em('red-apple', 90, 100, 50) + em('red-apple', 138, 100, 50)),
  notrice: P('mei', 48, 186, 1.05, { sad: true }) + em('cooked-rice', 94, 60, 96) + cross(142, 108, 50) + floor(),
  golibrary: goTo('ana', small('library', 104, 72, 92)), gogym: goTo('sam', small('gym', 100, 62, 98)), gocafeteria: goTo('mei', small('cafeteria', 100, 62, 98)),
  wherebus: where('leo', em('bus', 96, 90, 96)), wherebathroom: where('mei', em('restroom', 104, 92, 80)),
  itishot: em('sun', 118, 6, 76) + P('leo', 72, 186, 1.2, { arms: UP.open }) + em('droplet', 96, 30, 24) + em('droplet', 24, 40, 24) + floor(),
  littletree: P('ana', 62, 186, 1.2, { arms: UP.point }) + em('deciduous-tree', 124, 128, 58) + floor(),
  bigflower: em('tulip', 50, 22, 164) + P('sam', 36, 186, .5, { arms: UP.point }) + floor(),
  bigcloud: em('cloud', 40, 0, 160) + P('mei', 36, 186, .6, { arms: UP.point }) + floor(),
});

// For the other levels, so that everyone looks the same everywhere
export { L, C, R, T, G, P, UP, SIT, INK, RED, BLUE, arrow, bubble, floor, seat, bookShape, glass, small, rows, cross };
