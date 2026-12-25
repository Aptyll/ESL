// Turns content.mjs, spanish.mjs and art.mjs into public/levels/1/, checking every item as it goes.
// --check compares with what is there and writes nothing.
import { units } from './content.mjs';
import { mix } from './mix.mjs';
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
const mixes = mix.map(([after, group, text, pic, spanish, blank, wrong]) => {
  const id = `mix.${pic}`, unit = units.findIndex(u => u.id === after);
  if (unit < 0 || items[id]) fail('bad mix ' + id);
  items[id] = { text, es: spanish, pic, kind: 'phrase', review: true, avoid: [], blank, wrong };
  return { id, unit, group };
});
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

// Warm-ups (before a lesson) and reviews (after it). A student does one new lesson a day.
const used = {};           // how often each word or sentence has come up, so that the rarest goes next
const count = steps => { for (const s of steps) for (const id of s.ids ?? [s.id ?? s.text]) used[id] = (used[id] || 0) + 1; return steps; };
const rarest = (pool, n) => shuffle(pool).sort((a, b) => (used[a] || 0) - (used[b] || 0)).slice(0, n);
const clash = (a, b) => items[a].avoid.includes(items[b].pic) || items[b].avoid.includes(items[a].pic);
const match = pools => {
  const ids = [];
  for (const id of pools.flat()) if (ids.length < 4 && !ids.includes(id) && !ids.some(x => clash(x, id))) ids.push(id);
  if (ids.length < 4) fail('not enough to match');
  return { type: 'match', ids: shuffle(ids) };
};
const cloze = id => ({ type: 'cloze', id, blank: items[id].blank, choices: shuffle([items[id].blank, ...items[id].wrong]) });
lessons.forEach((l, n) => {
  if (l.check) return;
  const k = units.findIndex(u => u.id === l.unit), u = units[k], half = u.w.length / 2;
  const today = l.day === 1 ? u.w.slice(0, half) : l.day === 2 ? u.w.slice(half) : u.w;
  const wordsOf = i => { const v = units[i / 3 | 0], h = v.w.length / 2; return i % 3 === 0 ? v.w.slice(0, h) : i % 3 === 1 ? v.w.slice(h) : v.w; };
  const known = i => [...new Set(Array.from({ length: i }, (_, j) => wordsOf(j)).flat())];
  const doneUnits = units.slice(0, l.day === 3 ? k + 1 : k), oldPhrases = units.slice(0, k).flatMap(v => v.p), oldSight = units.slice(0, k).flatMap(v => v.sight.map(w => [w, v]));
  const near = (id, pool) => three(id, pool.filter(x => x.split('.')[0] === id.split('.')[0]), pool);
  const ask = (type, id, pool) => ({ type, id, choices: near(id, pool) });
  const phrase = (type, id) => ({ type, id, choices: three(id, units.find(v => v.p.includes(id)).p) });
  const sightStep = () => { const [w] = rarest(oldSight.map(x => x[0]), 1); return pickSight(w, oldSight.find(x => x[0] === w)[1]); };

  // Warm-up: yesterday, then 3, 6 and 12 lessons ago
  l.warmup = [];
  if (n) {
    const pool = known(n), ids = [];
    for (const [back, many] of [[1, 3], [3, 2], [6, 2], [12, 1]]) if (n - back >= 0) ids.push(...rarest(wordsOf(n - back).filter(id => !ids.includes(id)), many));
    l.warmup.push(...shuffle(ids).map((id, i) => ask(['listen', 'read', 'label'][i % 3], id, pool)));
    count(l.warmup);
    if (oldSight.length) l.warmup.push(...count([sightStep()]));
    if (oldPhrases.length) { const [a, b] = rarest(oldPhrases, 2); l.warmup.push(...count([phrase('listen', a), { type: 'say', id: b }])); }
    else l.warmup.push(...count([{ type: 'say', id: ids[0] }]));
  }

  // Review
  const pool = known(n + 1), t = rarest(today, 4), older = known(k * 3), r = [];
  const add = (...s) => r.push(...count(s));
  add(match([t, shuffle(today), rarest(pool, pool.length)]));
  add(ask('listen', t[0], pool), ask('label', t[1], pool), ask('listen', t[2], pool), ask('read', t[3], pool));
  add({ type: 'say', id: t[1] }, { type: 'say', id: t[2] });
  const ready = mixes.filter(m => m.unit < doneUnits.length), choice = m => three(m.id, ready.filter(x => x.group === m.group).map(x => x.id), ready.map(x => x.id));
  if (ready.length) {
    const byUse = ids => rarest(ids, ids.length).map(id => ready.find(m => m.id === id));
    const fresh = byUse(ready.map(m => m.id)), [a, b, c, d] = fresh;
    add({ type: 'listen', id: a.id, choices: choice(a) }, { type: 'read', id: b.id, choices: choice(b) }, cloze(c.id), order(d.id), { type: 'say', id: a.id }, { type: 'say', id: b.id });
  }
  if (l.day === 3) add(...u.sight.map(w => pickSight(w, u)));
  else if (oldSight.length) add(sightStep(), sightStep());
  if (oldPhrases.length) { const [a, b] = rarest(oldPhrases, 2); add(phrase('read', a), { type: 'say', id: b }); }
  if (older.length) add(match([rarest(older, older.length)]));
  const [sp] = rarest(today.filter(id => single(id) && items[id].text.length <= 7), 1);
  if (sp) add(spell(sp, false));
  if (u.act) add(...rarest(l.day === 3 ? u.p : today, 2).map(id => ({ type: 'do', id })));
  // Fill up to 26 steps: more new sentences, then more practice of today's words and older ones
  if (ready.length > 3) {
    const [a, b, c] = rarest(ready.map(m => m.id).filter(id => !r.some(s => s.id === id)), 3).map(id => ready.find(m => m.id === id));
    if (c) add({ type: 'listen', id: a.id, choices: choice(a) }, order(b.id), { type: 'say', id: b.id }, { type: 'listen', id: c.id, choices: choice(c) });
  }
  const kinds = ['read', 'say', 'listen', 'label'];
  for (let i = 0; r.length < 26; i++) {
    const type = kinds[i % 4], from = i % 2 && older.length ? older : today;
    const [id] = rarest(from.filter(id => !r.some(s => s.id === id && s.type === type)), 1);
    if (id) add(type === 'say' ? { type, id } : ask(type, id, pool)); else if (i > 40) break;
  }
  l.review = r;
});
const every = lessons.flatMap(l => [l.steps, l.warmup ?? [], l.review ?? []]);

