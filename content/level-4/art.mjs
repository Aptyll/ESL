// Pictures for Level 4, made with the Level 1 drawing helpers. Objects come from icons.json
// (Microsoft Fluent Emoji, MIT, see ../level-1/LICENSE-fluent-emoji.txt). The letters are those of Level 3.
import { readFileSync } from 'node:fs';
import { L, C, R, T, P, UP, INK, RED, BLUE, arrow, bubble, floor, extend, em } from '../level-1/art.mjs';
const json = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
extend({ icons: json('./icons.json').icons, glyphs: json('../level-3/letters.json').glyphs });

const GREEN = '#2a9d6f', GOLD = '#f4a300', GRAY = '#8a94a6', SKY = '#cdebee', SAND = '#f2dca6', SEA = '#2f8fc4', WOOD = '#a8662f', SOIL = '#8a5a3a', STONE = '#9aa3b2', NIGHT = '#24304f';
const DOWN = [[-23, -64], [-22, -46]], DOWNR = [[23, -64], [22, -46]];
const tick = (x, y, s = 50) => em('check-mark-button', x, y, s);
const cross = (x, y, s = 50) => em('cross-mark', x, y, s);
const say = (x, y, w, h, inside, left = true) => bubble(x, y, w, h, left ? `M${x + 22} ${y + h - 1}l-4 20 24 -20` : `M${x + w - 22} ${y + h - 1}l4 20 -24 -20`) + inside;
const pair = (a, b, more = '', who = ['ana', 'leo']) => P(who[0], 52, 188, .85, a) + P(who[1], 148, 188, .85, b) + more + floor(188);
const page = (x, y, w, h, inside = '') => R(x, y, w, h, 6, '#fff', `stroke="${INK}" stroke-width="4"`) + inside;
const lines = (x, y, w, n, gap = 16) => Array.from({ length: n }, (_, i) => L([[x, y + i * gap], [x + (i === n - 1 ? w * .6 : w), y + i * gap]], GRAY, 5)).join('');
const row = (name, n, y, s, x = 100, gap = s + 4) => Array.from({ length: n }, (_, i) => em(name, x + (i - n / 2) * gap + (gap - s) / 2, y, s)).join('');
const night = more => R(0, 0, 200, 200, 20, NIGHT) + em('crescent-moon', 140, 14, 44) + em('star', 24, 22, 20) + em('star', 92, 14, 14) + more;
const card = (x, y, w, h, c, more = '') => R(x, y, w, h, 12, c, `stroke="${GRAY}" stroke-width="4"`) + more;
const strip = (l, r) => card(6, 40, 88, 112, '#fff') + card(106, 40, 88, 112, '#fff') + l + r + arrow(70, 176, 132, 176);
const under = more => R(0, 0, 200, 200, 20, SKY) + R(0, 66, 200, 134, 0, SOIL) + R(0, 60, 200, 14, 0, GREEN) + more;
const faded = (o, body) => `<g opacity="${o}">${body}</g>`;
const ring = (x, y, r, c = RED) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="6"/>`;
const pie = (n, on, x = 100, y = 100, r = 74) => C(x, y, r, '#fff1c9') + Array.from({ length: n }, (_, i) => {
  const p = k => [x + r * Math.sin(k / n * 2 * Math.PI), y - r * Math.cos(k / n * 2 * Math.PI)].map(v => +v.toFixed(1));
  return i < on ? `<path d="M${x} ${y}L${p(i)}A${r} ${r} 0 0 1 ${p(i + 1)}z" fill="${GOLD}"/>` : '';
}).join('') + Array.from({ length: n }, (_, i) => L([[x, y], [x + r * Math.sin(i / n * 2 * Math.PI), y - r * Math.cos(i / n * 2 * Math.PI)]], INK, 4)).join('') + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="5"/>`;
const clock = (x, y, r, h, m) => {
  const at = (a, k) => [x + r * k * Math.sin(a), y - r * k * Math.cos(a)];
  return C(x, y, r, '#fff') + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="6"/>` + L([[x, y], at((h + m / 60) / 6 * Math.PI, .5)], INK, 7) + L([[x, y], at(m / 30 * Math.PI, .75)], RED, 5);
};
const map = (x, y, w, h, more = '') => R(x, y, w, h, 8, '#e4f2d5', `stroke="${INK}" stroke-width="4"`) + more;
const pin = (x, y, s = 40) => em('round-pushpin', x - s / 2, y - s, s);
const music = (x, y, s = 44) => em('musical-notes', x, y, s);
const drop = (x, y, s = 40) => em('droplet', x, y, s);
const layers = (x, y, w, cs, h) => cs.map((c, i) => R(x, y + i * h, w, h + 1, 0, c)).join('');
const icicles = (ys = 0) => [[30, 60], [66, 96], [104, 50], [140, 84], [172, 44]].map(([x, h]) => `<path d="M${x - 13} ${ys}h26l-13 ${h}z" fill="#c9b79a"/>`).join('');

export const pics = {
  // Learning from mistakes
  fix: em('teddy-bear', 14, 44, 110) + em('adhesive-bandage', 48, 96, 48) + em('hammer-and-wrench', 116, 40, 74),
  sorry: pair({ sad: true, arms: UP.hold }, {}, say(8, 6, 92, 52, em('pensive-face', 14, 12, 38) + em('red-heart', 56, 14, 34))),
  try: P('leo', 76, 188, 1.1, { arms: UP.high }) + em('kite', 104, 6, 80) + L([[100, 34], [118, 66]], GRAY, 3) + arrow(24, 150, 24, 60, GREEN) + floor(188),
  spill: `<g transform="rotate(72 78 90)">${em('glass-of-milk', 30, 34, 104)}</g><ellipse cx="136" cy="164" rx="54" ry="18" fill="#dfe9f2" stroke="${GRAY}" stroke-width="4"/>` + em('sweat-droplets', 124, 60, 52),
  mistake: page(28, 34, 144, 124, T(96, 92, 40, '2+2=5') + L([[116, 104], [148, 104]], RED, 6)) + cross(136, 122, 52),
  practice: em('musical-keyboard', 14, 34, 112) + em('spiral-calendar', 120, 20, 66) + arrow(150, 118, 150, 172, GREEN) + arrow(50, 172, 50, 156, GREEN) + L([[50, 172], [150, 172]], GREEN, 8),
  erase: page(20, 40, 160, 116, T(70, 112, 50, '14') + faded(.25, T(136, 112, 50, '9'))) + `<g transform="rotate(-24 136 74)">${R(108, 56, 64, 32, 8, '#f58aa0', `stroke="${INK}" stroke-width="4"`)}</g>`,
  improve: [36, 66, 100, 138].map((h, i) => R(22 + i * 42, 176 - h, 32, h, 4, [GRAY, BLUE, GOLD, GREEN][i])).join('') + em('star', 142, 0, 40) + L([[14, 178], [190, 178]], INK, 5),
  effort: em('flexed-biceps', 4, 34, 96) + em('downcast-face-with-sweat', 110, 90, 82) + em('mountain', 116, 8, 62),
  advice: P('tea', 50, 188, 1, { arms: UP.point }) + P('sam', 156, 188, .72) + say(76, 8, 112, 62, em('light-bulb', 82, 14, 48) + tick(134, 18, 40)) + floor(188),
  attempt: em('basketball', 84, 6, 40) + R(178, 18, 10, 64, 2, GRAY) + L([[183, 82], [183, 186]], GRAY, 7) + L([[134, 70], [178, 70]], RED, 7) + L([[140, 74], [146, 104], [166, 104], [172, 74]], GRAY, 3) + L([[150, 74], [158, 104]], GRAY, 3) + L([[162, 74], [154, 104]], GRAY, 3) + P('leo', 46, 188, 1, { arms: UP.high }) + `<path d="M126 26Q150 22 156 54" fill="none" stroke="${GRAY}" stroke-width="4" stroke-dasharray="7 7"/>` + floor(188),
  result: C(44, 74, 32, BLUE) + C(96, 74, 32, GOLD) + T(70, 134, 40, '+') + arrow(100, 126, 134, 126) + C(162, 126, 32, GREEN),
  discover: em('magnifying-glass-tilted-left', 10, 34, 128) + em('gem-stone', 40, 54, 52) + em('sparkles', 124, 22, 66),
  realize: P('mei', 60, 190, 1.15, { arms: UP.open }) + em('red-exclamation-mark', 34, 0, 34) + say(100, 14, 90, 78, em('light-bulb', 116, 22, 60)) + floor(190),
  failure: em('rocket', 30, 60, 100) + em('dashing-away', 112, 96, 62) + cross(128, 18, 56) + floor(178),
  persist: em('mountain', 60, 30, 140) + P('ana', 34, 188, .7, { arms: UP.point }) + `<path d="M50 170Q84 150 92 130T128 66" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="4 11" stroke-linecap="round"/>` + em('triangular-flag', 112, 14, 48) + floor(188),
  setback: L([[16, 164], [64, 120], [96, 88]], GREEN, 9) + L([[96, 88], [116, 138]], RED, 9) + arrow(116, 138, 180, 52, GREEN) + em('warning', 78, 20, 48),
  refine: [[20, 26, 90], [84, 70, 62], [150, 104, 34]].map(([x, y, s], i) => em('gem-stone', x - 6, y + 20, s) + (i ? '' : em('rock', x + 34, y - 14, 50))).join('') + arrow(40, 176, 160, 176),
  overcome: R(92, 96, 20, 92, 4, GRAY) + P('leo', 104, 97, .66, { arms: UP.high }) + `<path d="M30 170Q44 60 84 60" fill="none" stroke="${GREEN}" stroke-width="7" stroke-dasharray="4 12" stroke-linecap="round"/>` + arrow(128, 74, 164, 168, GREEN) + floor(188),
  // How animals live
  fur: em('rabbit', 24, 28, 150) + em('sparkle', 142, 16, 40),
  tail: em('dog', 22, 38, 140) + ring(150, 74, 30) + arrow(182, 20, 164, 44),
  wings: em('dove', 34, 34, 132) + arrow(28, 86, 28, 28, BLUE) + arrow(174, 86, 174, 28, BLUE),
  hide: em('mouse', 66, 96, 66) + em('herb', 6, 72, 92) + em('herb', 100, 72, 92) + em('cat-face', 74, 4, 54) + em('shushing-face', 150, 14, 42),
  claws: em('paw-prints', 8, 8, 60) + `<ellipse cx="112" cy="104" rx="58" ry="46" fill="#c98d62"/>` + [0, 1, 2, 3].map(i => C(66 + i * 31, 142, 20, '#c98d62') + `<path d="M${57 + i * 31} 152q9 36 16 0z" fill="${INK}"/>`).join(''),
  den: under(`<ellipse cx="100" cy="136" rx="72" ry="44" fill="#4a2f20"/><path d="M20 66q10 40 34 48l20 -14q-20 -8 -24 -34z" fill="#4a2f20"/>` + em('fox', 58, 96, 84)),
  beak: C(82, 100, 60, '#7cc4e8') + C(98, 82, 8, INK) + `<path d="M134 84l54 18 -54 22z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` + arrow(168, 40, 162, 80),
  camouflage: R(0, 0, 200, 200, 20, '#5fae5a') + em('leafy-green', 6, 6, 92) + em('leafy-green', 104, 96, 92) + em('herb', 104, 6, 84) + em('herb', 10, 110, 84) + faded(.9, em('frog', 68, 66, 66)),
  hibernate: R(0, 0, 200, 200, 20, '#dfeaf4') + em('bear', 38, 74, 118) + em('zzz', 124, 32, 60) + em('snowflake', 14, 14, 44) + em('snowflake', 78, 24, 28) + em('snowflake', 160, 130, 30),
  migrate: em('sun', 132, 124, 66) + em('snowflake', 6, 6, 56) + [[62, 28], [92, 56], [58, 78], [34, 52], [88, 100]].map(([x, y]) => em('bird', x, y, 34)).join('') + arrow(40, 130, 112, 172),
  adaptation: em('duck', 48, 6, 116) + `<path d="M66 124l-34 44h66z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M136 124l-34 44h66z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` + L([[10, 184], [190, 184]], SEA, 10),
  trait: P('ana', 54, 116, .74, { hair: '#d9702b' }) + P('leo', 146, 116, .74) + arrow(100, 78, 100, 104) + P('mei', 100, 194, .66, { hair: '#d9702b' }),
  nocturnal: night(em('owl', 48, 62, 112) + L([[20, 176], [180, 176]], WOOD, 12)),
  environment: R(0, 0, 200, 200, 20, SKY) + em('sun', 14, 10, 46) + em('cloud', 130, 12, 56) + em('mountain', 80, 44, 92) + em('evergreen-tree', 6, 74, 74) + R(0, 144, 200, 56, 0, SEA) + em('fish', 64, 152, 40) + em('deer', 128, 92, 56),
  prey: em('eagle', 10, 6, 96) + arrow(100, 88, 128, 120) + em('rabbit', 116, 114, 72) + floor(188),
  burrow: under(`<path d="M36 66q0 60 50 70h60" fill="none" stroke="#4a2f20" stroke-width="34" stroke-linecap="round"/>` + C(146, 138, 40, '#4a2f20') + em('rabbit', 114, 108, 62)),
  decline: [0, 1, 2, 3, 4, 5].map(i => faded(i > 2 ? .15 : 1, em('bird', 6 + i * 32, 20 + (i % 2) * 14, 30))).join('') + L([[20, 90], [70, 108], [118, 140]], RED, 9) + arrow(118, 140, 176, 174, RED),
  conserve: em('open-hands', 24, 78, 152) + em('seedling', 66, 10, 72),
  vulnerable: em('hatching-chick', 60, 86, 80) + em('snake', 128, 24, 64) + em('warning', 14, 20, 58) + floor(178),
  // Speed, distance and time
  fast: em('racing-car', 58, 52, 136) + [70, 100, 130].map((y, i) => L([[8 + i * 8, y], [48, y]], RED, 7)).join(''),
  slow: em('snail', 34, 46, 124) + floor(172) + em('hourglass-not-done', 142, 14, 46),
  far: P('leo', 26, 184, .62) + em('house', 152, 66, 40) + `<path d="M40 184Q90 170 110 140T164 108" fill="none" stroke="${GRAY}" stroke-width="7" stroke-dasharray="4 13" stroke-linecap="round"/>` + em('mountain', 60, 36, 74),
  minute: clock(100, 108, 72, 0, 5) + T(100, 28, 26, '60 sec', RED),
  early: em('sunrise', 14, 88, 100) + clock(142, 66, 46, 6, 30) + tick(126, 130, 46),
  late: P('sam', 44, 188, .9, { sad: true, arms: UP.high }) + em('bus', 96, 100, 92) + arrow(140, 86, 188, 86) + clock(100, 38, 30, 8, 20) + floor(188),
  mile: em('motorway', 24, 60, 128) + R(130, 24, 60, 50, 6, GREEN, 'stroke="#fff" stroke-width="3"') + T(160, 50, 26, '1', '#fff') + T(160, 68, 16, 'mile', '#fff') + L([[160, 74], [160, 150]], GRAY, 6),
  distance: em('house', 6, 74, 62) + em('school', 130, 74, 64) + arrow(100, 158, 24, 158) + arrow(100, 158, 176, 158) + T(100, 60, 28, '2 miles'),
  route: map(14, 22, 172, 156, L([[40, 150], [40, 100], [108, 100], [108, 60], [158, 60]], RED, 9) + R(58, 40, 34, 40, 4, '#c3d2df') + R(126, 88, 44, 60, 4, '#c3d2df') + R(56, 116, 46, 40, 4, '#a8d5a0')) + em('bus', 24, 132, 38) + pin(160, 60),
  speed: `<path d="M20 130a80 80 0 0 1 160 0" fill="none" stroke="${GREEN}" stroke-width="18"/><path d="M140 61a80 80 0 0 1 40 69" fill="none" stroke="${RED}" stroke-width="18"/>` + arrow(100, 130, 138, 82, INK) + C(100, 130, 12, INK) + T(100, 176, 28, '25 mph'),
  average: [40, 60, 80].map((h, i) => R(26 + i * 52, 150 - h, 40, h, 4, [BLUE, GOLD, RED][i]) + T(46 + i * 52, 180, 26, [4, 6, 8][i])).join('') + L([[14, 90], [188, 90]], GREEN, 6) + T(100, 40, 34, '6', GREEN),
  schedule: page(26, 14, 148, 172, [0, 1, 2].map(i => em(['train', 'bus', 'airplane'][i], 38, 26 + i * 52, 40) + T(126, 58 + i * 52, 28, ['9:15', '9:40', '10:05'][i])).join('')),
  depart: em('station', 6, 80, 76) + em('locomotive', 76, 84, 80) + arrow(110, 52, 180, 52) + floor(168),
  rate: em('potable-water', 8, 8, 58) + [0, 1, 2, 3].map(i => R(20 + i * 44, 172 - i * 26 - 18, 32, 18 + i * 26, 3, SEA) + T(36 + i * 44, 192, 18, i + 1)).join('') + arrow(76, 44, 176, 44),
  constant: L([[24, 24], [24, 166], [186, 166]], INK, 5) + L([[28, 86], [180, 86]], GREEN, 9) + em('automobile', 74, 38, 50) + T(104, 132, 28, '60 60 60'),
  convert: T(100, 62, 40, '1 hour') + arrow(100, 78, 100, 122) + T(100, 170, 40, '60 min', GREEN),
  standard: [0, 1, 2].map(i => em('nut-and-bolt', 6 + i * 64, 30, 58) + tick(20 + i * 64, 98, 30)).join('') + em('straight-ruler', 60, 126, 72),
  precise: em('bullseye', 20, 34, 130) + T(150, 52, 28, '2.54') + arrow(158, 66, 98, 92),
  zone: [SKY, '#ffe3a3', '#cbe8b7', '#f3c4d3'].map((c, i) => R(8 + i * 46, 30, 46, 128, 0, c, `stroke="${INK}" stroke-width="3"`) + clock(31 + i * 46, 74, 16, 9 + i, 0) + T(31 + i * 46, 138, 26, 9 + i)).join(''),
  // Stories people pass on
  king: em('prince', 40, 34, 122) + em('crown', 60, -8, 80),
  forest: R(0, 0, 200, 200, 20, SKY) + R(0, 150, 200, 50, 0, '#5fae5a') + em('evergreen-tree', 4, 30, 88) + em('deciduous-tree', 60, 14, 84) + em('evergreen-tree', 116, 30, 88) + em('evergreen-tree', 30, 84, 80) + em('deer', 108, 112, 56),
  magic: em('top-hat', 26, 74, 112) + em('rabbit-face', 52, 26, 60) + em('magic-wand', 122, 60, 66) + em('sparkles', 112, 4, 56),
  giant: P('sam', 118, 192, 1.42) + em('house', 8, 118, 74) + P('ana', 62, 192, .3) + floor(192),
  clever: em('fox', 14, 64, 124) + em('light-bulb', 118, 8, 72),
  trick: em('fox', 4, 76, 100) + em('performing-arts', 58, 10, 62) + em('chicken', 116, 92, 76) + floor(176),
  promise: em('handshake', 32, 58, 136) + em('red-heart', 76, 8, 50),
  moral: em('open-book', 24, 80, 152) + em('light-bulb', 66, 6, 70),
  greedy: em('money-mouth-face', 58, 20, 88) + row('cupcake', 5, 124, 34) + row('cupcake', 4, 156, 34),
  wise: em('owl', 24, 40, 124) + em('graduation-cap', 50, 0, 72) + em('books', 124, 104, 72),
  folktale: em('fire', 72, 104, 58) + P('sam', 30, 188, .8, { hair: '#dcdcdc', arms: UP.open }) + P('mei', 146, 190, .5) + P('leo', 176, 190, .5) + say(48, 8, 112, 60, em('fox', 56, 16, 40) + em('castle', 106, 16, 40)),
  tradition: em('tamale', 14, 100, 74) + ['ana', 'tea', 'mei'].map((w, i) => P(w, 104 + i * 36, 184, [.9, .76, .56][i], i ? {} : { hair: '#dcdcdc' })).join('') + em('spiral-calendar', 14, 14, 62) + floor(184),
  version: [['#e5383b', 'wolf'], ['#2f6fde', 'cat-face'], ['#2a9d6f', 'bear']].map(([c, n], i) => R(10 + i * 62, 46, 56, 92, 6, c, `stroke="${INK}" stroke-width="4"`) + em(n, 17 + i * 62, 62, 42)).join('') + T(38, 172, 28, '1') + T(100, 172, 28, '2') + T(162, 172, 28, '3'),
  symbol: em('dove', 8, 46, 92) + T(114, 108, 44, '=') + em('peace-symbol', 130, 60, 62),
  culture: em('taco', 10, 14, 80) + em('performing-arts', 108, 14, 78) + em('long-drum', 12, 104, 80) + em('piata', 110, 104, 80),
  ancestor: [['sam', 100, 66, '#dcdcdc'], ['leo', 60, 130, '#6b6b6b'], ['tea', 140, 130, '#2c1b18'], ['mei', 100, 196, '#1a1a24']].map(([w, x, y, h]) => P(w, x, y, .46, { hair: h })).join('') + L([[100, 70], [60, 72]], GRAY, 4) + ring(100, 36, 32) + L([[60, 134], [140, 134]], GRAY, 4),
  origin: map(16, 24, 168, 120, '') + em('globe-showing-europe-africa', 56, 34, 100) + pin(104, 88, 48) + arrow(60, 176, 100, 100),
  universal: em('globe-showing-americas', 50, 50, 100) + em('red-heart', 82, 4, 38) + em('red-heart', 82, 158, 38) + em('red-heart', 4, 82, 38) + em('red-heart', 158, 82, 38),
  oral: em('speaking-head', 8, 52, 96) + arrow(104, 76, 134, 76) + em('ear', 130, 44, 62) + em('closed-book', 74, 134, 48) + cross(80, 138, 38),
  // People on the move
  pack: em('luggage', 20, 48, 112) + em('t-shirt', 128, 14, 58) + arrow(146, 78, 124, 106) + em('teddy-bear', 134, 122, 56),
  map: em('world-map', 16, 22, 168),
  miss: P('ana', 48, 188, 1, { sad: true, arms: UP.hold }) + `<path d="M92 14h84q14 0 14 14v52q0 14 -14 14H92q-14 0 -14 -14V28q0 -14 14 -14z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>` + em('old-woman', 88, 24, 58) + em('broken-heart', 142, 34, 38) + floor(188),
  neighbor: em('house', 2, 40, 92) + em('house-with-garden', 106, 40, 92) + P('leo', 66, 192, .56, { arms: UP.wave }) + P('mei', 134, 192, .56, { arms: UP.waveL }) + floor(192),
  move: em('delivery-truck', 8, 44, 116) + em('house', 128, 60, 66) + em('package', 34, 134, 48) + em('package', 84, 134, 48) + floor(184),
  country: R(20, 40, 53, 96, 0, '#1b7f4b') + R(73, 40, 54, 96, 0, '#fff') + R(127, 40, 53, 96, 0, '#d0202e') + C(100, 88, 11, SOIL) + `<rect x="20" y="40" width="160" height="96" fill="none" stroke="${GRAY}" stroke-width="3"/>` + L([[20, 34], [20, 190]], WOOD, 8),
  language: pair({ arms: UP.open }, { arms: UP.open }, say(6, 8, 86, 48, T(49, 42, 28, 'Hello')) + say(108, 8, 86, 48, T(151, 42, 28, 'Hola'), false)),
  journey: em('sun', 142, 6, 46) + em('mountain', 92, 26, 72) + `<path d="M22 176Q90 176 78 134T126 96T178 118" fill="none" stroke="${RED}" stroke-width="7" stroke-dasharray="4 13" stroke-linecap="round"/>` + em('backpack', 6, 110, 54) + pin(180, 124),
  arrive: em('airplane-arrival', 8, 8, 104) + P('mei', 140, 188, .9, { arms: UP.wave }) + em('luggage', 78, 134, 52) + floor(188),
  belong: ['ana', 'leo', 'tea', 'mei'].map((w, i) => P(w, 34 + i * 44, 178, .84, { arms: [[[-26, -86], [-38, -82]], [[26, -86], [38, -82]]] })).join('') + em('red-heart', 80, 6, 42) + floor(180),
  immigrant: em('globe-showing-americas', 104, 16, 86) + P('tea', 50, 188, 1.05, { arms: UP.hold }) + em('luggage', 78, 128, 58) + arrow(146, 176, 184, 176) + floor(188),
  custom: em('door', 74, 14, 124) + em('running-shoe', 8, 128, 54) + em('socks', 34, 64, 50) + floor(184),
  adjust: em('confused-face', 0, 76, 48) + arrow(52, 100, 70, 100) + em('neutral-face', 76, 76, 48) + arrow(128, 100, 146, 100) + em('smiling-face-with-smiling-eyes', 152, 76, 48) + em('spiral-calendar', 78, 8, 46),
  migration: map(8, 20, 184, 150) + [0, 1, 2, 3, 4].map(i => P(['ana', 'leo', 'mei', 'sam', 'tea'][i], 28 + i * 24, 146 - i * 8, .42)).join('') + arrow(136, 60, 176, 44) + em('derelict-house', 14, 30, 44) + pin(180, 96, 36),
  settle: em('house', 74, 48, 116) + P('leo', 40, 188, .84, { arms: UP.wave }) + em('seedling', 8, 142, 42) + em('red-heart', 26, 14, 44) + floor(188),
  factor: em('money-bag', 4, 14, 56) + em('house', 4, 74, 56) + em('cloud-with-rain', 4, 134, 56) + arrow(64, 44, 112, 84) + arrow(64, 102, 108, 102) + arrow(64, 160, 112, 120) + em('thinking-face', 118, 66, 74),
  segregation: P('leo', 44, 184, .9, { sad: true }) + P('sam', 156, 184, .9) + R(92, 20, 16, 166, 3, GRAY) + em('fountain', 14, 14, 44) + em('fountain', 134, 8, 58) + floor(186),
  rural: R(0, 0, 200, 200, 20, SKY) + R(0, 116, 200, 84, 0, '#8cc56b') + em('hut', 14, 56, 82) + em('tractor', 108, 92, 72) + em('cow', 30, 140, 50) + em('sheaf-of-rice', 104, 158, 36) + em('sun', 142, 10, 46),
  recruit: P('tea', 40, 188, .95, { arms: UP.point }) + em('megaphone', 66, 74, 50) + ['leo', 'mei'].map((w, i) => P(w, 134 + i * 40, 188, .74, { arms: UP.high })).join('') + em('factory', 104, 4, 80) + floor(188),
  // Under the ground
  rock: em('rock', 24, 34, 152),
  cave: `<path d="M4 188Q20 30 100 24T196 188z" fill="${STONE}"/><path d="M52 188q0 -92 48 -92t48 92z" fill="${INK}"/>` + em('bear', 66, 122, 66) + floor(190),
  dark: R(0, 0, 200, 200, 20, '#1a1f33') + em('eyes', 62, 66, 76) + em('new-moon', 146, 14, 38),
  dig: under(`<path d="M70 66q0 90 50 90t50 -90z" fill="#4a2f20"/>` + em('dog', 6, 6, 78) + em('paw-prints', 104, 104, 34)) + arrow(120, 24, 120, 100),
  bone: em('bone', 26, 26, 148),
  underground: under(em('worm', 22, 100, 56) + em('ant', 92, 136, 40) + em('carrot', 134, 70, 56)) + arrow(100, 14, 100, 92),
  crystal: em('gem-stone', 28, 34, 144) + em('sparkles', 130, 10, 58),
  fossil: R(18, 26, 164, 148, 34, '#b9a58a') + faded(.55, em('spiral-shell', 48, 46, 104)) + em('magnifying-glass-tilted-left', 128, 118, 64),
  mineral: em('salt', 8, 44, 88) + em('gem-stone', 108, 20, 66) + em('rock', 104, 100, 78),
  layer: layers(14, 40, 140, ['#e8c98b', '#c98242', '#a8662f', '#7a4a2a', '#4f3322'], 26) + `<rect x="14" y="40" width="140" height="130" fill="none" stroke="${INK}" stroke-width="4"/>` + arrow(196, 78, 164, 78),
  dissolve: strip(R(24, 72, 52, 64, 6, '#cfe8f7', `stroke="${INK}" stroke-width="4"`) + R(38, 104, 24, 24, 3, '#fff', `stroke="${GRAY}" stroke-width="3"`), R(124, 72, 52, 64, 6, '#cfe8f7', `stroke="${INK}" stroke-width="4"`) + [[136, 90], [150, 106], [162, 88], [140, 122], [164, 122]].map(([x, y]) => C(x, y, 3, '#fff')).join('')),
  erosion: R(0, 0, 200, 200, 20, SKY) + `<path d="M0 60h92q20 30 4 60t24 80H0z" fill="${SOIL}"/><path d="M0 54h96v14H0z" fill="${GREEN}"/>` + em('water-wave', 104, 96, 92) + C(116, 180, 7, SOIL) + C(136, 186, 5, SOIL) + arrow(120, 52, 160, 84),
  ancient: em('classical-building', 22, 46, 124) + em('hourglass-done', 138, 14, 54) + T(86, 192, 26, '3000 years', RED),
  deposit: R(0, 0, 200, 200, 20, SKY) + `<path d="M0 70Q80 60 110 110T200 150V200H0z" fill="${SEA}"/><path d="M90 200Q120 140 200 160V200z" fill="${SAND}"/>` + arrow(30, 96, 96, 130, '#fff') + [[130, 172], [150, 180], [172, 176]].map(([x, y]) => C(x, y, 4, WOOD)).join(''),
  process: [[24, 50], [100, 50], [176, 50]].map(([x, y], i) => C(x, y, 22, [BLUE, GOLD, GREEN][i]) + T(x, y + 11, 32, i + 1, '#fff')).join('') + arrow(52, 50, 72, 50) + arrow(128, 50, 148, 50) + em('glass-of-milk', 14, 112, 50) + arrow(74, 138, 120, 138) + em('cheese-wedge', 130, 108, 58),
  artifact: em('amphora', 42, 14, 116) + page(46, 146, 108, 40, lines(58, 160, 84, 2, 13)),
  excavate: under(R(40, 74, 120, 100, 0, '#6d4630') + em('bone', 66, 118, 54)) + em('paintbrush', 104, 78, 60) + P('mei', 28, 64, .44, { arms: UP.point }),
  fragile: em('amphora', 14, 40, 92) + em('package', 98, 74, 92) + em('warning', 118, 14, 50),
  contaminate: em('oil-drum', 8, 10, 74) + drop(74, 70, 34) + R(20, 118, 160, 66, 8, '#7a8f5a') + em('fish', 88, 124, 46) + em('biohazard', 128, 28, 58),
  // From farm to store
  truck: em('delivery-truck', 20, 26, 160),
  pick: em('deciduous-tree', 72, 6, 128) + [[104, 48], [140, 34], [146, 74]].map(([x, y]) => em('red-apple', x, y, 26)).join('') + P('leo', 44, 186, .95, { arms: UP.high }) + em('red-apple', 52, 34, 26) + floor(186),
  sell: P('mei', 46, 150, .9, { arms: [DOWN, [[26, -72], [40, -78]]] }) + P('sam', 156, 188, .86) + em('dollar-banknote', 92, 60, 46) + R(8, 128, 92, 58, 6, WOOD) + row('lemon', 3, 104, 26, 54) + floor(188),
  farm: R(0, 0, 200, 200, 20, SKY) + R(0, 126, 200, 74, 0, '#8cc56b') + em('house', 10, 48, 92) + em('cow', 112, 84, 72) + em('ear-of-corn', 22, 146, 40) + em('ear-of-corn', 66, 146, 40) + em('sun', 146, 8, 44),
  crop: R(0, 126, 200, 74, 14, SOIL) + row('ear-of-corn', 4, 54, 46) + row('ear-of-corn', 4, 112, 46),
  fresh: em('baguette-bread', 14, 56, 112) + em('sparkles', 112, 12, 72) + em('strawberry', 120, 100, 58),
  market: R(16, 36, 168, 26, 6, RED) + [0, 1, 2].map(i => R(44 + i * 48, 36, 24, 26, 0, '#fff')).join('') + L([[26, 60], [26, 184]], WOOD, 7) + L([[174, 60], [174, 184]], WOOD, 7) + R(26, 130, 148, 50, 4, WOOD) + ['red-apple', 'fish', 'banana', 'carrot'].map((n, i) => em(n, 32 + i * 35, 98, 32)).join('') + P('tea', 100, 130, .5),
  harvest: em('tractor', 90, 26, 100) + em('basket', 8, 92, 86) + em('ear-of-corn', 16, 62, 44) + em('carrot', 52, 60, 44) + em('fallen-leaf', 28, 6, 42) + floor(184),
  product: em('soap', 6, 60, 74) + em('lotion-bottle', 74, 34, 60) + em('candle', 132, 50, 62) + R(8, 130, 184, 14, 3, WOOD) + ['$2', '$5', '$4'].map((t, i) => T(40 + i * 62, 180, 30, t, GREEN)).join(''),
  customer: P('ana', 60, 188, 1.05, { arms: UP.give }) + em('shopping-cart', 100, 84, 92) + em('credit-card', 104, 32, 48) + floor(188),
  transport: em('ship', 6, 74, 108) + em('articulated-lorry', 108, 84, 86) + em('package', 74, 14, 52) + L([[8, 172], [100, 172]], SEA, 10) + L([[108, 172], [192, 172]], GRAY, 10),
  demand: em('soft-ice-cream', 10, 22, 72) + [0, 1, 2, 3, 4].map(i => P(['ana', 'leo', 'mei', 'sam', 'tea'][i], 84 + i * 25, 188, .6, { arms: UP.high })).join('') + arrow(140, 86, 140, 22, GREEN) + floor(188),
  supply: Array.from({ length: 9 }, (_, i) => em('package', 16 + (i % 3) * 56, 18 + (i / 3 | 0) * 54, 54)).join('') + floor(184),
  profit: T(52, 58, 36, '$50', GREEN) + T(148, 58, 36, '$20', RED) + L([[90, 46], [110, 46]], INK, 7) + em('money-bag', 56, 78, 88) + T(100, 194, 30, '$30', GREEN),
  import: em('globe-with-meridians', 6, 8, 74) + em('ship', 36, 84, 96) + em('banana', 88, 40, 48) + arrow(134, 116, 180, 116) + L([[10, 176], [190, 176]], SEA, 12),
  manufacture: em('factory', 6, 14, 104) + em('mechanical-arm', 116, 24, 66) + R(10, 154, 180, 12, 4, GRAY) + row('automobile', 3, 116, 44, 110, 58),
  diversify: em('hot-beverage', 6, 62, 70) + arrow(78, 98, 108, 98) + ['hot-beverage', 'croissant', 'sandwich', 'cupcake'].map((n, i) => em(n, 112 + (i % 2) * 42, 58 + (i / 2 | 0) * 44, 40)).join(''),
  economy: em('factory', 8, 6, 64) + em('convenience-store', 128, 6, 64) + em('bust-in-silhouette', 72, 124, 60) + arrow(82, 38, 118, 38, GREEN) + arrow(160, 80, 138, 130, GREEN) + arrow(66, 140, 40, 82, GREEN) + em('coin', 80, 64, 40),
  pest: em('potted-plant', 14, 40, 116) + em('beetle', 108, 34, 74) + cross(134, 122, 48),
  // Tell what you think of it
  funny: em('rolling-on-the-floor-laughing', 24, 44, 116) + em('clown-face', 126, 8, 66),
  scary: em('ghost', 14, 14, 104) + em('face-screaming-in-fear', 104, 92, 84),
  movie: em('film-projector', 6, 74, 86) + R(92, 18, 100, 74, 6, '#fff', `stroke="${INK}" stroke-width="5"`) + em('cowboy-hat-face', 116, 28, 52) + em('popcorn', 118, 112, 66),
  actor: R(0, 158, 200, 42, 0, WOOD) + `<path d="M0 0h200v20H0z" fill="${RED}"/><path d="M0 0h34q0 100 -24 158H0z" fill="${RED}"/><path d="M200 0h-34q0 100 24 158h10z" fill="${RED}"/>` + P('sam', 100, 162, 1, { arms: UP.open }) + em('pirate-flag', 126, 40, 40) + em('top-hat', 76, 6, 46),
  boring: em('yawning-face', 26, 46, 112) + em('mantelpiece-clock', 124, 12, 66),
  interesting: em('star-struck', 14, 60, 100) + em('shark', 106, 24, 82) + em('open-book', 114, 116, 62),
  author: em('memo', 90, 78, 96) + P('ana', 50, 188, 1.1, { arms: UP.hold }) + em('closed-book', 122, 12, 56) + floor(188),
  recommend: pair({ arms: UP.give }, { arms: UP.hold }, em('closed-book', 82, 96, 42) + say(10, 4, 90, 50, em('thumbs-up', 16, 8, 40) + em('star', 56, 10, 34))),
  detail: em('coat', 14, 30, 130) + C(72, 128, 8, RED) + ring(72, 128, 22) + em('magnifying-glass-tilted-left', 116, 96, 74),
  review: page(26, 16, 148, 168, row('star', 4, 26, 30) + lines(42, 78, 116, 2, 18) + em('thumbs-up', 44, 122, 44) + em('thumbs-down', 108, 122, 44)),
  plot: L([[14, 164], [58, 150], [108, 54], [146, 126], [190, 134]], BLUE, 8) + em('girl', 8, 100, 42) + em('dragon', 82, 0, 52) + em('trophy', 146, 78, 44),
  audience: R(30, 10, 140, 62, 6, NIGHT) + em('singer', 76, 16, 52) + [0, 1, 2, 3, 4, 5, 6].map(i => C(22 + i * 26, 116, 11, [SOIL, GOLD, INK][i % 3]) + R(10 + i * 26, 128, 24, 24, 8, [BLUE, RED, GREEN][i % 3])).join('') + [0, 1, 2, 3, 4, 5].map(i => C(36 + i * 26, 158, 12, [INK, SOIL, GOLD][i % 3]) + R(23 + i * 26, 171, 26, 26, 8, [GOLD, GREEN, BLUE][i % 3])).join(''),
  convincing: pair({ arms: UP.point }, {}, say(8, 6, 88, 56, em('bar-chart', 14, 12, 42) + tick(56, 14, 34)) + em('head-shaking-vertically', 128, 14, 48)),
  criticize: page(20, 20, 116, 156, lines(36, 46, 84, 6, 20) + ring(78, 86, 20)) + em('thumbs-down', 118, 16, 66) + em('pen', 122, 110, 66),
  strength: em('shield', 20, 46, 108) + em('flexed-biceps', 46, 72, 56) + em('star', 126, 16, 60),
  flaw: em('mobile-phone', 34, 20, 140) + L([[92, 46], [106, 76], [94, 96], [112, 130]], RED, 6) + em('low-battery', 134, 118, 58),
  subjective: ['smiling-face-with-heart-eyes', 'neutral-face', 'nauseated-face'].map((n, i) => em(n, 6 + i * 64, 100, 60)).join('') + em('framed-picture', 62, 8, 76),
  predictable: em('crystal-ball', 14, 46, 112) + [1, 2, 3, 4].map((n, i) => T(136 + (i % 2) * 34, 70 + (i / 2 | 0) * 48, 36, n, n === 4 ? RED : INK)).join('') + em('yawning-face', 130, 134, 52),
  perspective: P('ana', 24, 188, .7, { arms: UP.point }) + P('leo', 176, 188, .7, { arms: UP.waveL }) + T(100, 168, 104, '6', RED) + say(4, 14, 58, 52, T(33, 52, 36, '6')) + say(138, 14, 58, 52, T(167, 52, 36, '9'), false) + floor(188),
  // Cook with numbers
  mix: em('bowl-with-spoon', 26, 62, 126) + em('egg', 24, 8, 50) + em('glass-of-milk', 82, 4, 54) + `<path d="M146 60a40 30 0 1 1 6 46" fill="none" stroke="${RED}" stroke-width="6"/>` + arrow(160, 104, 148, 106),
  pour: em('pouring-liquid', 24, 14, 116) + em('glass-of-milk', 36, 112, 74),
  bake: R(24, 16, 152, 170, 10, '#c3ccd8', `stroke="${INK}" stroke-width="4"`) + R(42, 66, 116, 92, 8, '#3a2a22') + em('shortcake', 68, 78, 62) + [54, 88, 122, 146].map(x => C(x, 40, 8, INK)).join('') + em('fire', 80, 150, 38),
  half: pie(2, 1),
  recipe: page(24, 10, 152, 180, T(100, 44, 26, 'Cake') + em('egg', 38, 56, 34) + T(110, 84, 28, '2') + em('butter', 38, 98, 34) + T(110, 126, 28, '1') + em('glass-of-milk', 38, 140, 34) + T(110, 168, 28, '1')),
  cup: `<path d="M44 40h100l-10 120q-1 10 -11 10H65q-10 0 -11 -10z" fill="#eaf4fb" stroke="${INK}" stroke-width="5"/><path d="M144 62q44 0 40 38t-46 34" fill="none" stroke="${INK}" stroke-width="8"/>` + L([[74, 72], [104, 72]], RED, 5) + L([[74, 102], [94, 102]], RED, 5) + L([[74, 132], [104, 132]], RED, 5) + T(118, 82, 24, '1'),
  dozen: R(10, 42, 180, 104, 10, '#d9c7a3', `stroke="${WOOD}" stroke-width="4"`) + [0, 1].map(r => [0, 1, 2, 3, 4, 5].map(i => em('egg', 16 + i * 28, 50 + r * 46, 30)).join('')).join('') + T(100, 188, 36, '12', RED),
  ingredient: ['egg', 'butter', 'salt', 'glass-of-milk'].map((n, i) => em(n, 8 + (i % 2) * 50, 40 + (i / 2 | 0) * 58, 48)).join('') + arrow(112, 98, 134, 98) + em('birthday-cake', 132, 66, 64),
  equal: em('cookie', 10, 34, 74) + em('cookie', 116, 34, 74) + T(100, 88, 44, '=', RED) + L([[20, 146], [180, 146]], INK, 6) + `<path d="M100 146l-20 36h40z" fill="${GOLD}"/>`,
  fraction: pie(4, 3, 72, 100, 60) + T(166, 84, 44, '3') + L([[144, 98], [188, 98]], INK, 6) + T(166, 142, 44, '4'),
  double: em('cupcake', 10, 62, 62) + arrow(80, 94, 112, 94) + em('cupcake', 120, 30, 60) + em('cupcake', 120, 98, 60) + T(96, 60, 34, '2x', RED),
  amount: em('salt', 18, 16, 88) + em('spoon', 74, 90, 96) + arrow(148, 40, 148, 96) + T(166, 40, 34, '?', RED),
  divide: row('cookie', 6, 26, 28) + arrow(60, 66, 40, 104) + arrow(100, 66, 100, 104) + arrow(140, 66, 160, 104) + [0, 1, 2].map(i => R(8 + i * 64, 114, 56, 48, 10, '#fff', `stroke="${GRAY}" stroke-width="4"`) + em('cookie', 11 + i * 64, 124, 26) + em('cookie', 36 + i * 64, 124, 26)).join(''),
  ratio: em('glass-of-milk', 10, 26, 54) + em('glass-of-milk', 60, 26, 54) + T(126, 70, 44, ':') + em('egg', 138, 30, 50) + T(62, 156, 58, '2', BLUE) + T(126, 152, 44, ':') + T(164, 156, 58, '1', RED),
  proportion: pie(10, 8, 100, 88, 68) + T(100, 192, 34, '80%', RED),
  multiply: T(100, 60, 44, '6 x 3') + [0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(i => C(35 + i * 26, 92 + r * 26, 9, [RED, BLUE, GREEN][r])).join('')).join('') + T(100, 194, 36, '18', RED),
  quantity: Array.from({ length: 16 }, (_, i) => em('page-facing-up', 10 + (i % 4) * 46, 4 + (i / 4 | 0) * 38, 40)).join('') + T(100, 194, 30, '500', RED),
  substitute: em('butter', 6, 44, 78) + cross(24, 62, 42) + arrow(88, 84, 118, 84) + em('olive', 120, 24, 50) + em('avocado', 122, 74, 58) + tick(130, 142, 40),
  approximately: T(100, 84, 66, '2?') + em('mantelpiece-clock', 4, 100, 76) + T(146, 136, 28, 'about', RED) + T(146, 166, 26, '2 hours'),
  // The music around us
  drum: em('drum', 22, 26, 156),
  guitar: em('guitar', 22, 20, 160),
  clap: em('clapping-hands', 24, 26, 152),
  quiet: em('shushing-face', 14, 54, 112) + em('baby', 124, 86, 66) + em('muted-speaker', 126, 14, 54),
  instrument: em('violin', 8, 8, 88) + em('trumpet', 106, 8, 86) + em('musical-keyboard', 8, 104, 86) + em('drum', 108, 106, 82),
  beat: em('drum', 6, 56, 90) + em('clapping-hands', 112, 58, 76) + [0, 1, 2, 3].map(i => C(34 + i * 44, 172, i ? 9 : 14, RED)).join(''),
  stage: `<path d="M0 0h200v22H0z" fill="${RED}"/><path d="M0 0h36q0 90 -26 150H0z" fill="${RED}"/><path d="M200 0h-36q0 90 26 150h10z" fill="${RED}"/>` + R(0, 146, 200, 46, 0, WOOD) + em('studio-microphone', 116, 84, 60) + P('tea', 82, 150, .8, { arms: UP.open }) + em('star', 88, 24, 26),
  rhythm: [[16, 56], [80, 24], [112, 24], [144, 40]].map(([x, w], i) => R(x, 70, w, 34, 10, i % 3 ? BLUE : RED)).join('') + music(24, 14, 46) + em('clapping-hands', 64, 124, 66),
  perform: em('dizzy', 14, 10, 40) + P('mei', 60, 172, .95, { arms: UP.high }) + P('leo', 128, 172, .95, { arms: UP.hold }) + em('microphone', 104, 100, 34) + R(0, 170, 200, 26, 0, WOOD) + music(144, 10),
  melody: L([[14, 60], [186, 60]], GRAY, 3) + L([[14, 84], [186, 84]], GRAY, 3) + L([[14, 108], [186, 108]], GRAY, 3) + L([[14, 132], [186, 132]], GRAY, 3) + [[34, 122], [66, 96], [98, 72], [130, 96], [164, 60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="9" fill="${INK}"/>` + L([[x + 11, y], [x + 11, y - 42]], INK, 4)).join('') + `<path d="M34 158Q98 118 166 152" fill="none" stroke="${RED}" stroke-width="6"/>`,
  compose: em('musical-score', 14, 34, 118) + em('pencil', 112, 88, 78) + em('light-bulb', 130, 10, 54),
  record: em('studio-microphone', 14, 44, 104) + C(150, 60, 26, RED) + em('headphone', 112, 98, 78),
  influence: P('tea', 40, 188, 1, { arms: UP.open }) + arrow(74, 90, 112, 60) + arrow(74, 112, 112, 112) + P('ana', 150, 96, .6) + P('leo', 150, 188, .6) + em('light-bulb', 22, 2, 38) + em('light-bulb', 172, 14, 24) + em('light-bulb', 172, 108, 24),
  genre: ['saxophone', 'guitar', 'violin', 'accordion'].map((n, i) => card(8 + (i % 2) * 96, 10 + (i / 2 | 0) * 94, 88, 84, ['#ffe3a3', '#cdebee', '#f3c4d3', '#d8efdf'][i], em(n, 24 + (i % 2) * 96, 24 + (i / 2 | 0) * 94, 56))).join(''),
  inspire: P('mei', 48, 188, 1, { arms: UP.high }) + em('light-bulb', 60, 6, 44) + `<path d="M108 22h72q12 0 12 12v56q0 12 -12 12h-72q-12 0 -12 -12V34q0 -12 12 -12z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>` + em('scientist', 114, 30, 62) + em('sparkles', 118, 122, 54) + floor(188),
  talent: em('artist-palette', 8, 84, 88) + em('glowing-star', 60, 4, 76) + em('ballet-shoes', 112, 92, 78),
  collaborate: pair({ arms: UP.give }, { arms: [[[-26, -70], [-42, -72]], DOWNR] }, em('puzzle-piece', 70, 82, 58) + music(76, 14, 50)),
  distinctive: Array.from({ length: 9 }, (_, i) => em(i === 4 ? 'peacock' : 'duck', 12 + (i % 3) * 62, 14 + (i / 3 | 0) * 60, 52)).join('') + ring(100, 100, 36),
  legacy: em('classical-building', 58, 60, 130) + em('old-woman', 4, 6, 62) + arrow(66, 40, 100, 62) + P('leo', 34, 190, .5) + P('mei', 62, 190, .5) + floor(190),
  // Pictures that go with one text
  cavefish: R(0, 0, 200, 200, 20, '#18243f') + icicles() + `<path d="M46 132q50 -44 100 0q16 -20 30 -20q-10 20 0 42q-16 -2 -30 -18q-50 40 -100 -4z" fill="#f6d5d5" stroke="#e9b3b3" stroke-width="4"/>` + [66, 78, 90, 102].map(x => C(x, 122, 2.5, '#d58f8f')).join('') + L([[10, 176], [190, 176]], '#33507f', 8),
  icicles: R(0, 0, 200, 200, 20, '#5a4a42') + icicles() + drop(56, 100, 22) + drop(132, 90, 18) + `<path d="M50 200l16 -46 16 46zM124 200l16 -36 16 36z" fill="#c9b79a"/>`,
  foxes: R(0, 0, 100, 200, 0, SAND) + R(100, 0, 100, 200, 0, '#dfeaf4') + em('sun', 8, 8, 40) + em('snowflake', 154, 10, 36) + em('fox', 6, 72, 88) + `<g style="filter:saturate(0) brightness(1.5)">${em('fox', 106, 72, 88)}</g>` + em('cactus', 58, 146, 40) + em('snow-capped-mountain', 116, 146, 40),
  wetland: R(0, 0, 200, 200, 20, SKY) + R(0, 122, 200, 78, 0, SEA) + row('sheaf-of-rice', 4, 78, 48) + em('fish', 30, 150, 38) + em('shrimp', 92, 146, 38) + em('duck', 144, 118, 42) + em('sun', 146, 8, 42),
  beachmouse: night(`<path d="M0 150Q60 90 120 138T200 128V200H0z" fill="${SAND}"/>` + em('mouse', 92, 92, 52) + em('sheaf-of-rice', 20, 90, 42) + `<ellipse cx="56" cy="168" rx="16" ry="11" fill="#7a5a34"/>`),
  weevil: L([[100, 196], [100, 170]], GRAY, 44) + P('ana', 100, 172, .9, { shirt: '#f4f4f4', pants: '#f4f4f4', skin: '#e6e6e6', hair: '#d2d2d2', arms: [[[-24, -108], [-12, -138]], [[24, -108], [12, -138]]] }) + em('beetle', 76, 2, 48),
  cricket: night(em('cricket', 44, 72, 112) + music(16, 56, 40) + L([[16, 180], [184, 180]], GREEN, 12)),
  stars: R(0, 0, 200, 200, 20, NIGHT) + em('milky-way', 20, 0, 160) + row('house', 4, 142, 46),
};
