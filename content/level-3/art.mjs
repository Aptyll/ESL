// Pictures for Level 3, made with the Level 1 drawing helpers. Objects come from icons.json
// (Microsoft Fluent Emoji, MIT, see ../level-1/LICENSE-fluent-emoji.txt). letters.json holds more of the Andika font.
import { readFileSync } from 'node:fs';
import { L, C, R, T, P, UP, INK, RED, BLUE, arrow, bubble, floor, extend, em } from '../level-1/art.mjs';
const json = f => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
extend({ icons: json('./icons.json').icons, glyphs: json('./letters.json').glyphs });

const GREEN = '#2a9d6f', GOLD = '#f4a300', GRAY = '#8a94a6', SKY = '#cdebee', SAND = '#f2dca6', SEA = '#2f8fc4', WOOD = '#a8662f';
const DOWN = [[-23, -64], [-22, -46]], DOWNR = [[23, -64], [22, -46]];
const tick = (x, y, s = 50) => em('check-mark-button', x, y, s);
const say = (x, y, w, h, inside, left = true) => bubble(x, y, w, h, left ? `M${x + 22} ${y + h - 1}l-4 20 24 -20` : `M${x + w - 22} ${y + h - 1}l4 20 -24 -20`) + inside;
const pair = (a, b, more = '') => P('ana', 52, 188, .82, a) + P('leo', 148, 188, .82, b) + more + floor(188);
const talk = (l, r) => pair({ arms: [DOWN, [[26, -76], [34, -92]]] }, { arms: [[[-26, -76], [-34, -92]], DOWNR] }, say(8, 8, 84, 52, l) + say(108, 8, 84, 52, r, false));
const bars = (hs, colors = [RED, BLUE, GOLD, GREEN], x = 34, w = 30, gap = 10, base = 170) =>
  L([[22, 24], [22, base], [184, base]], INK, 5) + hs.map((h, i) => R(x + i * (w + gap), base - h, w, h - 2, 3, colors[i % colors.length])).join('');
const line = (pts, c) => L([[22, 24], [22, 170], [184, 170]], INK, 5) + L(pts, c, 8);
const page = (x, y, w, h, inside = '') => R(x, y, w, h, 6, '#fff', `stroke="${INK}" stroke-width="4"`) + inside;
const write = (x, y, w, n, gap = 16) => Array.from({ length: n }, (_, i) => L([[x, y + i * gap], [x + (i === n - 1 ? w * .6 : w), y + i * gap]], GRAY, 5)).join('');
const book = (cover, title) => R(46, 22, 108, 156, 8, BLUE) + R(46, 22, 16, 156, 6, '#1d4aa0') + title + cover;
const ruler = (x, y, w, n) => R(x, y, w, 34, 4, GOLD, `stroke="${INK}" stroke-width="3"`) + Array.from({ length: n + 1 }, (_, i) => L([[x + 6 + i * (w - 12) / n, y + 3], [x + 6 + i * (w - 12) / n, y + (i % 2 ? 11 : 17)]], INK, 3)).join('');
const both = (x1, x2, y, c = RED) => arrow((x1 + x2) / 2, y, x1, y, c) + arrow((x1 + x2) / 2, y, x2, y, c);
const beach = (more, y = 120) => R(0, 0, 200, 200, 0, SKY) + R(0, 78, 200, 50, 0, SEA) + R(0, y, 200, 80, 0, SAND) + more;
const city = (x = 20, s = 150, y = 30) => em('cityscape', x, y, s);
const strip = (l, r) => R(6, 34, 88, 118, 12, '#fff', `stroke="${GRAY}" stroke-width="4"`) + R(106, 34, 88, 118, 12, '#fff', `stroke="${GRAY}" stroke-width="4"`) + l + r + arrow(70, 176, 132, 176);
const month = (x, y, s, t) => R(x, y, s, s, 8, '#fff', `stroke="${INK}" stroke-width="4"`) + R(x, y, s, s * .28, 6, RED) + T(x + s / 2, y + s * .82, s * .42, t);
// The United States flag, simplified
const flag = (x, y, w) => Array.from({ length: 7 }, (_, i) => R(x, y + i * w * .085, w, w * .086, 0, i % 2 ? '#fff' : RED)).join('') + R(x, y, w * .45, w * .34, 0, '#1d4aa0') + [0, 1, 2, 3, 4, 5].map(i => C(x + w * (.08 + (i % 3) * .145), y + w * (.1 + (i / 3 | 0) * .14), 2.5, '#fff')).join('') + `<rect x="${x}" y="${y}" width="${w}" height="${w * .6}" fill="none" stroke="${GRAY}" stroke-width="2"/>`;
const box = (x, y, s, done) => R(x, y, s, s, 6, '#fff', `stroke="${INK}" stroke-width="4"`) + (done ? L([[x + s * .2, y + s * .5], [x + s * .42, y + s * .75], [x + s * .85, y + s * .2]], GREEN, 7) : '');