// Kindergarten does not get steps that need reading a sentence or spelling a long word.
for (const s of every.flat())
  if (s.type === 'cloze' || s.type === 'order' || (s.type === 'spell' && (!s.copy || s.tiles.length > 4))) s.minGrade = 1;

// Checks
let q = 0;
for (const s of every.flat()) {
  if (s.type === 'match') { if (new Set(s.ids.map(i => items[i].text)).size !== 4) fail('bad match'); continue; }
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
const pos = [0, 0, 0]; for (const s of every.flat()) if (s.choices) pos[s.choices.indexOf(s.type === 'sight' ? s.text : s.type === 'cloze' ? s.blank : s.id)]++;
const seen = {}; for (const s of lessons.flatMap(l => [...(l.warmup ?? []), ...l.steps, ...(l.review ?? [])])) for (const id of s.ids ?? [s.id ?? s.text]) seen[id] = (seen[id] || 0) + 1;
const least = ids => ids.map(id => [seen[id] || 0, id]).sort((a, b) => a[0] - b[0]);
const words = units.flatMap(u => u.w);
console.log({ words: words.length, sentences: units.flatMap(u => u.p).length, newSentences: mixes.length, sight: sight.length, lessons: lessons.length, choiceQuestions: q, rightAnswerPosition: pos,
  lesson: lessons.map(l => l.steps.length).join(' '), warmup: lessons.map(l => l.warmup?.length ?? '-').join(' '), review: lessons.map(l => l.review?.length ?? '-').join(' '),
  timesEachWordIsUsed: { least: least(words).slice(0, 4), average: Math.round(words.reduce((n, id) => n + seen[id], 0) / words.length) },
  leastUsedSentences: least([...units.flatMap(u => u.p), ...mixes.map(m => m.id)]).slice(0, 5), leastUsedSight: least(sight).slice(0, 3) });
