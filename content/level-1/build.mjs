// Turns content.mjs, spanish.mjs and art.mjs into public/levels/1/, checking every item as it goes.
// --check compares with what is there and writes nothing.
import { units } from './content.mjs';
import { pics } from './art.mjs';
import { es, unitTitles, lessonTitles, status } from './spanish.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fail = m => { throw new Error(m); };
const items = {};           // id -> {text, pic, avoid, unit}
const sight = units.flatMap(u => u.sight);
if (new Set(sight).size !== sight.length) fail('repeated sight word');
for (const u of units) {
  u.w = u.words.map(([text, pic = text, o = {}]) => { const id = `${u.id}.${pic}`; items[id] = { text, pic, kind: 'word', avoid: o.avoid || [], ...(o.say && { say: o.say }) }; return id; });
  u.p = u.phrases.map(([text, pic, blank, wrong]) => { const id = `${u.id}.${pic}`; if (items[id]) fail('dup ' + id); items[id] = { text, pic, kind: 'phrase', avoid: [], blank, wrong }; return id; });
}
for (const [id, i] of Object.entries(items)) { i.es = es[id] || fail('no Spanish for ' + id); }
for (const id of Object.keys(es)) items[id] || fail('extra Spanish ' + id);
for (const [id, i] of Object.entries(items)) pics[i.pic] || fail('no picture for ' + id);

// Wrong answers come from words already taught (first) before words still to come (rest).
const three = (id, first, rest = []) => {
  const out = [id];
  for (const o of [...shuffle(first), ...shuffle(rest)]) {
    if (out.length === 3) break;
    if (out.includes(o)) continue;
    const c = items[o];
    if (out.some(x => items[x].avoid.includes(c.pic) || c.avoid.includes(items[x].pic) || items[x].pic === c.pic || items[x].text === c.text)) continue;
    out.push(o);
  }
  if (out.length < 3) fail('not enough choices for ' + id);
  return shuffle(out);
};
const single = id => /^[a-z]+$/i.test(items[id].text);
const spell = (id, copy) => ({ type: 'spell', id, copy, tiles: shuffle(items[id].text.split('')) });
const order = id => {
  const parts = items[id].text.split(' ');
  let tiles; do tiles = shuffle(parts); while (tiles.join() === parts.join());
  return { type: 'order', id, tiles };
};
const pickSight = (w, u) => ({ type: 'sight', text: w, choices: shuffle([w, ...shuffle(sight.filter(s => s !== w && !u.sight.includes(s) && s[0].toLowerCase() !== w[0].toLowerCase())).slice(0, 2)]) });

const lessons = units.flatMap((u, n) => {
  const half = u.w.length / 2, prev = units[n - 1];
  const day = (set, d) => {
    const seen = d === 1 ? set : u.w;
    const s = shuffle(set), short = s.filter(i => single(i) && items[i].text.length <= 8), copy = short.length ? short : s.filter(single);
    const old = prev ? shuffle(prev.w).slice(0, 2) : [];
    return [
      ...set.map(id => ({ type: 'learn', id })),
      ...shuffle(set).map(id => ({ type: 'listen', id, choices: three(id, seen, u.w) })),
      { type: 'read', id: s[0], choices: three(s[0], seen, u.w) }, { type: 'read', id: s[1], choices: three(s[1], seen, u.w) },
      { type: 'label', id: s[2], choices: three(s[2], seen, u.w) },
      ...(copy.length ? copy.slice(0, 2).map(i => spell(i, true)) : [order(s.find(i => items[i].text.includes(' ')))]),
      ...(u.act ? shuffle(set).slice(0, 3).map(id => ({ type: 'do', id })) : [{ type: 'say', id: s[3] }]), { type: 'say', id: s[0] },
      ...old.map((id, k) => k ? { type: 'read', id, review: true, choices: three(id, prev.w) } : { type: 'listen', id, review: true, choices: three(id, prev.w) }),
    ];
  };
  const p = shuffle(u.p), chk = shuffle(u.w);
  const third = [
    ...u.p.map(id => ({ type: 'learn', id })),
    ...p.slice(0, 3).map(id => ({ type: 'listen', id, choices: three(id, u.p) })),
    ...u.sight.map(w => pickSight(w, u)),
    ...[p[3], p[0]].map(id => ({ type: 'cloze', id, blank: items[id].blank, choices: shuffle([items[id].blank, ...items[id].wrong]) })),
    { type: 'read', id: p[1], choices: three(p[1], u.p) },
    order(p[2]), ...(u.act ? shuffle(u.p).slice(0, 3).map(id => ({ type: 'do', id })) : [{ type: 'say', id: p[0] }]), { type: 'say', id: p[3] },
    { type: 'listen', id: chk[0], choices: three(chk[0], u.w) }, { type: 'label', id: chk[1], choices: three(chk[1], u.w) }, 
    ...(chk.find(i => single(i) && items[i].text.length <= 6) ? [spell(chk.find(i => single(i) && items[i].text.length <= 6), false)] : []),
  ];
  return [['Words 1', day(u.w.slice(0, half), 1)], ['Words 2', day(u.w.slice(half), 2)], ['Sentences', third]]
    .map(([title, steps], d) => ({ id: `${u.id}-${d + 1}`, unit: u.id, day: d + 1, title, steps }));
});
const chk = units.flatMap(u => { const [a, b] = shuffle(u.w); return [{ type: 'listen', id: a, choices: three(a, u.w) }, { type: 'read', id: b, choices: three(b, u.w) }]; });
lessons.push({ id: 'check', unit: 'check', day: 1, title: 'Level 1 check', check: true, steps: chk });

