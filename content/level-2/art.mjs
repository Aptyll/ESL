// Pictures for Level 2, made with Level 1's helpers so that both levels look the same.
import { readFileSync } from 'node:fs';
import { pics as one, em, person, extend, L, C, R, T, G, P, UP, INK, RED, BLUE, arrow, bubble, floor, bookShape, glass, rows, cross } from '../level-1/art.mjs';
const load = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
extend({ icons: load('./icons.json').icons, glyphs: load('./letters.json').glyphs });
const WOOD = '#a8662f', TOP = '#c98242', LEAF = '#3fa34d', SOIL = '#7a4a2a';

// Parts
const mini = (body, x, y, s) => G(x, y, s / 200, body);
const ring = (x, y, r, c = '#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
const steps = (a, b) => mini(a, 0, 48, 90) + arrow(91, 96, 111, 96) + mini(b, 110, 48, 90);
const clock = (x, y, r, h) => {
  const a = h * Math.PI / 6;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/>` + [12, 3, 6, 9].map(n => T(x + Math.sin(n * Math.PI / 6) * r * .72, y - Math.cos(n * Math.PI / 6) * r * .72 + r * .13, r * .38, n)).join('')
    + L([[x, y], [x, y - r * .5]], INK, 3) + L([[x, y], [x + Math.sin(a) * r * .42, y - Math.cos(a) * r * .42]].map(p => p.map(n => +n.toFixed(1))), RED, 5) + C(x, y, 3, INK);
};
const table = (x, y, w = 110, h = 62) => L([[x - w / 2 + 10, y - h], [x - w / 2 + 10, y]], WOOD, 9) + L([[x + w / 2 - 10, y - h], [x + w / 2 - 10, y]], WOOD, 9) + R(x - w / 2, y - h - 6, w, 13, 5, TOP);
// A bed from the side, high enough for something to hide under it
const bed = (x, y, w = 160, blanket = '#8ecae6') => L([[x - w / 2 + 5, y - 74], [x - w / 2 + 5, y]], WOOD, 10) + L([[x + w / 2 - 5, y - 50], [x + w / 2 - 5, y]], WOOD, 10) + R(x - w / 2 + 5, y - 46, w - 10, 11, 3, TOP) + R(x - w / 2 + 10, y - 62, w - 20, 17, 7, blanket) + R(x - w / 2 + 11, y - 72, 38, 17, 8, '#fff', `stroke="${INK}" stroke-width="2"`);
const night = R(0, 0, 200, 200, 12, '#cfd3f2');
const wake = (who, more = '') => em('sun', 112, 4, 62) + P(who, 58, 172, 1, { arms: UP.open, legs: [[[-8, -30], [-9, -20]], [[8, -30], [9, -20]]] }) + bed(100, 186) + more;
const sleep = (who, more = '') => night + em('crescent-moon', 8, 8, 46) + bed(100, 186) + G(48, 118, 1, C(0, 0, 21, { ana: '#c98d62', leo: '#8d5a3b' }[who]) + `<path d="M-21 0q0 -25 21 -25t21 25q-10 -12 -21 -11t-21 11z" fill="#2c1b18"/>` + L([[-11, 3], [-4, 3]], INK, 2.5) + L([[4, 3], [11, 3]], INK, 2.5) + `<path d="M-5 11q5 4 10 0" fill="none" stroke="${INK}" stroke-width="2.500"/>`) + R(28, 126, 152, 18, 9, '#8ecae6') + em('zzz', 72, 72, 38) + more;
const meal = (who, food, more = '') => who.map((w, i) => P(w, 100 + (i - (who.length - 1) / 2) * 74, 176, 1.1, { arms: UP.hold })).join('') + table(100, 188, 176, 58) + who.map((_, i) => em(food, 100 + (i - (who.length - 1) / 2) * 74 - 24, 90, 48)).join('') + more;
const dressing = who => P(who, 52, 186, 1.15, { arms: UP.open }) + em('t-shirt', 104, 16, 80) + em('jeans', 106, 98, 78) + floor();
const toSchool = who => P(who, 40, 186, .95, { arms: UP.wave }) + em('backpack', 4, 92, 34) + arrow(74, 150, 100, 150) + em('school', 92, 36, 106) + floor();
const homework = who => P(who, 84, 178, 1.15, { arms: UP.hold }) + table(100, 188, 180, 62) + R(62, 102, 46, 22, 3, '#fff', `stroke="${INK}" stroke-width="2.500"`) + L([[70, 109], [98, 109]], BLUE, 2.5) + L([[70, 116], [92, 116]], BLUE, 2.5) + em('pencil', 98, 84, 38) + em('books', 140, 80, 44) + em('house', 144, 2, 54);
const breakfast = em('sun', 8, 2, 44), moon = em('crescent-moon', 8, 4, 40);
const sandwich = (x, y, s) => em('sandwich', x, y, s);
const board = (x, y, w, h, t, size) => R(x, y, w, h, 6, '#2e6b4f', `stroke="${WOOD}" stroke-width="6"`) + T(x + w / 2, y + h / 2 + size * .3, size, t, '#fff');
const mathB = (x, y, s) => G(x, y, s / 100, board(4, 14, 92, 72, '2 + 3', 30));
const lunchB = (x, y, s) => G(x, y, s / 100, R(2, 44, 96, 46, 12, '#8fa3b8') + em('sandwich', 0, 14, 58) + em('red-apple', 54, 24, 42));
const artB = (x, y, s) => em('artist-palette', x, y, s), musicB = (x, y, s) => em('musical-notes', x, y, s), scienceB = (x, y, s) => em('microscope', x, y, s);
const card = (x, y, s, thing) => R(x, y, s, s, 12, '#fff', `stroke="${INK}" stroke-width="3"`) + thing(x + 7, y + 7, s - 14);
const schedule = (a, b) => card(6, 10, 80, a) + arrow(91, 50, 111, 50) + card(114, 10, 80, b) + P('ana', 100, 192, .72, { arms: UP.open }) + floor(192);
const fear = (who, animal) => P(who, 46, 186, 1.1, { sad: true, arms: [[[-26, -88], [-26, -112]], [[26, -88], [26, -112]]] }) + em(animal, 92, 84, 104) + em('fearful-face', 82, 8, 54) + floor();
// Someone in the middle of a movement
const runner = (who, x, y, s, o, flip) => P(who, x, y, s, { arms: [[[-26, -72], [-14, -58]], [[26, -72], [34, -88]]], legs: [[[-18, -28], [-38, -24]], [[22, -30], [18, -4]]], toe: 6, ...o }, flip);
const kicker = (who, x, y, s, flip) => P(who, x, y, s, { arms: UP.open, legs: [[[-9, -22], [-10, -2]], [[26, -36], [44, -26]]], toe: 6 }, flip);
const thrower = (who, x, y, s, flip) => P(who, x, y, s, { arms: [[[-26, -72], [-36, -84]], [[24, -100], [40, -112]]] }, flip);
const ball = (x, y, s) => em('soccer-ball', x - s / 2, y - s / 2, s);
const jumper = who => `<ellipse cx="96" cy="186" rx="36" ry="6" fill="#d9cdb8"/>` + P(who, 96, 160, 1.1, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]], legs: [[[-22, -36], [-20, -16]], [[22, -36], [20, -16]]] }) + arrow(162, 140, 162, 70);
// Clothes on a person: a coat to the knees, a cap
const wearing = (who, x, y, s, { coat, hat, ...o }) => G(x, y, s, person(who, { ...o, ...(coat && { shirt: coat }) }) + (coat ? R(-19, -66, 38, 38, 6, coat) + L([[0, -88], [0, -32]], 'rgba(0,0,0,.35)', 2.5) + [-76, -62, -48].map(q => C(5, q, 2.2, '#fff')).join('') : '')
  + (hat ? `<path d="M-18 -117q0 -20 18 -20t18 20z" fill="${hat}" stroke="${INK}" stroke-width="1.500"/>` + R(-20, -120, 48, 6, 3, hat, `stroke="${INK}" stroke-width="1.500"`) : ''));
const rainDrops = [[20, 70], [54, 96], [150, 88], [178, 62], [172, 128], [24, 132]].map(([x, y]) => em('droplet', x - 9, y - 9, 18)).join('');
const kitchen = R(0, 0, 200, 200, 10, '#fdf1d8') + R(8, 40, 52, 146, 6, '#dfe7ee', `stroke="${INK}" stroke-width="3"`) + L([[8, 92], [60, 92]], INK, 3) + L([[50, 58], [50, 80]], INK, 4) + L([[50, 102], [50, 128]], INK, 4)
  + R(66, 112, 126, 74, 4, TOP) + R(62, 104, 134, 11, 3, '#8c97a5') + R(74, 122, 46, 58, 4, '#4a4e69') + R(80, 134, 34, 30, 3, '#f4a300') + em('pot-of-food', 70, 58, 54) + R(136, 122, 48, 58, 4, WOOD) + C(178, 150, 3, INK) + R(130, 22, 58, 44, 4, '#bfe6fb', `stroke="${WOOD}" stroke-width="5"`) + em('red-apple', 146, 78, 28) + floor(188);
const bedroom = R(0, 0, 200, 200, 10, '#e9e4fb') + R(110, 16, 70, 56, 4, '#2b3a67', `stroke="${WOOD}" stroke-width="5"`) + em('crescent-moon', 126, 24, 36) + bed(82, 186, 150) + R(162, 134, 34, 52, 4, TOP) + C(179, 158, 3, INK) + L([[179, 134], [179, 112]], INK, 4) + `<path d="M166 114l7 -24h12l7 24z" fill="#ffd43b" stroke="${INK}" stroke-width="2"/>` + em('teddy-bear', 86, 84, 42) + floor(188);
const box = (x, y, s) => R(x, y, s, s, 6, '#c98242', `stroke="${INK}" stroke-width="3"`) + R(x + s * .4, y, s * .2, s, 0, 'rgba(255,255,255,.45)');
// A plant with its foot at (x, y)
const leafShape = (x, y, s, flip) => G(x, y, s, `<path d="M0 0q8 -26 40 -22q-4 26 -40 22z" fill="${LEAF}" stroke="#2b7a38" stroke-width="2"/><path d="M4 -2L30 -16" stroke="#2b7a38" stroke-width="2"/>`, flip);
const bloom = (x, y, s, c = RED) => G(x, y, s, [0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-11" r="9" fill="${c}" transform="rotate(${a})"/>`).join('') + C(0, 0, 7, '#ffd43b'));
const stemLine = (x, y, h) => L([[x, y], [x, y - h]], LEAF, 7);
const ground = y => R(0, y, 200, 200 - y, 0, SOIL) + [[20, 14], [58, 30], [96, 12], [140, 28], [178, 14], [36, 44], [120, 46], [166, 48]].filter(([, d]) => y + d < 196).map(([x, d]) => C(x, y + d, 3, '#a9764f')).join('');
const rootLines = (x, y, s = 1) => [[[0, 0], [0, 26], [-4, 50]], [[0, 6], [-20, 24], [-34, 42]], [[0, 6], [20, 24], [34, 42]], [[0, 18], [-12, 38], [-16, 54]], [[0, 18], [12, 38], [18, 54]]].map(p => L(p.map(([a, b]) => [x + a * s, y + b * s]), '#f2d6a8', 5)).join('');
const plantTop = (x, y, h, n) => stemLine(x, y, h) + Array.from({ length: n }, (_, i) => leafShape(x, y - h * .25 - (i >> 1) * h * .34, 1.1, i % 2)).join('');
const seedShape = (x, y, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 -22q18 18 14 30q-6 14 -14 14t-14 -14q-4 -12 14 -30z" fill="#a5682a" stroke="${INK}" stroke-width="2.500"/><path d="M-5 -4q-4 8 -1 14" fill="none" stroke="#e3b27a" stroke-width="3" stroke-linecap="round"/></g>`;
const sky = R(0, 0, 200, 200, 0, '#d8f0fb');
// Money and the store
const bill = (x, y, s, n = '1') => G(x, y, s, R(-44, -22, 88, 44, 5, '#9bd3a0', `stroke="#2b6e3a" stroke-width="4"`) + C(0, 0, 15, '#d9f2db') + T(0, 9, 26, '$', '#2b6e3a') + T(-31, 7, n.length > 1 ? 15 : 18, n, '#2b6e3a') + T(31, 7, n.length > 1 ? 15 : 18, n, '#2b6e3a'));
const coin = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc72c" stroke="#a8731a" stroke-width="3"/>` + T(x, y + r * .42, r * 1.2, '$', '#a8731a');
const tag = (x, y, t, s = 1) => G(x, y, s, `<path d="M-40 -20h64l18 20l-18 20h-64z" fill="#fff" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/>` + C(28, 0, 4, INK) + T(-10, 11, 32, t, RED));
const shop = (x, y, s) => G(x, y, s, R(-46, -58, 92, 78, 3, '#fdf1d8', `stroke="${INK}" stroke-width="3"`) + R(-8, -24, 26, 44, 2, WOOD) + R(-40, -24, 28, 26, 2, '#bfe6fb', `stroke="${INK}" stroke-width="2"`) + R(22, -24, 20, 26, 2, '#bfe6fb', `stroke="${INK}" stroke-width="2"`)
  + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${-51 + i * 17} -60h17v22q-8.500 9 -17 0z" fill="${i % 2 ? '#fff' : RED}" stroke="${INK}" stroke-width="2"/>`).join('') + em('red-apple', -37, -24, 20) + em('carrot', 23, -22, 18) + R(-34, -84, 68, 24, 5, BLUE) + T(0, -66, 19, 'STORE', '#fff'));
const river = R(0, 0, 200, 200, 0, '#d8f0fb') + R(0, 104, 200, 96, 0, '#5bb5e8') + [[24, 130], [150, 124], [92, 184], [170, 176], [20, 172]].map(([x, y]) => `<path d="M${x - 12} ${y}q6 -7 12 0t12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('') + R(0, 98, 200, 10, 0, '#74b85c');
const rock = (x, y, s = 1) => G(x, y, s, `<path d="M-50 0q4 -30 30 -32q30 -8 52 8q18 8 18 24z" fill="#9aa3b2" stroke="${INK}" stroke-width="3"/>`);
const okay = (x, y, s = 40) => em('check-mark-button', x, y, s), nope = (x, y, s = 40) => em('cross-mark', x, y, s);
const line2 = L([[100, 14], [100, 186]], '#d9cdb8', 4);
const goalNet = (x, y, s) => em('goal-net', x, y, s);

const driver = (x, y, s) => G(x, y, s, person('sam', { shirt: '#2b3a67', arms: UP.wave }) + `<path d="M-18 -117q0 -18 18 -18t18 18z" fill="#2b3a67"/>` + R(-20, -120, 40, 6, 3, INK));

export const pics = {
  // 1 My day
  wakeup: wake('ana'), getdressed: dressing('ana'), eatbreakfast: meal(['ana'], 'cooking', breakfast), gotoschool: toSchool('ana'), homework: homework('ana'), eatdinner: meal(['ana', 'sam'], 'spaghetti', moon), gotobed: sleep('ana'),
  brushteeth: em('beaming-face-with-smiling-eyes', 8, 40, 130) + em('toothbrush', 88, 56, 96) + em('sparkles', 138, 8, 50),
  wakeseven: wake('sam', clock(162, 100, 30, 7)), dinnersix: meal(['ana', 'sam'], 'spaghetti', clock(173, 30, 25, 6)),
  leo1: wake('leo'), leo2: dressing('leo'), leo3: meal(['leo'], 'cooking', breakfast), leo4: P('leo', 30, 186, .85, { arms: UP.wave }) + em('bus', 50, 104, 84) + arrow(136, 62, 158, 62) + em('school', 118, 76, 80) + floor(),
  bedeight: sleep('ana', clock(150, 44, 38, 8)), bednine: sleep('ana', clock(150, 44, 38, 9)), dinnereight: meal(['ana'], 'spaghetti', clock(163, 40, 35, 8)),
  // 2 My classes
  math: board(16, 36, 168, 116, '2 + 3 = 5', 40), science: em('microscope', 6, 28, 120) + em('test-tube', 108, 66, 86), history: em('classical-building', 10, 14, 120) + em('scroll', 94, 92, 96), artclass: em('artist-palette', 6, 12, 130) + em('paintbrush', 98, 84, 96), music: em('musical-notes', 8, 6, 96) + em('guitar', 70, 60, 128),
  pe: em('person-cartwheeling', 4, 40, 126) + em('basketball', 124, 14, 62) + em('volleyball', 124, 122, 62) + floor(), lunch: lunchB(10, 10, 180), recess: em('playground-slide', 52, 20, 144) + runner('leo', 40, 186, .8) + floor(),
  firstmath: R(30, 8, 140, 184, 10, '#fff', `stroke="${INK}" stroke-width="4"`) + R(36, 14, 128, 58, 8, '#ffe58a') + T(58, 54, 34, '1', RED) + mathB(84, 14, 62) + T(58, 110, 30, '2') + em('microscope', 94, 78, 46) + T(58, 170, 30, '3') + em('musical-notes', 94, 136, 46),
  maphistory: em('world-map', 44, -4, 150) + P('leo', 42, 190, .85, { arms: UP.high }) + P('mei', 146, 190, .7, { arms: UP.point }, true) + floor(190),
  artafterlunch: card(6, 10, 80, lunchB) + arrow(91, 50, 111, 50) + card(114, 10, 80, artB) + P('sam', 100, 192, .72, { arms: [[[-23, -64], [-22, -46]], [[24, -90], [40, -112]]] }) + floor(192),
  playrecess: em('playground-slide', 92, 24, 104) + jumperSmall('ana', 34) + P('sam', 84, 186, .8, { arms: UP.open }) + ball(118, 176, 26) + floor(),
  mei1: em('school', 78, 48, 118) + P('mei', 44, 186, 1.05, { arms: UP.open }) + em('books', 4, 6, 46) + em('microscope', 56, 4, 42) + em('musical-notes', 102, 6, 40) + em('pencil', 150, 6, 40) + floor(),
  mei2: em('sunrise', 4, 6, 60) + mathB(74, 0, 62) + em('microscope', 138, 4, 56) + P('mei', 100, 188, .95, { arms: UP.open }) + floor(188),
  mei3: ['leo', 'mei', 'ana'].map((w, i) => P(w, 38 + i * 62, 172, .95, { arms: UP.hold })).join('') + table(100, 188, 190, 60) + [0, 1, 2].map(i => sandwich(18 + i * 62, 90, 40)).join(''),
  mei4: P('mei', 56, 186, 1.2, { arms: UP.hold }) + em('trumpet', 74, 78, 70) + em('musical-notes', 132, 10, 60) + floor(),
  likescienceloveart: em('microscope', 4, 20, 78) + em('thumbs-up', 24, 108, 44) + line2 + em('artist-palette', 114, 20, 78) + em('red-heart', 126, 104, 54),
  mathbeforelunch: schedule(mathB, lunchB), mathafterlunch: schedule(lunchB, mathB), musicbeforelunch: schedule(musicB, lunchB),
  // 3 How I feel
  hungry: P('sam', 50, 186, 1.15, { sad: true, arms: UP.hold }) + bubble(92, 12, 98, 98, 'M100 106l-20 16 40 -12') + em('hamburger', 104, 24, 74) + floor(),
  thirsty: em('sun', 4, 2, 46) + P('ana', 50, 186, 1.1, { sad: true }) + bubble(92, 12, 98, 98, 'M100 106l-20 16 40 -12') + G(100, 18, .42, glass('#4aa8ee')) + floor(),
  angry: em('angry-face'), scared: em('fearful-face'), surprised: em('astonished-face'), bored: em('unamused-face'), excited: em('star-struck'), worried: em('worried-face'),
  needwater: em('sun', 0, 0, 60) + P('leo', 56, 186, 1.2, { sad: true, arms: [[[-23, -64], [-22, -46]], [[28, -72], [44, -72]]] }) + G(98, 66, .5, glass('#4aa8ee')) + em('sweat-droplets', 74, 14, 34) + floor(),
  shescareddog: fear('ana', 'dog'), hescareddog: fear('leo', 'dog'), hescaredcat: fear('leo', 'cat'), shescaredcat: fear('ana', 'cat'),
  excitedparty: P('sam', 66, 186, 1.15, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + em('birthday-cake', 112, 104, 78) + em('balloon', 112, 12, 60) + em('party-popper', 156, 50, 42) + floor(),
  worriedtest: P('sam', 54, 186, 1.15, { sad: true, arms: UP.hold }) + R(104, 48, 82, 108, 5, '#fff', `stroke="${INK}" stroke-width="4"`) + T(145, 78, 24, 'TEST', RED) + [96, 114, 132].map(y => L([[116, y], [174, y]], '#9aa3b2', 4)).join('') + em('worried-face', 84, 2, 46) + floor(),
  ana1: em('school', 72, 38, 124) + P('ana', 44, 186, 1.05, { arms: UP.hold }) + em('backpack', 2, 92, 38) + T(84, 48, 46, '?', RED) + floor(),
  ana2: P('ana', 48, 186, 1.15, { sad: true, arms: UP.hold }) + em('worried-face', 66, 4, 50) + `<g opacity=".55">${P('leo', 124, 150, .6)}${P('sam', 152, 150, .6)}${P('tea', 180, 150, .6)}</g>` + floor(),
  ana3: P('ana', 34, 186, .95, { arms: UP.open }) + bubble(66, 10, 78, 44, 'M118 51l14 18 6 -20') + T(105, 42, 28, 'Sit!') + P('mei', 138, 172, 1, { arms: UP.waveL }) + table(140, 188, 104, 52) + sandwich(146, 98, 38),
  ana4: P('ana', 62, 186, 1.15, { arms: [[[-24, -104], [-28, -128]], [[24, -72], [34, -66]]] }) + P('mei', 138, 186, 1.15, { arms: [[[-24, -72], [-34, -66]], [[24, -104], [28, -128]]] }) + em('red-heart', 78, 4, 46) + floor(),
  sadsickdog: P('leo', 46, 186, 1.1, { sad: true }) + em('dog', 84, 74, 112) + em('adhesive-bandage', 128, 100, 34) + em('thermometer', 140, 20, 50) + em('crying-face', 78, 10, 46) + floor(),
  // 4 Move and play
  run: runner('sam', 100, 184, 1.35) + L([[14, 92], [44, 92]], '#9aa3b2', 5) + L([[8, 118], [36, 118]], '#9aa3b2', 5) + floor(), jump: jumper('ana'), kick: kicker('leo', 76, 186, 1.2) + ball(162, 146, 40) + floor(), throw: thrower('mei', 70, 186, 1.25) + em('basketball', 122, 12, 44) + `<path d="M146 66q30 10 38 50" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="8 8"/>` + floor(),
  swim: em('person-swimming', 14, 14, 172), dance: em('woman-dancing', 6, 26, 150) + em('musical-note', 134, 16, 56), sing: P('ana', 82, 188, 1.3, { arms: [[[-26, -68], [-38, -78]], [[26, -74], [14, -88]]] }) + em('microphone', 82, 62, 34) + em('musical-notes', 122, 12, 66) + floor(188), climb: em('person-climbing', 14, 14, 172),
  runbus: em('bus', 92, 70, 106) + runner('sam', 50, 186, 1.05) + floor(),
  throwtome: thrower('ana', 40, 186, 1) + em('basketball', 88, 28, 36) + `<path d="M86 60q18 -20 36 -6" fill="none" stroke="${RED}" stroke-width="0"/>` + arrow(122, 66, 140, 84) + P('leo', 164, 186, 1, { arms: [[[-28, -84], [-40, -92]], [[-10, -76], [-36, -80]]] }) + floor(),
  dancemusic: P('mei', 56, 186, 1.1, { arms: UP.high, legs: [[[-16, -24], [-24, -4]], [[10, -22], [10, -2]]] }) + P('leo', 144, 186, 1.1, { arms: UP.waveL, legs: [[[-10, -22], [-10, -2]], [[18, -26], [28, -10]]] }) + em('radio', 78, 134, 46) + em('musical-notes', 76, 8, 50) + floor(),
  climbtree: em('deciduous-tree', 18, -4, 190) + P('ana', 112, 176, .75, { arms: [[[-16, -100], [-14, -122]], [[16, -108], [14, -134]]], legs: [[[-20, -34], [-12, -18]], [[20, -24], [12, -4]]] }) + floor(),
  goal1: goalNet(120, 80, 76) + ['mei', 'sam', 'leo'].map((w, i) => P(w, 28 + i * 42, 186, .8, { arms: UP.open })).join('') + ball(72, 40, 44) + floor(),
  goal2: kicker('sam', 42, 186, 1) + ball(100, 160, 28) + arrow(118, 160, 136, 160) + P('mei', 168, 186, 1, { arms: UP.open }) + floor(),
  goal3: runner('mei', 86, 184, 1.3) + ball(140, 172, 34) + L([[8, 82], [38, 82]], '#9aa3b2', 5) + L([[4, 108], [30, 108]], '#9aa3b2', 5) + L([[8, 134], [32, 134]], '#9aa3b2', 5) + floor(),
  goal4: goalNet(76, 54, 124) + ball(140, 132, 36) + P('mei', 42, 186, 1.05, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + em('party-popper', 70, 6, 46) + floor(),
  swimnotdance: em('person-swimming', 4, 24, 88) + okay(28, 126, 42) + line2 + em('woman-dancing', 108, 24, 88) + nope(132, 126, 42),
  shethrows: thrower('ana', 60, 186, 1.25) + em('basketball', 112, 12, 42) + arrow(156, 44, 178, 66) + floor(), hethrows: thrower('leo', 60, 186, 1.25) + em('basketball', 112, 12, 42) + arrow(156, 44, 178, 66) + floor(), shekicks: kicker('ana', 66, 186, 1.25) + ball(150, 146, 42) + arrow(156, 110, 180, 88) + floor(),
  // 5 Clothes and weather
  shirt: em('t-shirt'), pants: em('jeans'), shoes: em('running-shoe', 4, 6, 108) + em('running-shoe', 76, 84, 108), hat: em('billed-cap'), coat: em('coat'), socks: em('socks'), gloves: em('gloves'), umbrella: em('umbrella'),
  smallshoes: em('foot', 4, 22, 128) + em('running-shoe', 134, 104, 48) + nope(136, 34, 42),
  blueshirtpants: P('sam', 100, 190, 1.4, { shirt: '#2563eb', pants: '#1c1c1c', arms: UP.open }) + floor(190),
  coatcold: em('snowflake', 4, 14, 50) + em('snowflake', 146, 6, 46) + em('snowflake', 152, 86, 34) + wearing('mei', 100, 186, 1.3, { coat: '#7b4bc4', arms: UP.hold }) + L([[14, 188], [186, 188]], '#cfe6f5', 12),
  takeumbrella: em('cloud-with-rain', 62, 0, 74) + P('tea', 48, 186, 1.1, { arms: UP.give }) + em('closed-umbrella', 76, 88, 58) + P('leo', 154, 186, .85, { arms: [[[-28, -76], [-40, -70]], [[23, -64], [22, -46]]] }) + floor(),
  rainy1: R(0, 0, 200, 200, 10, '#c9d6e3') + em('cloud-with-rain', 24, -8, 120) + em('house', 90, 92, 98) + rainDrops + floor(),
  rainy2: wearing('leo', 66, 186, 1.25, { coat: '#f4a300', arms: UP.hold }) + em('coat', 116, 14, 72) + em('running-shoe', 118, 108, 70) + okay(166, 66, 30) + okay(166, 154, 30) + floor(),
  rainy3: wearing('leo', 54, 186, 1.15, { coat: '#f4a300', sad: true, arms: UP.open }) + bubble(98, 12, 94, 96, 'M106 104l-18 16 36 -12') + `<g opacity=".5">${em('umbrella', 106, 24, 56)}</g>` + T(172, 84, 60, '?', RED) + floor(),
  rainy4: R(0, 0, 200, 200, 10, '#c9d6e3') + rainDrops + L([[98, 40], [98, 124]], INK, 5) + `<path d="M22 62q6 -52 76 -56q70 4 76 56q-12 -10 -25 0q-13 -10 -26 0q-13 -10 -25 0q-12 -10 -25 0q-13 -10 -26 0q-13 -10 -25 0z" fill="#7b4bc4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + wearing('ana', 74, 186, .9, { coat: '#e5484d', arms: [[[-23, -64], [-22, -46]], [[22, -70], [27, -76]]] }) + wearing('leo', 130, 186, .8, { coat: '#f4a300', arms: UP.open }) + floor(),
  coldgloves: em('cold-face', 4, 6, 56) + wearing('sam', 76, 186, 1.25, { coat: '#2f6fde', arms: UP.open }) + em('gloves', 126, 70, 68) + em('snowflake', 136, 10, 46) + L([[14, 188], [186, 188]], '#cfe6f5', 12),
  redcoatbluehat: wearing('sam', 100, 192, 1.38, { coat: '#e02b2b', hat: '#2563eb' }) + floor(192), bluecoatredhat: wearing('sam', 100, 192, 1.38, { coat: '#2563eb', hat: '#e02b2b' }) + floor(192), bluecoatbluehat: wearing('sam', 100, 192, 1.38, { coat: '#2563eb', hat: '#2563eb' }) + floor(192),
  // 6 At home
  kitchen, bedroom, bed: em('bed'), table: table(100, 170, 170, 92) + floor(172),
  on: em('soccer-ball', 72, 24, 56) + box(54, 80, 92) + arrow(28, 20, 58, 40) + floor(176), under: table(100, 176, 160, 104) + em('soccer-ball', 72, 118, 56) + floor(178), nextto: box(16, 80, 92) + em('soccer-ball', 124, 116, 58) + arrow(152, 66, 152, 104) + floor(176), behind: em('soccer-ball', 92, 30, 84) + box(34, 74, 102) + floor(180),
  motherkitchen: kitchen + P('ana', 124, 192, 1.1, { shirt: '#0f8b8d', arms: UP.wave }), backpackbed: bed(100, 186, 180) + em('backpack', 82, 42, 86) + floor(190),
  dogbehind: em('dog', 56, 62, 118) + em('chair', 14, 54, 132) + floor(), ballnextto: table(74, 184, 124, 96) + em('soccer-ball', 142, 130, 54) + floor(),
  lost1: P('mei', 52, 186, 1.15, { sad: true, arms: UP.open }) + bubble(94, 12, 98, 100, 'M102 108l-18 16 38 -12') + bookShape(130, 62, RED, .8) + T(172, 84, 50, '?', RED) + floor(),
  lost2: bed(122, 186, 150) + P('mei', 32, 190, .9, { arms: [[[-14, -70], [0, -56]], [[28, -70], [38, -52]]] }) + em('eyes', 90, 140, 50) + arrow(66, 92, 86, 132) + floor(190),
  lost3: kitchen + P('mei', 128, 192, 1, { arms: UP.point }, true) + em('eyes', 72, 6, 46), lost4: bookShape(134, 60, RED, .8) + em('backpack', 82, 66, 114) + P('mei', 44, 186, 1.05, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + floor(),
  catondogunder: G(0, 0, 1, bed(100, 188, 186)) + em('cat', 86, 58, 72) + em('dog', 68, 142, 46) + floor(190),
  catontable: table(100, 184, 160, 88) + em('cat', 58, 14, 82) + floor(), catundertable: table(100, 184, 170, 108) + em('cat', 62, 100, 80) + floor(), catonbed: bed(100, 186, 180) + em('cat', 78, 46, 82) + floor(190),
  // 7 People in my town
  doctor: em('woman-health-worker') , firefighter: em('firefighter'), police: em('police-officer'), farmer: em('farmer'), cook: em('cook'), builder: em('construction-worker'), mechanic: em('mechanic'),
  busdriver: em('bus', 74, 60, 124) + driver(50, 186, 1.2) + floor(),
  doctorhelps: bed(118, 188, 150) + em('face-with-thermometer', 44, 84, 46) + R(84, 122, 96, 16, 8, '#8ecae6') + em('woman-health-worker', 92, 12, 104) + em('red-heart', 24, 20, 44),
  farmergrows: em('farmer', 4, 4, 116) + em('ear-of-corn', 112, 14, 74) + ground(152) + em('carrot', 18, 112, 58) + em('tomato', 78, 112, 54) + em('leafy-green', 134, 104, 60),
  drivertakes: driver(28, 186, .95) + em('bus', 50, 104, 84) + arrow(130, 62, 154, 62) + em('school', 118, 76, 80) + floor(),
  mechanicfixes: em('mechanic', 2, 12, 112) + em('automobile', 82, 82, 114) + em('wrench', 126, 26, 58) + floor(),
  rescue1: em('deciduous-tree', 4, 0, 192) + em('cat', 72, 46, 62) + floor(192), rescue2: em('deciduous-tree', -60, -40, 320) + em('cat', 42, 46, 112) + em('fearful-face', 134, 14, 56) + arrow(168, 88, 168, 140) + cross(168, 114, 25),
  rescue3: P('ana', 52, 186, 1.15, { arms: [[[-23, -64], [-22, -46]], [[28, -84], [18, -106]]] }) + em('mobile-phone', 60, 44, 32) + bubble(100, 12, 92, 96, 'M108 104l-22 6 36 -12') + em('firefighter', 108, 22, 76) + floor(),
  rescue4: em('deciduous-tree', 50, -6, 160) + L([[52, 188], [88, 84]], WOOD, 6) + L([[80, 190], [116, 92]], WOOD, 6) + [0, 1, 2, 3, 4].map(i => L([[56 + i * 7, 172 - i * 20], [87 + i * 7, 172 - i * 20]], TOP, 5)).join('') + wearing('ana', 72, 148, .85, { coat: RED, hat: RED, arms: [[[-23, -64], [-22, -46]], [[28, -84], [44, -88]]] }) + em('cat', 112, 44, 60) + em('red-heart', 6, 10, 38) + floor(192),
  cookschool: em('cook', 0, 34, 112) + em('school', 96, 60, 102) + floor(178),
  cookbigfish: em('cook', 0, 28, 104) + em('fish', 86, 58, 114), cooklittlefish: em('cook', 0, 28, 104) + em('fish', 124, 104, 38), farmerbigfish: em('farmer', 0, 28, 104) + em('fish', 86, 58, 114),
  // 8 Animals
  dog: em('dog'), cat: em('cat'), fish: em('fish'), bird: em('bird'), cow: em('cow'), horse: em('horse'), turtle: em('turtle'), alligator: em('crocodile'),
  birdfly: sky + em('cloud', 4, 104, 66) + em('cloud', 136, 20, 56) + G(100, 96, 1, `<path d="M-10 -4Q-44 -56 -84 -40Q-64 -6 -22 14z" fill="#3c91d8" stroke="${INK}" stroke-width="3"/><path d="M10 -4Q30 -64 74 -58Q62 -14 24 14z" fill="#3c91d8" stroke="${INK}" stroke-width="3"/><path d="M-26 26l-34 18l8 -26z" fill="#2a6fae" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="12" rx="36" ry="22" fill="#5bb0f0" stroke="${INK}" stroke-width="3"/>` + `<circle cx="38" cy="0" r="17" fill="#5bb0f0" stroke="${INK}" stroke-width="3"/><path d="M53 -4l18 6l-18 7z" fill="#f4a300" stroke="${INK}" stroke-width="2"/>` + C(43, -3, 3, INK)),
  fishwater: R(0, 0, 200, 200, 0, '#8fd0f5') + R(0, 36, 200, 164, 0, '#3f9fdc') + `<path d="M0 38q12 -12 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0" fill="none" stroke="#fff" stroke-width="5"/>` + em('fish', 18, 60, 84) + em('fish', 104, 104, 78) + em('tropical-fish', 112, 48, 50) + em('bubbles', 26, 142, 40),
  horsedog: em('horse', 2, 10, 140) + em('dog', 142, 100, 52) + floor(154), turtleshell: em('turtle', 12, 44, 160) + arrow(150, 24, 116, 62),
  river1: river + rock(100, 154, 1.35) + em('turtle', 66, 48, 72), river2: river + rock(146, 146, .95) + em('turtle', 122, 66, 50) + em('crocodile', 0, 104, 96) + arrow(82, 98, 106, 98), river3: river + rock(60, 146, 1) + `<path d="M76 84q34 -40 62 0" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="9 8"/>` + em('turtle', 110, 72, 62) + em('sweat-droplets', 124, 132, 48) + em('fearful-face', 146, 20, 46), river4: river + em('turtle', 28, 112, 86) + arrow(122, 156, 150, 156) + em('smiling-face-with-smiling-eyes', 46, 48, 50) + em('hut', 126, 40, 66),
  fishnotwalk: R(4, 24, 90, 90, 12, '#8fd0f5') + em('fish', 12, 32, 74) + okay(28, 128, 42) + line2 + em('fish', 116, 18, 70) + L([[140, 82], [134, 108], [146, 110]], INK, 6) + L([[158, 82], [164, 108], [176, 110]], INK, 6) + nope(134, 128, 42),
  dogbigcat: em('dog', 0, 28, 136) + em('cat', 138, 104, 58) + floor(166), catbigdog: em('cat', 0, 28, 136) + em('dog', 138, 104, 58) + floor(166), cowbigcat: em('cow', 0, 28, 136) + em('cat', 138, 104, 58) + floor(166),
  // 9 How plants grow
  seed: seedShape(58, 80, 1.7, -20) + seedShape(136, 70, 1.7, 15) + seedShape(102, 142, 1.7, 5), soil: `<path d="M8 176q16 -84 92 -92q76 8 92 92z" fill="${SOIL}" stroke="${INK}" stroke-width="3"/>` + [[54, 140], [88, 112], [120, 146], [150, 134], [84, 160], [114, 116], [34, 164], [164, 162]].map(([x, y]) => C(x, y, 4.5, '#a9764f')).join(''),
  roots: `<g opacity=".4">${plantTop(100, 92, 74, 2)}</g>` + G(100, 88, 1.6, L([[0, 0], [0, 30], [-4, 58]], WOOD, 6) + L([[0, 6], [-24, 26], [-38, 46]], WOOD, 5) + L([[0, 6], [24, 26], [38, 46]], WOOD, 5) + L([[0, 20], [-14, 42], [-18, 60]], WOOD, 4) + L([[0, 20], [14, 42], [18, 60]], WOOD, 4)) + arrow(178, 64, 148, 108) + L([[20, 90], [180, 90]], SOIL, 4),
  stem: `<g opacity=".35">${leafShape(100, 130, 1.3) + leafShape(100, 104, 1.3, true) + bloom(100, 40, 1.5, '#ff9fc0')}</g>` + L([[100, 184], [100, 60]], LEAF, 14) + arrow(22, 150, 78, 150),
  leaf: `<g transform="translate(24 176)"><path d="M0 0Q-6 -124 152 -148Q146 10 30 -8z" fill="${LEAF}" stroke="#2b7a38" stroke-width="4"/><path d="M-10 12L112 -108M40 -36l2 -44M40 -36l46 -4M72 -68l0 -40M72 -68l42 -6" stroke="#2b7a38" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
  fruit: em('banana', 6, 8, 92) + em('grapes', 102, 6, 92) + em('tangerine', 10, 102, 88) + em('strawberry', 104, 102, 88),
  sunlight: sky + em('sun', -14, -14, 110) + [[92, 60, 122, 92], [76, 84, 96, 122], [100, 34, 146, 56]].map(([a, b, c, d]) => L([[a, b], [c, d]], '#f4a300', 7)).join('') + ground(170) + plantTop(146, 172, 60, 4),
  grow: ground(160) + plantTop(28, 162, 22, 0) + leafShape(28, 142, .5) + leafShape(28, 142, .5, true) + G(80, 162, .7, plantTop(0, 0, 76, 2)) + plantTop(152, 162, 112, 4) + bloom(152, 46, 1.2, '#ff9fc0') + arrow(20, 88, 92, 44),
  seedsoil: sky + ground(76) + `<ellipse cx="100" cy="132" rx="34" ry="36" fill="#5c3519"/>` + seedShape(100, 132, 1.3), rootsunder: sky + ground(94) + plantTop(100, 96, 72, 4) + rootLines(100, 94, 1.4) + arrow(26, 116, 56, 136),
  plantneeds: plantTop(100, 186, 90, 4) + em('sun', 2, 2, 78) + T(100, 56, 44, '+') + G(122, 0, .42, glass('#4aa8ee')) + ground(182), fruittree: em('deciduous-tree', 0, 0, 176) + [[56, 44], [92, 28], [120, 56], [76, 76], [106, 88]].map(([x, y]) => em('red-apple', x - 12, y - 12, 26)).join('') + P('leo', 160, 188, .85, { arms: [[[-26, -84], [-22, -100]], [[23, -64], [22, -46]]] }) + em('red-apple', 126, 88, 22) + floor(188),
  plant1: sky + ground(120) + P('sam', 50, 124, .85, { arms: UP.give }) + `<ellipse cx="132" cy="136" rx="30" ry="22" fill="#5c3519"/>` + seedShape(132, 78, .9) + arrow(132, 102, 132, 134), plant2: sky + ground(150) + P('sam', 48, 154, 1, { arms: UP.give }) + `<path d="M84 72h36v30h-36zM120 82l24 -14" fill="#2f6fde" stroke="#2f6fde" stroke-width="7" stroke-linejoin="round"/>` + [[150, 82], [142, 98], [156, 104], [148, 122]].map(([x, y]) => em('droplet', x - 8, y - 8, 18)).join(''),
  plant3: sky + ground(140) + P('sam', 48, 144, .95, { arms: UP.open }) + G(136, 142, 1, stemLine(0, 0, 34) + leafShape(0, -30, .8) + leafShape(0, -30, .8, true)), plant4: sky + ground(158) + P('sam', 44, 162, 1, { arms: UP.open }) + plantTop(136, 160, 92, 4) + bloom(136, 56, 1.9),
  growbecause: sky + ground(160) + plantTop(104, 162, 104, 4) + bloom(104, 48, 1.3, '#ff9fc0') + em('sun', 0, 0, 66) + em('droplet', 156, 46, 34) + em('droplet', 162, 86, 28) + arrow(178, 150, 178, 124),
  twoleaves: ground(170) + plantTop(100, 172, 120, 2), fourleaves: ground(170) + plantTop(100, 172, 120, 4), fourflowers: ground(170) + L([[100, 172], [100, 52]], LEAF, 7) + L([[100, 140], [50, 96]], LEAF, 6) + L([[100, 140], [150, 96]], LEAF, 6) + L([[100, 110], [100, 40]], LEAF, 6) + L([[100, 100], [136, 40]], LEAF, 6) + [[50, 90], [150, 94], [92, 38], [140, 36]].map(([x, y]) => bloom(x, y, 1.1, '#ff9fc0')).join(''),
  // 10 At the store
  store: shop(100, 154, 1.7), dollar: bill(100, 100, 1.95), coins: [[66, 70, 38], [136, 82, 38], [98, 138, 38]].map(a => coin(...a)).join(''), buy: P('mei', 44, 186, 1.05, { arms: UP.point }) + bill(118, 84, .55) + arrow(92, 126, 116, 126) + em('shopping-cart', 108, 98, 88) + floor(),
  eggs: em('egg', 0, 60, 92) + em('egg', 56, 20, 92) + em('egg', 108, 68, 92), cheese: em('cheese-wedge'), carrots: em('carrot', 0, 8, 120) + em('carrot', 72, 72, 120), tomato: em('tomato'),
  buybread: P('ana', 40, 186, 1, { arms: UP.give }) + bill(90, 104, .4) + shop(142, 170, .8) + em('bread', 112, 10, 74) + floor(), morecoins: P('ana', 50, 130, .9) + P('sam', 150, 130, .9) + [0, 1, 2, 3, 4, 5].map(i => coin(20 + (i % 3) * 30, 150 + (i / 3 | 0) * 28, 13)).join('') + [0, 1].map(i => coin(136 + i * 30, 150, 13)).join('') + L([[100, 20], [100, 188]], '#d9cdb8', 4),
  muchcheese: em('cheese-wedge', 14, 8, 130) + tag(132, 156, '$ ?', 1.25), eggsthree: em('egg', 8, 20, 70) + em('egg', 62, 8, 70) + em('egg', 112, 24, 70) + tag(104, 146, '$3', 1.45),
  soup1: shop(136, 170, 1.02) + P('ana', 34, 186, .98, { shirt: '#0f8b8d' }) + P('sam', 74, 186, .75, { arms: UP.wave }) + floor(), soup2: em('shopping-cart', 34, 58, 134) + em('carrot', 58, 22, 58) + em('carrot', 88, 14, 58) + em('tomato', 116, 34, 50) + em('tomato', 82, 48, 44),
  soup3: P('ana', 48, 186, 1.1, { shirt: '#0f8b8d', arms: UP.point }) + bill(140, 58, 1, '5') + em('shopping-bags', 108, 102, 84) + floor(), soup4: ['ana', 'sam'].map((w, i) => P(w, 44 + i * 112, 176, i ? .85 : 1.05, { shirt: i ? '#7b4bc4' : '#0f8b8d', arms: UP.hold })).join('') + table(100, 188, 184, 54) + em('steaming-bowl', 64, 64, 72) + em('house', 78, 2, 48),
  onlyonedollar: P('leo', 46, 186, 1.1, { sad: true, arms: UP.give }) + bill(88, 118, .45) + em('cheese-wedge', 106, 10, 82) + tag(152, 114, '$4', .9) + floor(),
  cheesetwo: em('cheese-wedge', 36, 0, 118) + tag(104, 156, '$2', 1.45), cheesefour: em('cheese-wedge', 36, 0, 118) + tag(104, 156, '$4', 1.45), tomatotwo: em('tomato', 40, 0, 116) + tag(104, 156, '$2', 1.45),
};
function jumperSmall(who, x) { return P(who, x, 164, .75, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]], legs: [[[-22, -36], [-20, -16]], [[22, -36], [20, -16]]] }); }
const swimmer = P('mei', 100, 186, 1.05, { arms: [[[-30, -86], [-46, -86]], [[30, -86], [46, -86]]] });
Object.assign(pics, {
  teethafter: steps(pics.eatbreakfast, pics.brushteeth), homeworkbefore: steps(pics.homework, pics.eatdinner), eatthenschool: steps(pics.eatbreakfast, pics.gotoschool),
  actstandsit: steps(one.standup, one.sitdown), actraisewrite: steps(one.raisehand, one.writename), acthappysad: steps(one.happy, one.sad), actstandjump: steps(one.standup, pics.jump),
  actshirtshoes: steps(em('eyes', 60, -4, 80) + em('t-shirt', 40, 70, 124), em('eyes', 60, -4, 80) + em('running-shoe', 40, 74, 124)),
  acthandtable: steps(table(100, 186, 170, 90) + em('palm-down-hand', 48, 8, 100), table(100, 186, 180, 120) + em('palm-up-hand', 48, 82, 100)),
  acthellobye: steps(one.hello, one.goodbye), actfishbird: steps(swimmer + em('fish', 64, -14, 72), P('leo', 100, 186, 1.05, { arms: [[[-30, -96], [-48, -112]], [[30, -96], [48, -112]]] }) + em('bird', 68, -12, 64)),
  actseedgrow: steps(P('ana', 100, 186, .7) + seedShape(100, 50, 1), P('ana', 100, 190, 1.35, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] })), actfivetwo: steps(em('hand-with-fingers-splayed'), em('victory-hand')),
});

// Pictures for older.mjs
const parked = (x, y, s, c) => G(x, y, s, `<path d="M-52 -16q2 -16 18 -18l14 -22h34l20 22q18 2 18 18v10h-104z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-28 -35l10 -14h12v14zM0 -49h11l13 14h-24z" fill="#cfeafd" stroke="${INK}" stroke-width="2"/>` + [-28, 30].map(a => C(a, -6, 11, INK) + C(a, -6, 5, '#c4d1de')).join(''));
const page = (x, y, title, c = RED) => R(x, y, 82, 108, 5, '#fff', `stroke="${INK}" stroke-width="4"`) + T(x + 41, y + 34, 26, title, c) + [54, 72, 90].map(d => L([[x + 12, y + d], [x + 70, y + d]], '#9aa3b2', 4)).join('');
const testing = (who, face, sad) => P(who, 54, 186, 1.15, { sad, arms: UP.hold }) + page(106, 66, 'TEST') + em(face, 98, 4, 56) + floor();
const slacks = (x, y, s) => G(x, y, s, `<path d="M-24 -50h48l8 100h-24l-8 -66l-8 66h-24z" fill="#1c1c1c" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
const shoe = (x, y, s) => G(x, y, s, `<path d="M-30 12v-28h20q8 14 30 16q12 2 12 12z" fill="#1c1c1c"/>` + R(-32, 12, 66, 7, 2, '#6b7280'));
const shirtShape = (x, y, s) => G(x, y, s, `<path d="M-20 -44l-34 18l12 26l14 -7v52h56v-52l14 7l12 -26l-34 -18q-20 16 -40 0z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` + L([[0, -34], [0, 44]], '#9aa3b2', 3));
const omar = (x, y, s, o) => P('leo', x, y, s, { shirt: '#0f8b8d', ...o }), rosa = (x, y, s, o) => P('ana', x, y, s, { shirt: '#7b4bc4', ...o });
const door = (x, y, t) => R(x, y - 104, 62, 104, 4, TOP, `stroke="${INK}" stroke-width="3"`) + C(x + 52, y - 48, 4, INK) + R(x + 12, y - 92, 38, 28, 4, '#fff', `stroke="${INK}" stroke-width="2"`) + T(x + 31, y - 70, 22, t);
const road = R(0, 158, 200, 42, 0, '#6b7280') + [10, 60, 110, 160].map(x => R(x, 176, 28, 6, 2, '#ffd43b')).join('');
const bills = (n, x, y, s) => Array.from({ length: n }, (_, i) => bill(x + (i % 2) * 90 * s, y + (i >> 1) * 48 * s, s)).join('');
const bee = (x, y, s) => em('honeybee', x, y, s), field = sky + ground(166);
const pot = (x, y) => `<path d="M${x - 26} ${y - 36}h52l-8 36h-36z" fill="#c9653a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
const potted = (x, y, h, n) => plantTop(x, y - 34, h, n) + pot(x, y);
const job = who => P(who, 36, 186, .95, { arms: UP.wave }) + arrow(66, 60, 92, 60) + shop(142, 170, .98) + floor();
Object.assign(pics, {
  shower: R(28, 14, 144, 172, 10, '#dff1fb', `stroke="${INK}" stroke-width="3"`) + L([[150, 40], [150, 22], [98, 22], [98, 38]], '#8c97a5', 7) + R(76, 36, 44, 12, 5, '#8c97a5') + G(100, 246, 1.15, C(0, -111, 17, '#e2ac7f') + `<path d="M-17 -112q0 -20 17 -20t17 20q-8 -10 -17 -9t-17 9z" fill="#5a3620"/>` + C(-6, -110, 2.2, INK) + C(6, -110, 2.2, INK) + `<path d="M-6 -105q6 7 12 0" fill="none" stroke="${INK}" stroke-width="2"/>`) + [[80, 62], [100, 58], [120, 62], [72, 86], [128, 86]].map(([x, y]) => em('droplet', x - 8, y - 4, 16)).join('') + R(36, 140, 128, 42, 4, '#8ecae6') + em('soap', 122, 92, 40),
  catchbus: runner('ana', 42, 186, 1) + em('bus', 78, 78, 116) + floor(180), cookdinner: P('ana', 60, 186, 1.15, { arms: UP.point }) + R(100, 128, 92, 56, 4, '#4a4e69') + R(96, 122, 100, 9, 3, '#8c97a5') + em('pot-of-food', 108, 62, 74) + floor(), gotowork: job('leo'),
  english: board(12, 26, 176, 100, 'A B C', 46) + em('open-book', 56, 116, 88), needenglish: board(92, 20, 98, 66, 'A B C', 26) + P('mei', 52, 186, 1.15, { sad: true, arms: UP.high }) + T(144, 160, 76, '?', RED) + floor(),
  proud: P('ana', 100, 190, 1.35, { arms: [[[-24, -104], [-28, -128]], [[26, -76], [34, -88]]] }) + em('trophy', 130, 34, 64) + floor(190), excitedgame: P('ana', 60, 186, 1.15, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + em('star-struck', 102, 6, 56) + em('basketball', 108, 100, 80) + floor(), proudwork: P('leo', 54, 186, 1.15, { arms: UP.point }) + page(108, 62, 'A+', LEAF) + em('trophy', 104, 4, 50) + floor(),
  tiredwork: night + em('crescent-moon', 146, 4, 44) + shop(142, 178, .8) + P('leo', 50, 186, 1.15, { sad: true }) + em('yawning-face', 76, 14, 54) + floor(),
  kim1: P('mei', 54, 186, 1.15, { sad: true, arms: UP.hold }) + page(106, 66, 'TEST') + em('worried-face', 76, 2, 54) + mathB(142, 8, 50) + floor(), kim2: ['mei', 'sam'].map((w, i) => P(w, 60 + i * 80, 176, 1.1, { arms: UP.hold })).join('') + table(100, 188, 180, 58) + em('open-book', 72, 84, 56),
  kim3: board(100, 14, 90, 56, '2 + 3', 26) + P('mei', 78, 176, 1.15, { arms: UP.hold }) + table(90, 188, 160, 58) + R(74, 102, 50, 24, 3, '#fff', `stroke="${INK}" stroke-width="2.500"`) + em('pencil', 104, 82, 40), kim4: P('mei', 54, 186, 1.15, { arms: [[[-24, -104], [-28, -128]], [[24, -72], [40, -72]]] }) + page(106, 66, 'A', LEAF) + em('party-popper', 92, 4, 52) + floor(),
  shehappytest: testing('ana', 'smiling-face-with-smiling-eyes'), shesadtest: testing('ana', 'crying-face', true), hesadtest: testing('leo', 'crying-face', true),
  luis1: P('sam', 40, 186, .95, { arms: UP.wave }) + em('backpack', 4, 92, 34) + arrow(74, 150, 100, 150) + em('school', 92, 36, 106) + floor(), luis2: shop(140, 172, 1) + P('sam', 48, 186, 1.1, { arms: UP.wave, pants: '#1c1c1c' }) + em('shopping-cart', 76, 126, 56) + floor(),
  luis3: P('sam', 46, 186, 1.05, { arms: UP.point }) + P('ana', 156, 186, 1, { arms: UP.point }, true) + R(74, 134, 54, 50, 4, '#4a4e69') + R(70, 127, 62, 9, 3, '#8c97a5') + em('pot-of-food', 72, 74, 58) + floor(), luis4: P('sam', 74, 178, 1.15, { arms: UP.hold }) + table(100, 188, 180, 62) + R(52, 102, 46, 22, 3, '#fff', `stroke="${INK}" stroke-width="2.500"`) + em('pencil', 88, 84, 38) + em('books', 142, 84, 42) + clock(158, 40, 34, 9),
  rosa1: rosa(42, 186, 1.05, { arms: UP.point }) + R(96, 20, 94, 146, 8, '#fff', `stroke="${INK}" stroke-width="4"`) + em('microscope', 122, 28, 40) + mathB(120, 72, 44) + em('musical-notes', 122, 120, 40) + floor(), rosa2: rosa(46, 186, 1.05, { arms: UP.open }) + door(116, 184, '12') + em('microscope', 72, 10, 58) + floor(),
  rosa3: rosa(100, 186, 1.05, { sad: true, arms: UP.open }) + door(4, 184, '10') + door(134, 184, '14') + T(140, 62, 54, '?', RED) + floor(), rosa4: rosa(44, 186, 1, { arms: UP.open }) + P('leo', 96, 186, 1, { arms: UP.point }) + door(134, 184, '12') + em('smiling-face-with-smiling-eyes', 22, 4, 40) + floor(),
  lift: em('person-lifting-weights', 14, 14, 172), liftbox: P('ana', 100, 188, 1.15, { arms: [[[-26, -98], [-24, -130]], [[26, -98], [24, -130]]] }) + R(64, 0, 72, 40, 5, '#c98242', `stroke="${INK}" stroke-width="3"`) + R(92, 0, 16, 40, 0, 'rgba(255,255,255,.45)') + floor(188),
  omar1: shop(142, 170, .98) + omar(44, 186, 1.1, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + floor(), omar2: slacks(62, 92, 1.45) + shoe(148, 82, 1.1) + shoe(150, 132, 1.1), omar3: omar(46, 186, 1.1, { arms: UP.point }) + shirtShape(140, 70, 1) + bill(136, 156, .75) + floor(), omar4: R(0, 0, 200, 200, 10, '#cdebee') + P('leo', 68, 188, 1.3, { shirt: '#ffffff', pants: '#1c1c1c', arms: UP.wave }) + shop(154, 178, .7) + okay(124, 24, 56) + floor(188),
  phone1: rosa(52, 186, 1.15, { sad: true, arms: UP.open }) + bubble(94, 12, 98, 100, 'M102 108l-18 16 38 -12') + em('mobile-phone', 98, 26, 70) + T(172, 84, 50, '?', RED) + floor(), phone2: bed(122, 186, 150) + rosa(32, 190, .9, { arms: [[[-14, -70], [0, -56]], [[28, -70], [38, -52]]] }) + em('eyes', 90, 140, 50) + arrow(66, 92, 86, 132) + floor(190),
  phone3: kitchen + P('ana', 128, 192, 1, { shirt: '#7b4bc4', arms: UP.point }, true) + em('eyes', 72, 6, 46), phone4: em('coat', 74, 40, 126) + em('mobile-phone', 112, 98, 48) + rosa(42, 186, 1.05, { arms: [[[-24, -104], [-28, -128]], [[24, -104], [28, -128]]] }) + floor(),
  cashier: P('mei', 62, 180, 1.15, { shirt: '#2b6e3a', arms: UP.point }) + R(8, 126, 184, 60, 4, TOP) + R(4, 118, 192, 11, 3, WOOD) + R(118, 82, 58, 36, 4, '#4a4e69') + R(126, 62, 42, 24, 3, '#d9f2db', `stroke="${INK}" stroke-width="3"`) + T(147, 81, 18, '$5') + em('bread', 22, 88, 36), buildermakes: em('construction-worker', 2, 26, 110) + em('house', 92, 62, 104) + em('hammer', 122, 8, 56) + floor(168),
  car1: sky + road + parked(120, 178, 1.05, '#e02b2b') + omar(38, 184, 1, { sad: true, arms: UP.open }) + T(128, 92, 60, '!', RED), car2: omar(52, 186, 1.15, { arms: [[[-23, -64], [-22, -46]], [[28, -84], [18, -106]]] }) + em('mobile-phone', 60, 44, 32) + bubble(100, 12, 92, 96, 'M108 104l-22 6 36 -12') + em('mechanic', 108, 22, 76) + floor(),
  car3: parked(130, 184, 1.1, '#e02b2b') + em('mechanic', 0, 76, 90) + em('wrench', 74, 74, 46) + clock(154, 42, 34, 1) + floor(186), car4: sky + road + em('house', 138, 82, 60) + parked(72, 182, 1.05, '#e02b2b') + arrow(26, 66, 96, 66) + em('smiling-face-with-smiling-eyes', 52, 82, 40),
  mechanicred: em('mechanic', 0, 24, 100) + parked(134, 160, 1.1, '#e02b2b') + floor(170), mechanicblue: em('mechanic', 0, 24, 100) + parked(134, 160, 1.1, '#2563eb') + floor(170), doctorblue: em('woman-health-worker', 0, 24, 100) + parked(134, 160, 1.1, '#2563eb') + floor(170),
  snake: em('snake'), deer: em('deer'), bear: em('bear'), bee: em('honeybee'), beehoney: bee(4, 22, 92) + arrow(92, 100, 112, 112) + em('honey-pot', 100, 80, 96), bearwinter: night + em('snowflake', 10, 10, 44) + em('snowflake', 146, 24, 40) + `<path d="M10 188q6 -110 90 -112q84 2 90 112z" fill="#7d8796"/><path d="M40 188q4 -78 60 -80q56 2 60 80z" fill="#2b2f45"/>` + em('bear', 58, 104, 84) + em('zzz', 126, 84, 38) + L([[8, 190], [192, 190]], '#fff', 12),
  bee1: field + stemLine(142, 170, 74) + leafShape(142, 144, .9) + bloom(142, 88, 1.8) + bee(8, 20, 66) + arrow(76, 66, 104, 82), bee2: field + stemLine(100, 170, 60) + bloom(100, 106, 2.6) + bee(62, 20, 76), bee3: field + [[34, 104, RED], [104, 116, '#ff9fc0'], [170, 98, '#c9a7f5']].map(([x, y, c]) => stemLine(x, 170, 166 - y) + bloom(x, y, 1.4, c)).join('') + bee(70, 14, 58) + arrow(128, 50, 158, 72) + `<path d="M36 82q10 -32 34 -36" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="8 8"/>`,
  bee4: field + stemLine(100, 170, 100) + leafShape(100, 140, 1.2) + leafShape(100, 140, 1.2, true) + leafShape(100, 104, 1.2) + leafShape(100, 104, 1.2, true) + [[60, 88], [118, 84], [84, 48], [40, 118], [138, 118]].map(([x, y]) => em('strawberry', x - 10, y - 8, 42)).join('') + bee(148, 6, 48),
  bearsnake: em('bear', -6, 14, 146) + em('snake', 136, 100, 62) + floor(166), beardeer: em('bear', -6, 14, 146) + em('deer', 132, 92, 68) + floor(166), deersnake: em('deer', -6, 14, 146) + em('snake', 136, 100, 62) + floor(166),
  exp1: P('mei', 36, 186, 1, { arms: UP.open }) + table(130, 186, 128, 56) + G(104, 124, .62, potted(0, 0, 50, 2)) + G(162, 124, .62, potted(0, 0, 50, 2)) + floor(), exp2: sky + em('sun', 4, 0, 78) + table(120, 188, 140, 52) + potted(120, 130, 40, 2) + floor(190), exp3: R(0, 0, 200, 200, 0, '#3a3f5c') + R(120, 20, 60, 70, 4, '#23263a', `stroke="${INK}" stroke-width="5"`) + table(90, 188, 140, 52) + potted(90, 130, 40, 2) + floor(190),
  exp4: R(0, 0, 104, 200, 0, '#d8f0fb') + R(104, 0, 96, 200, 0, '#3a3f5c') + em('sun', 0, 0, 52) + potted(54, 186, 104, 4) + bloom(54, 44, 1.1, '#ff9fc0') + potted(152, 186, 22, 2),
  ten1: P('sam', 46, 186, 1.1, { arms: UP.point }) + bill(138, 92, 1.1, '10') + floor(), ten2: shop(148, 170, .88) + P('sam', 44, 186, 1.1, { arms: UP.give }) + sandwich(74, 92, 52) + floor(), ten3: em('sandwich', 6, 10, 100) + em('glass-of-milk', 104, 16, 84) + tag(104, 156, '$6', 1.45), ten4: P('sam', 40, 186, 1.05, { arms: UP.point }) + bills(4, 98, 76, .7) + T(130, 172, 44, '4', RED) + floor(),
});
Object.assign(pics, {
  showerbefore: steps(pics.shower, pics.eatbreakfast), workafter: steps(em('school', 10, 10, 180), pics.gotowork), schoolthenwork: steps(pics.gotoschool, pics.gotowork),
  actopenwrite: steps(one.openbook, one.writename), actboardteacher: steps(one.lookboard, one.teacher), actstandraise: steps(one.standup, one.raisehand), actopenread: steps(one.openbook, one.reading),
});