export const pics = {
  // Working together
  team: P('ana', 44, 186, .95, { shirt: BLUE }) + P('leo', 100, 186, .95, { arms: [[[-20, -108], [-22, -136]], [[20, -108], [22, -136]]] }) + P('mei', 156, 186, .95, { shirt: BLUE }) + em('soccer-ball', 80, 6, 40) + floor(),
  share: pair({ arms: [DOWN, [[26, -70], [42, -72]]] }, { arms: [[[-26, -70], [-42, -72]], DOWNR] }, em('crayon', 78, 74, 44)),
  turns: P('ana', 48, 186, 1) + P('leo', 152, 186, 1) + T(48, 38, 38, '1') + T(152, 38, 38, '2') + em('soccer-ball', 78, 140, 44) + arrow(74, 30, 126, 30) + floor(),
  idea: P('mei', 100, 194, 1, { arms: UP.high }) + em('light-bulb', 112, 4, 66) + floor(194),
  problem: em('deciduous-tree', 70, 10, 130) + em('soccer-ball', 116, 30, 34) + P('sam', 42, 186, .95, { arms: UP.point, sad: true }) + em('red-question-mark', 34, 12, 38) + floor(),
  agree: talk(em('soccer-ball', 32, 16, 36), em('soccer-ball', 132, 16, 36)) + tick(84, 66, 34),
  disagree: talk(em('blue-circle', 32, 16, 36), em('green-circle', 132, 16, 36)) + em('cross-mark', 84, 66, 32),
  solve: em('puzzle-piece', 18, 60, 92) + tick(112, 66, 74),
  suggest: P('sam', 50, 188, 1.05, { arms: UP.point }) + say(78, 14, 112, 72, em('light-bulb', 104, 20, 56)) + floor(188),
  discuss: talk(write(22, 22, 56, 3, 12), write(122, 22, 56, 3, 12)),
  responsible: P('ana', 48, 188, 1.05, { arms: UP.point }) + page(96, 40, 90, 122, box(106, 54, 20, true) + box(106, 88, 20, true) + box(106, 122, 20) + write(136, 64, 40, 1) + L([[136, 64], [174, 64]], GRAY, 5) + L([[136, 98], [174, 98]], GRAY, 5) + L([[136, 132], [174, 132]], GRAY, 5)) + floor(188),
  solution: em('locked', 8, 66, 74) + em('key', 74, 62, 54) + em('unlocked', 120, 66, 74),
  compromise: T(38, 74, 58, '10') + T(162, 74, 58, '4') + T(100, 172, 74, '7', GREEN) + arrow(54, 90, 78, 116) + arrow(146, 90, 122, 116),
  // Wild weather
  storm: em('cloud-with-lightning-and-rain', 14, 0, 172) + L([[20, 186], [180, 186]], SEA, 8),
  lightning: R(0, 0, 200, 200, 20, '#33415c') + em('cloud', 30, -6, 140) + em('high-voltage', 52, 84, 104),
  thunder: em('cloud', 6, 26, 118) + ['M130 62q22 26 0 52', 'M148 46q36 42 0 84', 'M166 30q50 58 0 116'].map(d => `<path d="${d}" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`).join('') + em('ear', 50, 134, 62),
  wind: em('wind-face', 4, 16, 106) + em('leaf-fluttering-in-wind', 104, 84, 90),
  inside: em('house', 16, 10, 168) + em('cloud-with-rain', 0, 0, 58) + arrow(26, 186, 82, 164),
  safe: em('house', 40, 46, 124) + em('shield', 118, 104, 76) + em('cloud-with-lightning-and-rain', 0, 0, 74),
  predict: P('mei', 46, 188, 1, { arms: UP.point }) + em('sun-behind-cloud', 92, 100, 72) + `<path d="M84 14h100q12 0 12 12v44q0 12 -12 12H84q-12 0 -12 -12V26q0 -12 12 -12z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>` + em('cloud-with-rain', 106, 18, 60) + floor(188),
  warning: em('warning', 48, 4, 104) + em('mobile-phone', 70, 112, 62) + L([[56, 124], [46, 142], [56, 160]], RED, 6) + L([[146, 124], [156, 142], [146, 160]], RED, 6),
  shelter: em('tornado', 0, 0, 78) + `<path d="M28 116L100 60l72 56" fill="none" stroke="${WOOD}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>` + R(44, 112, 112, 78, 4, '#f6e8cf', `stroke="${WOOD}" stroke-width="6"`) + P('ana', 76, 186, .48) + P('leo', 104, 186, .48) + P('sam', 130, 186, .4),
  damage: em('derelict-house', 14, 22, 160) + em('dashing-away', 134, 0, 62),
  temperature: em('thermometer', 8, 28, 120) + em('fire', 124, 18, 58) + em('snowflake', 126, 118, 56),
  cause: em('cloud-with-rain', 2, 40, 78) + arrow(84, 88, 118, 88) + em('water-wave', 122, 52, 76),
  // Read a graph
  count: [0, 1, 2].map(i => em('frog', 14 + i * 60, 96, 52) + T(40 + i * 60, 82, 44, i + 1)).join(''),
  more: [0, 1, 2, 3, 4].map(i => em('red-apple', 16 + (i % 3) * 32, 40 + (i / 3 | 0) * 40, 34)).join('') + `<rect x="8" y="26" width="110" height="104" rx="14" fill="none" stroke="${RED}" stroke-width="6"/>` + [0, 1].map(i => em('red-apple', 132 + i * 32, 60, 34)).join('') + T(64, 178, 40, '5') + T(164, 178, 40, '2', GRAY),
  fewer: [0, 1, 2, 3, 4].map(i => em('closed-book', 8 + (i % 3) * 34, 40 + (i / 3 | 0) * 40, 34)).join('') + `<rect x="120" y="42" width="76" height="70" rx="14" fill="none" stroke="${RED}" stroke-width="6"/>` + [0, 1].map(i => em('closed-book', 124 + i * 34, 60, 34)).join('') + T(58, 178, 40, '5', GRAY) + T(158, 178, 40, '2'),
  same: [0, 1, 2].map(i => em('green-apple', 14, 14 + i * 46, 44) + em('green-apple', 142, 14 + i * 46, 44)).join('') + T(100, 104, 64, '=', RED) + T(36, 188, 36, '3') + T(164, 188, 36, '3'),
  graph: bars([50, 96, 130, 70]),
  most: bars([50, 130, 76, 40], ['#b9c6d3', RED, '#b9c6d3', '#b9c6d3']) + em('star', 66, 2, 44),
  fewest: bars([110, 90, 28, 130], ['#b9c6d3', '#b9c6d3', RED, '#b9c6d3']) + arrow(129, 84, 129, 130),
  total: T(100, 60, 50, '4 + 5') + L([[40, 80], [160, 80]], INK, 5) + T(100, 164, 88, '9', RED),
  compare: R(34, 62, 44, 110, 4, BLUE) + R(122, 102, 44, 70, 4, GOLD) + L([[20, 174], [180, 174]], INK, 5) + both(84, 116, 130) + em('eyes', 70, 4, 58),
  data: page(28, 16, 144, 168, [0, 1, 2, 3].map(i => em(['dog-face', 'cat-face', 'fish', 'bird'][i], 40, 26 + i * 38, 32) + T(130, 54 + i * 38, 32, [10, 7, 2, 1][i])).join('')),
  survey: page(66, 12, 124, 176, [0, 1, 2].map(i => T(86, 58 + i * 50, 34, '?', RED) + box(104, 34 + i * 50, 22, i !== 1) + box(140, 34 + i * 50, 22, i === 1)).join('')) + P('mei', 34, 190, .85, { arms: UP.point }),
  increase: line([[40, 150], [80, 120], [112, 104], [150, 52]], GREEN) + arrow(112, 104, 158, 42, GREEN),
  decrease: line([[40, 46], [80, 74], [112, 92], [150, 138]], RED) + arrow(112, 92, 158, 148, RED),
  percent: C(100, 92, 78, '#dfe7ee') + `<path d="M100 92V14a78 78 0 0 1 0 156z" fill="${BLUE}"/>` + T(140, 106, 30, '50%', '#fff') + T(60, 106, 30, '50%'),
  // What happens next?
  story: em('open-book', 24, 66, 152) + em('dragon-face', 28, 8, 66) + em('castle', 104, 6, 68),
  beginning: em('open-book', 60, 76, 120) + em('sunrise', 14, 8, 72) + arrow(54, 170, 82, 142),
  end: em('closed-book', 58, 66, 118) + em('sleeping-face', 14, 8, 68) + tick(136, 144, 44),
  lost: P('ana', 48, 186, 1.05, { sad: true, arms: UP.open }) + em('cat-face', 116, 62, 60) + `<circle cx="146" cy="92" r="44" fill="none" stroke="${GRAY}" stroke-width="5" stroke-dasharray="10 9"/>` + em('red-question-mark', 124, 4, 44) + floor(),
  title: book(em('kite', 74, 86, 68), R(68, 38, 78, 38, 5, '#fff', `stroke="${RED}" stroke-width="5"`) + T(107, 66, 24, 'Kite')) + arrow(176, 26, 152, 48),
  character: em('open-book', 20, 92, 160) + em('mouse', 62, 14, 82) + `<path d="M128 92L166 60" stroke="${GRAY}" stroke-width="9" stroke-linecap="round"/><path d="M118 82l20 24" stroke="${WOOD}" stroke-width="8" stroke-linecap="round"/>`,
  setting: R(8, 18, 184, 164, 14, '#24304f') + em('crescent-moon', 132, 24, 44) + em('star', 30, 32, 22) + em('star', 92, 24, 16) + R(8, 144, 184, 38, 10, '#2e6b4f') + em('hut', 38, 78, 84) + em('cow', 124, 114, 54),
  event: em('sailboat', 4, 66, 84) + em('sailboat', 84, 66, 84) + em('chequered-flag', 134, 6, 58) + em('star', 14, 8, 48) + L([[8, 158], [192, 158]], SEA, 12),
  ending: em('house', 98, 44, 98) + P('leo', 42, 184, .9, { arms: UP.wave }) + em('red-heart', 74, 28, 42) + T(100, 36, 34, 'End') + floor(184),
  brave: P('mei', 72, 188, 1.1, { arms: [DOWN, [[26, -66], [40, -66]]] }) + em('flashlight', 106, 96, 48) + em('spider', 136, 20, 54) + L([[163, 0], [163, 22]], GRAY, 3) + floor(188),
  conflict: talk(em('angry-face', 32, 16, 36), em('angry-face', 132, 16, 36)) + em('high-voltage', 82, 88, 38),
  resolve: pair({ arms: [DOWN, [[28, -70], [46, -66]]] }, { arms: [[[-28, -70], [-46, -66]], DOWNR] }, em('handshake', 62, 6, 76)),
  narrator: P('sam', 46, 190, 1.05, { arms: UP.hold }) + em('open-book', 22, 104, 50) + say(80, 16, 112, 84, em('castle', 86, 28, 42) + em('horse', 126, 28, 42) + write(94, 84, 80, 1)) + floor(190),
  // Then and now
  longago: em('candle', 10, 36, 72) + em('horse', 80, 60, 112) + arrow(150, 28, 66, 28) + floor(178),
  now: em('mobile-phone', 14, 36, 68) + em('automobile', 82, 66, 108) + tick(118, 8, 48) + floor(178),
  old: em('running-shoe', 16, 34, 164) + C(74, 124, 13, INK) + C(120, 108, 8, INK) + em('spider-web', 4, 4, 58),
  new: em('coat', 30, 34, 140) + em('sparkles', 118, 4, 72) + em('sparkles', 6, 20, 48),
  ride: em('bicycle', 34, 62, 132) + P('leo', 94, 146, .85, { legs: [[[8, -26], [6, -4]], [[16, -26], [22, -6]]], arms: [[[14, -72], [34, -66]], [[18, -70], [36, -62]]] }) + floor(188),
  change: strip(em('green-apple', 22, 64, 56), em('red-apple', 122, 64, 56)),
  past: em('envelope', 100, 88, 84) + em('candle', 14, 76, 92) + arrow(168, 34, 36, 34),
  present: em('spiral-calendar', 34, 56, 128) + arrow(100, 4, 100, 48) + T(100, 142, 40, 'now', RED),
  travel: em('airplane', 78, 0, 84) + em('locomotive', 4, 98, 86) + em('automobile', 104, 104, 86) + floor(188),
  invent: P('ana', 44, 188, .95, { arms: UP.point }) + em('robot', 88, 74, 104) + em('light-bulb', 60, 2, 56) + floor(188),
  history: em('scroll', 14, 38, 118) + em('classical-building', 104, 92, 90),
  century: T(100, 116, 92, '100') + T(100, 164, 36, 'years', RED) + em('hourglass-done', 70, 2, 44),
  population: city(26, 150, -14) + [24, 62, 100, 138, 176].map((x, i) => P(['ana', 'leo', 'mei', 'sam', 'tea'][i], x, 192, .5)).join(''),
  industry: em('factory', 6, 20, 126) + em('automobile', 116, 112, 74) + floor(184),
  invention: em('telephone', 40, 60, 120) + em('light-bulb', 14, 4, 60) + em('sparkles', 136, 10, 54),
  transform: strip(em('hut', 18, 60, 64), em('cityscape', 116, 58, 68)),
  opportunity: em('door', 58, 20, 142) + em('sparkles', 14, 6, 60) + P('mei', 44, 188, .95, { arms: UP.point }) + floor(188),
  // Healthy habits
  sleep: em('bed', 24, 74, 152) + em('zzz', 104, 14, 66) + em('crescent-moon', 20, 14, 52),
  wash: em('raising-hands', 40, 76, 118) + em('sweat-droplets', 14, 8, 66) + em('droplet', 98, 14, 50) + em('bubbles', 134, 40, 56),
  teeth: em('tooth', 14, 40, 100) + em('toothbrush', 92, 60, 100) + em('sparkles', 78, 4, 48),
  soap: em('soap', 28, 44, 144) + em('bubbles', 122, 0, 70),
  healthy: P('leo', 100, 190, 1.05, { arms: [[[-32, -84], [-22, -108]], [[32, -84], [22, -108]]] }) + em('red-apple', 6, 100, 54) + em('carrot', 140, 100, 54) + em('red-heart', 142, 8, 46),
  exercise: P('ana', 100, 178, 1.05, { arms: [[[-30, -100], [-34, -128]], [[30, -100], [34, -128]]], legs: [[[-18, -24], [-26, -2]], [[18, -24], [26, -2]]] }) + arrow(30, 150, 30, 72, GREEN) + arrow(170, 150, 170, 72, GREEN) + floor(190),
  habit: [0, 1, 2, 3, 4, 5].map(i => box(14 + (i % 3) * 62, 18 + (i / 3 | 0) * 62, 46, true)).join('') + em('open-book', 68, 134, 64),
  energy: em('battery', 8, 40, 112) + em('high-voltage', 104, 14, 84) + em('banana', 110, 112, 74),
  muscle: em('flexed-biceps', 20, 14, 162),
  heart: em('anatomical-heart', 40, 22, 120) + L([[8, 172], [58, 172], [74, 146], [94, 194], [112, 158], [122, 172], [192, 172]], RED, 6),
  stress: em('anxious-face-with-sweat', 44, 76, 114) + em('books', 4, 6, 62) + em('alarm-clock', 72, 4, 54) + em('high-voltage', 136, 10, 54),
  balance: em('balance-scale', 24, 60, 152) + em('books', 14, 26, 56) + em('soccer-ball', 132, 28, 52),
  affect: em('mobile-phone', 4, 46, 72) + arrow(78, 86, 112, 86) + em('yawning-face', 114, 44, 82),
  research: em('microscope', 6, 50, 112) + page(118, 56, 70, 104, write(130, 80, 46, 4, 18)) + em('magnifying-glass-tilted-left', 84, 4, 54),
  // Save the sea turtles
  ocean: R(0, 0, 200, 200, 20, SKY) + em('sun', 136, 8, 50) + R(0, 84, 200, 116, 0, SEA) + em('ship', 26, 32, 72) + em('fish', 34, 124, 50) + em('fish', 116, 134, 50),
  beach: beach(em('beach-with-umbrella', 84, 74, 108) + em('sun', 14, 8, 50) + em('bucket', 28, 132, 46)),
  crawl: beach(em('turtle', 72, 90, 104) + [0, 1, 2, 3].map(i => C(34 + i * 14, 170 + (i % 2) * 14, 4, '#c9a45c') ).join('') + arrow(66, 60, 18, 60)),
  shell: em('spiral-shell', 6, 60, 88) + em('turtle', 96, 60, 98) + arrow(150, 26, 150, 66),
  nest: em('nest-with-eggs', 18, 30, 164),
  protect: em('turtle', 22, 66, 112) + em('shield', 112, 78, 80) + em('umbrella', 40, 0, 74),
  hatch: em('hatching-chick', 22, 22, 156),
  danger: em('warning', 22, 14, 156),
  habitat: R(0, 0, 200, 200, 20, SKY) + R(0, 116, 200, 84, 0, SEA) + em('frog', 66, 88, 70) + em('lotus', 10, 118, 60) + em('sheaf-of-rice', 138, 56, 60) + em('fish', 134, 144, 46),
  survive: em('fish', 14, 74, 88) + em('droplet', 60, 8, 52) + em('beating-heart', 112, 60, 80),
  species: ['bird', 'eagle', 'owl', 'duck', 'parrot', 'flamingo'].map((n, i) => em(n, 8 + (i % 3) * 64, 28 + (i / 3 | 0) * 76, 58)).join(''),
  threat: beach(em('turtle', 14, 122, 66) + em('shopping-bags', 126, 116, 54) + em('beverage-box', 96, 142, 42) + em('warning', 108, 14, 64)),
  predator: em('eagle', 72, 4, 118) + em('mouse', 14, 132, 52) + arrow(92, 112, 68, 136) + floor(190),
  endangered: [0, 1, 2, 3, 4, 5].map(i => `<g opacity="${i === 4 ? 1 : .18}">${em('turtle', 8 + (i % 3) * 64, 28 + (i / 3 | 0) * 76, 58)}</g>`).join('') + `<circle cx="101" cy="133" r="38" fill="none" stroke="${RED}" stroke-width="6"/>`,
  // Plan a garden
  garden: R(10, 116, 180, 72, 10, '#8a5a3a') + ['tulip', 'sunflower', 'tulip', 'sunflower'].map((n, i) => em(n, 16 + i * 43, 62, 44)).join('') + ['carrot', 'carrot', 'carrot', 'carrot'].map((n, i) => em(n, 20 + i * 43, 132, 34)).join('') + em('sun', 142, 2, 50),
  long: `<path d="M14 100q22 -36 44 0t44 0t44 0t38 -8" fill="none" stroke="${GREEN}" stroke-width="18" stroke-linecap="round"/>` + C(184, 90, 12, GREEN) + C(187, 86, 3, INK) + both(14, 188, 156),
  short: em('pencil', 66, 40, 66) + both(68, 132, 148),
  tall: em('evergreen-tree', 74, 2, 178) + P('ana', 36, 186, .42) + arrow(178, 100, 178, 18) + arrow(178, 100, 178, 180) + floor(188),
  row: [0, 1, 2, 3].map(i => em('seedling', 6 + i * 48, 70, 46)).join('') + L([[8, 124], [192, 124]], '#8a5a3a', 14),
  measure: L([[24, 74], [176, 74]], RED, 12) + ruler(18, 104, 164, 12) + both(24, 176, 44, INK),
  length: R(24, 78, 152, 62, 6, '#c98242') + both(24, 176, 46) + `<rect x="24" y="78" width="152" height="62" rx="6" fill="none" stroke="${INK}" stroke-width="4"/>`,
  width: R(54, 28, 72, 128, 6, '#c98242', `stroke="${INK}" stroke-width="4"`) + C(114, 94, 5, GOLD) + both(54, 126, 178),
  inch: ruler(14, 96, 172, 4) + T(37, 154, 24, '1') + T(77, 154, 24, '2') + T(117, 154, 24, '3') + T(157, 154, 24, '4') + L([[20, 78], [60, 78]], RED, 9) + T(100, 58, 34, '1 inch', RED),
  plan: page(24, 20, 152, 160, box(38, 34, 22, true) + box(38, 72, 22) + box(38, 110, 22) + L([[74, 46], [158, 46]], GRAY, 6) + L([[74, 84], [158, 84]], GRAY, 6) + L([[74, 122], [130, 122]], GRAY, 6)) + em('pencil', 126, 122, 66),
  estimate: em('jar', 28, 40, 118) + Array.from({ length: 18 }, (_, i) => C(66 + (i % 6) * 8.4, 128 - (i / 6 | 0) * 13 + (i % 2) * 5, 5, RED)).join('') + T(160, 96, 34, '100') + T(164, 146, 48, '?', RED),
  area: R(24, 24, 150, 100, 0, '#d8efdf', `stroke="${INK}" stroke-width="5"`) + [1, 2, 3, 4].map(i => L([[24 + i * 30, 26], [24 + i * 30, 122]], GREEN, 3)).join('') + [1, 2].map(i => L([[26, 24 + i * 33.3], [172, 24 + i * 33.3]], GREEN, 3)).join('') + T(100, 168, 36, '5') + T(188, 86, 28, '3'),
  budget: em('dollar-banknote', 8, 6, 78) + page(88, 28, 104, 150, T(140, 66, 28, '$100') + write(102, 92, 78, 4, 20)) + em('pencil', 34, 108, 62),
  cost: em('hammer-and-wrench', 14, 20, 110) + `<g transform="rotate(-14 140 140)">${R(88, 116, 100, 52, 10, '#fff1c9', `stroke="${INK}" stroke-width="4"`) + C(102, 142, 5, INK) + T(144, 155, 36, '$12')}</g>`,
  afford: T(48, 60, 42, '$20', GREEN) + em('dollar-banknote', 14, 70, 72) + T(152, 60, 42, '$15') + em('hammer', 118, 70, 66) + tick(74, 134, 54),
  // What do you think?
  think: P('sam', 62, 190, 1.15, { arms: [DOWN, [[26, -86], [10, -98]]] }) + em('thought-balloon', 82, -4, 118) + em('dog-face', 114, 24, 50) + floor(190),
  because: em('smiling-face-with-heart-eyes', 4, 54, 78) + arrow(122, 92, 88, 92) + em('playground-slide', 124, 54, 74),
  better: em('glass-of-milk', 14, 60, 78) + em('beverage-box', 106, 42, 92) + em('star', 128, 2, 46) + em('thumbs-up', 70, 140, 52),
  favorite: em('pizza', 34, 52, 132) + em('red-heart', 122, 8, 66) + em('sparkles', 14, 14, 50),
  choose: em('red-circle', 12, 24, 72) + em('blue-circle', 116, 24, 72) + em('backhand-index-pointing-up', 118, 96, 88) + T(100, 74, 40, '?'),
  reason: em('red-question-mark', 4, 48, 84) + arrow(84, 92, 116, 92) + em('light-bulb', 116, 48, 80),
  opinion: P('ana', 50, 188, 1.05, { arms: UP.open }) + say(84, 14, 108, 72, em('thumbs-up', 90, 26, 46) + em('thumbs-down', 140, 26, 46)) + floor(188),
  prefer: em('red-apple', 14, 50, 96) + em('tangerine', 122, 82, 58) + em('red-heart', 40, 4, 48),
  persuade: P('mei', 46, 188, .95, { arms: UP.point }) + P('tea', 156, 188, .95) + say(60, 6, 74, 62, em('dog-face', 74, 12, 46)) + em('thumbs-up', 146, 14, 42) + floor(188),
  argument: em('speaking-head', 2, 58, 96) + page(104, 20, 86, 160, T(120, 58, 28, '1') + T(120, 106, 28, '2') + T(120, 154, 28, '3') + [48, 96, 144].map(y => L([[136, y], [178, y]], GRAY, 6)).join('')),
  evidence: page(20, 20, 120, 160, R(38, 92, 18, 66, 2, RED) + R(66, 62, 18, 96, 2, BLUE) + R(94, 110, 18, 48, 2, GOLD) + L([[32, 160], [128, 160]], INK, 4) + write(36, 40, 80, 1)) + em('magnifying-glass-tilted-left', 96, 84, 96),
  however: em('thumbs-up', 14, 44, 76) + em('thumbs-down', 112, 72, 76) + `<path d="M50 34C70 4 120 4 146 54" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>` + arrow(140, 44, 148, 62),
  // Rules and voting
  win: em('trophy', 38, 34, 124) + em('party-popper', 2, 0, 58) + em('star', 142, 6, 48),
  leader: P('ana', 150, 186, 1.1, { arms: UP.high, shirt: GOLD }) + P('leo', 90, 186, .8) + P('mei', 48, 186, .8) + P('sam', 14, 186, .8) + floor(),
  follow: em('duck', 112, 40, 80) + [0, 1, 2].map(i => em('baby-chick', 4 + i * 36, 96, 36)).join('') + arrow(24, 164, 150, 164),
  rule: page(26, 14, 148, 172, T(48, 58, 28, '1') + T(48, 106, 28, '2') + T(48, 154, 28, '3') + tick(64, 34, 32) + tick(64, 82, 32) + em('cross-mark', 64, 130, 32) + [50, 98, 146].map(y => L([[110, y], [158, y]], GRAY, 6)).join('')),
  fair: pair({}, {}, em('cookie', 28, 14, 50) + em('cookie', 124, 14, 50) + T(100, 54, 44, '=', RED)),
  vote: em('ballot-box-with-ballot', 40, 20, 140) + em('raised-hand', 4, 98, 70),
  community: em('house-with-garden', 2, 6, 78) + em('school', 114, 4, 82) + ['ana', 'leo', 'tea', 'mei', 'sam'].map((w, i) => P(w, 24 + i * 38, 190, .68)).join(''),
  decide: em('thinking-face', 58, 92, 86) + arrow(76, 84, 38, 48) + arrow(124, 84, 162, 48) + em('soccer-ball', 6, 0, 44) + em('chess-pawn', 150, 0, 44),
  law: em('scroll', 6, 24, 108) + em('balance-scale', 94, 78, 100),
  citizen: P('sam', 60, 190, 1.2, { arms: UP.hold }) + R(100, 58, 88, 60, 6, '#fff', `stroke="${INK}" stroke-width="4"`) + R(108, 66, 26, 30, 3, SKY) + C(121, 78, 7, '#c98d62') + write(142, 76, 36, 2, 16) + flag(110, 128, 72) + floor(190),
  right: em('speaking-head', 8, 50, 100) + em('shield', 104, 40, 88) + tick(126, 134, 44),
  represent: P('ana', 100, 126, .82, { arms: UP.open, shirt: GOLD }) + R(62, 126, 76, 12, 4, WOOD) + ['leo', 'mei', 'sam', 'tea'].map((w, i) => P(w, 28 + i * 48, 194, .4)).join('') + say(134, 4, 62, 44, em('light-bulb', 148, 8, 34)),
  debate: talk(em('thumbs-up', 32, 16, 36), em('thumbs-down', 132, 16, 36)) + R(30, 132, 44, 56, 4, WOOD) + R(126, 132, 44, 56, 4, WOOD),
  // Pictures that go with one text
  busgraph: bars([102, 68, 68], [GOLD, BLUE, RED], 40, 34, 14, 142) + em('bus', 38, 146, 38) + em('running-shoe', 86, 146, 38) + em('automobile', 134, 146, 38) + [6, 4, 4].map((n, i) => T(57 + i * 48, 142 - [102, 68, 68][i] - 6, 24, n)).join(''),
  petgraph: bars([110, 77, 22, 55], [RED, BLUE, GOLD, GRAY], 34, 30, 8, 148) + ['dog-face', 'cat-face', 'fish'].map((n, i) => em(n, 33 + i * 38, 154, 32)).join('') + em('cross-mark', 150, 156, 26) + [10, 7, 2, 5].map((n, i) => T(49 + i * 38, 148 - [110, 77, 22, 55][i] - 6, 22, n)).join(''),
  bikegraph: L([[46, 20], [46, 150], [184, 150]], INK, 5) + R(64, 95, 44, 53, 3, BLUE) + R(124, 42, 44, 106, 3, RED) + [90, 100, 110].map((n, i) => T(21, 156 - i * 54, 20, n)).join('') + T(86, 180, 24, 'May') + T(146, 180, 24, 'June'),
  rocketcity: city(8, 128, 58) + em('rocket', 104, 4, 92) + floor(186),
  bridge: R(0, 0, 200, 200, 20, SKY) + R(0, 150, 200, 50, 0, SEA) + `<path d="M20 120Q100 20 180 120" fill="none" stroke="${GRAY}" stroke-width="9"/>` + [50, 75, 100, 125, 150].map(x => L([[x, 118], [x, 120 - (1 - ((x - 100) / 80) ** 2) * 50]], GRAY, 4)).join('') + L([[4, 122], [196, 122]], '#5b6577', 12) + [30, 58, 86, 114, 142, 170].map((x, i) => P(['ana', 'leo', 'tea', 'sam', 'leo', 'mei'][i], x, 117, .33)).join(''),
};