for (const l of lessons) l.es = lessonTitles[l.title] || fail('no Spanish title');

// Kindergarten does not get steps that need reading a sentence or spelling a long word.
for (const l of lessons) for (const s of l.steps)
  if (s.type === 'cloze' || s.type === 'order' || (s.type === 'spell' && (!s.copy || s.tiles.length > 4))) s.minGrade = 1;

// Checks
let q = 0;
for (const l of lessons) for (const s of l.steps) {
  if (s.type !== 'sight' && !items[s.id]) fail('missing ' + s.id);
  if (s.choices) { q++; if (s.choices.length !== 3 || new Set(s.choices).size !== 3) fail('bad choices ' + JSON.stringify(s)); const right = s.type === 'sight' ? s.text : s.type === 'cloze' ? s.blank : s.id; if (!s.choices.includes(right)) fail('no right answer'); }
  if (s.type === 'cloze' && !items[s.id].text.includes(s.blank)) fail('blank not in sentence ' + s.id);
}
const text = Object.values(items);
const doc = { level: 1, name: 'Entering', version: 1, spanish: status, items, sight,
  units: units.map(u => ({ id: u.id, title: u.title, es: unitTitles[u.id], color: u.color, area: u.area, words: u.w, phrases: u.p, sight: u.sight })), lessons };
const out = new URL('../../public/levels/1/', import.meta.url);
const files = { 'level.json': JSON.stringify(doc, null, 1) + '\n' };
for (const i of text) files[`pictures/${i.pic}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${pics[i.pic]}</svg>\n`;
const read = f => { try { return readFileSync(new URL(f, out), 'utf8'); } catch { return null; } };
if (process.argv.includes('--check')) {
  const old = Object.keys(files).filter(f => read(f) !== files[f]);
  if (old.length) fail(`Out of date, run "npm run content": ${old.join(', ')}`);
} else {
  mkdirSync(new URL('pictures/', out), { recursive: true });
  for (const [f, body] of Object.entries(files)) writeFileSync(new URL(f, out), body);
}
const pos = [0, 0, 0]; for (const l of lessons) for (const s of l.steps) if (s.choices) pos[s.choices.indexOf(s.type === 'sight' ? s.text : s.type === 'cloze' ? s.blank : s.id)]++;
console.log({ words: text.filter(t => t.kind === 'word').length, phrases: text.filter(t => t.kind === 'phrase').length, sight: sight.length, lessons: lessons.length, steps: lessons.map(l => l.steps.length).join(' '), choiceQuestions: q, rightAnswerPosition: pos,
  types: lessons.flatMap(l => l.steps).reduce((a, s) => (a[s.type] = (a[s.type] || 0) + 1, a), {}) });
