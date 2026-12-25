// Turns content.mjs and art.mjs into public/levels/2/, checking every item as it goes.
// --check compares with what is there and writes nothing.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { units as before } from '../level-1/content.mjs';
import { pics as oldPics } from '../level-1/art.mjs';
import { es as oldSpanish } from '../level-1/spanish.mjs';
import { lessonTitles, recall, spanish, units as youngerUnits } from './content.mjs';
import { older } from './older.mjs';
import { pics } from './art.mjs';

let seed = 11;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const fail = (message) => {
  throw new Error(message);
};

// Items
const items = {}; // what the site gets
const hidden = {}; // what only this file needs: avoid, blank, wrong
const add = (id, item, more = {}) => {
  for (const k of ['text', 'es', 'pic']) if (!item[k]) fail(`No ${k} for ${id}`);
  // The two versions share many entries, which must then be the same in both.
  if (items[id] && JSON.stringify([items[id], hidden[id]]) !== JSON.stringify([item, { avoid: [], ...more }])) fail(`Two different items called ${id}`);
  items[id] = item;
  hidden[id] = { avoid: [], ...more };
  return id;
};
const sentence = (unit, more) => ([text, es, pic, blank, wrong]) => {
  // The site hides the first match of the blank, so that must be the whole word.
  const at = text.indexOf(blank);
  if (at < 0 || /[a-z]/i.test((at ? text[at - 1] : ' ') + (text[at + blank.length] ?? ' '))) fail(`Bad blank "${blank}" in "${text}"`);
  if (wrong.length !== 2 || wrong.includes(blank)) fail(`Bad wrong words for "${text}"`);
  return add(`${unit}.${pic}`, { text, es, pic, kind: 'phrase', ...more }, { blank, wrong });
};
// Two versions of every lesson: content.mjs up to 5th grade, and older.mjs with what it takes from content.mjs.
const byPicture = (list) => (entry) => (typeof entry === 'string' ? (list.find((e) => e[2] === entry) ?? fail(`No entry ${entry}`)) : entry);
const olderUnits = youngerUnits.map((u) => {
  const { words, phrases = u.phrases, ...rest } = older[u.id];
  return { ...u, ...rest, words: words.map(byPicture(u.words)), phrases: phrases.map(byPicture(u.phrases)) };
});
const versions = [{ min: 0, max: 5, units: youngerUnits.map((u) => ({ ...u })) }, { min: 6, max: 12, units: olderUnits }];
for (const u of versions.flatMap((v) => v.units)) {
  u.w = u.words.map(([text, es, pic, o = {}]) => add(`${u.id}.${pic}`, { text, es, pic, kind: 'word', ...(o.say && { say: o.say }) }, { avoid: o.avoid ?? [] }));
  u.p = u.phrases.map(sentence(u.id));
  u.pages = u.story.pages.map(sentence(u.id, { review: true }));
  u.l = sentence(u.id)(u.link);
  u.c = u.contrast.map(sentence(u.id, { review: true }));
  u.a = add(`${u.id}.${u.act[2]}`, { text: u.act[0], es: u.act[1], pic: u.act[2], kind: 'phrase', review: true });
  // Level 1 words come back in the warm-ups, with Level 1's pictures.
  u.old = recall[u.id].map((from) => {
    const [unit, pic] = from.split('.');
    const [text, , o = {}] = before.find((b) => b.id === unit)?.words.find(([t, p = t]) => p === pic) ?? fail(`No Level 1 word ${from}`);
    return add(`old.${pic}`, { text, es: oldSpanish[from], pic, kind: 'word', review: true, ...(o.say && { say: o.say }) }, { avoid: o.avoid ?? [] });
  });
}
const sight = youngerUnits.flatMap((u) => u.sight);
if (new Set([...sight, ...before.flatMap((u) => u.sight)]).size !== sight.length + before.flatMap((u) => u.sight).length) fail('Repeated sight word');
const drawing = (id) => (id.startsWith('old.') ? oldPics : pics)[items[id].pic] ?? fail(`No picture for ${id}`);

/** All lessons for one version, with the grades they suit marked on every step. */
function makeLessons({ units, min, max }) {
  const old = units.flatMap((u) => u.old);
  // Steps
  const clash = (a, b) => hidden[a].avoid.includes(items[b].pic) || hidden[b].avoid.includes(items[a].pic) || items[a].text === items[b].text;
  /** The answer and two others, from the first pool that has enough, in a random order. */
  const three = (id, ...pools) => {
    const out = [id];
    for (const o of pools.flatMap(shuffle)) if (out.length < 3 && !out.includes(o) && !out.some((x) => clash(x, o))) out.push(o);
    return out.length === 3 ? shuffle(out) : fail(`Not enough choices for ${id}`);
  };
  const unitOf = (id) => units.find((u) => u.id === id.split('.')[0]);
  // Wrong answers for a sentence are its closest neighbors.
  const neighbors = (id) => {
    const u = unitOf(id);
    return u.c.includes(id) ? [u.c] : u.pages.includes(id) ? [u.pages] : [[...u.p, u.l], u.c];
  };
  const ask = (type, id, ...pools) => ({ type, id, choices: three(id, ...(pools.length ? pools : items[id].kind === 'phrase' ? neighbors(id) : id.startsWith('old.') ? [unitOfOld(id), old] : [unitOf(id).w])) });
  const unitOfOld = (id) => units.find((u) => u.old.includes(id)).old;
  const sayIt = (id) => ({ type: 'say', id });
  const learn = (id) => ({ type: 'learn', id });
  const cloze = (id) => ({ type: 'cloze', id, blank: hidden[id].blank, choices: shuffle([hidden[id].blank, ...hidden[id].wrong]) });
  const order = (id) => {
    const parts = items[id].text.split(' ');
    let tiles;
    do tiles = shuffle(parts);
    while (tiles.join() === parts.join());
    return { type: 'order', id, tiles };
  };
  const canSpell = (id) => /^[a-z]{3,8}$/.test(items[id].text);
  const spell = (id, copy) => ({ type: 'spell', id, copy, tiles: shuffle([...items[id].text]) });
  const pickSight = (word) => ({ type: 'sight', text: word, choices: shuffle([word, ...shuffle(sight.filter((s) => s[0] !== word[0])).slice(0, 2)]) });
  const question = (u, [page, text, es, answer, wrong], heard) => ({ type: 'question', id: `${u.id}.${page}`, ask: text, askEs: es, options: shuffle([answer, ...wrong]), answer, ...(heard && { heard }) });
  const sequence = (u) => ({ type: 'sequence', ids: u.pages });
  const short = (id) => items[id].text.split(' ').length <= 8;

  // Lessons
  const id = (u, day) => `2-${u.id}-${day}`;
  const lessons = units.flatMap((u) => {
    const wordDay = (day) => {
      const set = day === 1 ? u.w.slice(0, 4) : u.w.slice(4), known = day === 1 ? set : u.w;
      const [p, q] = day === 1 ? u.p.slice(0, 2) : u.p.slice(2), s = shuffle(set), letters = s.filter(canSpell);
      return [
        ...set.map(learn), ...shuffle(set).map((w) => ask('listen', w, known, u.w)),
        ask('read', s[0], known, u.w), ask('label', s[1], known, u.w), ...letters.slice(0, 1).map((w) => spell(w, true)), sayIt(s[2]),
        learn(p), learn(q), ask('listen', q), ask('listen', p), ask('read', p), cloze(q), order(short(p) ? p : q), sayIt(p), sayIt(q),
        ...(day === 2 ? [{ type: 'do', id: u.a }] : []),
      ];
    };
    const [c1, c2, c3] = shuffle(u.c), [q1, q2, q3] = u.story.questions, [g1, g2] = shuffle(u.pages);
    // Kindergarten hears the sentence that the others read.
    const third = ask('read', c3), heard = { ...third, type: 'listen', maxGrade: 0 };
    const story = [
      ...u.sight.map(pickSight), { type: 'story', title: u.story.title, titleEs: u.story.es, pages: u.pages },
      ask('listen', g1), ask('listen', g2), question(u, q1), question(u, q2), question(u, q3, true), sequence(u), sayIt(g1), sayIt(g2),
      learn(u.l), cloze(u.l), ...(items[u.l].text.split(' ').length <= 11 ? [order(u.l)] : []), sayIt(u.l),
      ask('listen', c1), ask('listen', c2), third, heard, { type: 'do', id: u.a },
    ];
    return [wordDay(1), wordDay(2), story].map((steps, i) => {
      const [title, es] = i === 2 ? [u.story.title, u.story.es] : lessonTitles[i + 1];
      return { id: id(u, i + 1), unit: u.id, day: i + 1, title, es, steps };
    });
  });
  // The check asks two things about each unit: a word, then a sentence or the story.
  lessons.push({
    id: '2-check', unit: 'check', day: 1, title: lessonTitles.check[0], es: lessonTitles.check[1], check: true,
    steps: units.flatMap((u, i) => {
      const [w] = shuffle(u.w), [c, d] = shuffle(u.c);
      const second = i % 2 ? [ask('listen', c)] : [question(u, u.story.questions[2 - (i % 3)]), { ...ask('listen', d), maxGrade: 0 }];
      return [ask(i % 2 ? 'read' : 'listen', w), ...second];
    }),
  });

  // Warm-ups (before a lesson) and reviews (after it). A student does one new lesson a day.
  const used = {}; // how often each thing has come up, so that the rarest goes next
  const count = (steps) => {
    for (const s of steps) for (const k of s.ids ?? s.pages ?? [s.id ?? s.text]) used[k] = (used[k] ?? 0) + 1;
    return steps;
  };
  const rarest = (pool, n) => shuffle(pool).sort((a, b) => (used[a] ?? 0) - (used[b] ?? 0)).slice(0, n);
  const match = (...pools) => {
    const ids = [];
    for (const w of pools.flat()) if (ids.length < 4 && !ids.includes(w) && !ids.some((x) => clash(x, w))) ids.push(w);
    return ids.length === 4 ? { type: 'match', ids: shuffle(ids) } : fail('Not enough to match');
  };
  lessons.forEach((l, n) => {
    if (l.check) return;
    const k = Math.floor(n / 3), u = units[k], done = units.slice(0, k);
    const wordsOf = (i) => { const w = units[Math.floor(i / 3)].w; return i % 3 === 0 ? w.slice(0, 4) : i % 3 === 1 ? w.slice(4) : w; };
    const known = [...new Set(Array.from({ length: n + 1 }, (_, i) => wordsOf(i)).flat())], today = wordsOf(n), earlier = done.flatMap((v) => v.w);
    const olderSight = done.flatMap((v) => v.sight), kinds = ['listen', 'read', 'label'];

    // Warm-up: Level 1 words that today's theme needs, then words from 1, 3, 6 and 12 lessons ago
    const w = [];
    const warm = (...steps) => w.push(...count(steps));
    if (l.day < 3) u.old.slice(l.day * 2 - 2, l.day * 2).forEach((o, i) => warm(ask(i ? 'read' : 'listen', o)));
    const back = [];
    for (const [ago, many] of [[1, 2], [3, 2], [6, 1], [12, 1]]) if (n >= ago) back.push(...rarest(wordsOf(n - ago).filter((x) => !back.includes(x)), many));
    back.forEach((x, i) => warm(ask(kinds[i % 3], x, unitOf(x).w.filter((y) => known.includes(y)), known)));
    if (n) {
      const phrases = l.day === 1 ? units[k - 1].p : l.day === 2 ? u.p.slice(0, 2) : u.p;
      const [a, b] = rarest(phrases, 2);
      warm(ask('listen', a), sayIt(b));
    }
    if (olderSight.length) warm(pickSight(rarest(olderSight, 1)[0]));
    l.warmup = w;

    // Review: today, then stories and sentences from the units already finished
    const r = [];
    const more = (...steps) => r.push(...count(steps));
    const t = rarest(today, 4);
    more(match(t, today, known), ask('listen', t[0], today, known), ask('label', t[1], today, known), sayIt(t[2]));
    const letters = rarest(today.filter(canSpell), 1);
    if (letters.length) more(spell(letters[0], false));
    const mine = l.day === 1 ? u.p.slice(0, 2) : l.day === 2 ? u.p : [...u.p, u.l];
    const [m1, m2] = rarest(mine, 2);
    more(ask('read', m1), cloze(m2), sayIt(m1));
    if (l.day === 3) more(...u.sight.map(pickSight), ...rarest(u.c, 2).map((c, i) => ask(i ? 'read' : 'listen', c)), sayIt(rarest(u.pages, 1)[0]));
    if (done.length) {
      const v = done[(n * 2 + 1) % done.length], qs = shuffle(v.story.questions);
      more({ type: 'story', title: v.story.title, titleEs: v.story.es, pages: v.pages }, question(v, qs[0]), question(v, qs[1], true), sequence(v), sayIt(rarest(v.pages, 1)[0]));
      const contrasts = done.flatMap((x) => x.c), [c1, c2, c3] = rarest(contrasts, 3);
      more(ask('listen', c1), ask('read', c2), order(c3), sayIt(c1));
      const [p1, p2, p3] = rarest(done.flatMap((x) => [...x.p, x.l]), 3);
      more(ask('listen', p1), cloze(p2), sayIt(p3));
      more(match(rarest(earlier, earlier.length)), pickSight(rarest(olderSight, 1)[0]), { type: 'do', id: rarest(done.map((x) => x.a), 1)[0] });
    } else more(match(u.old, old), ...rarest(old, 4).map((o, i) => ask(kinds[i % 3], o)), ...rarest(old, 2).map(sayIt));
    l.review = r;
  });
  const every = lessons.flatMap((l) => [l.steps, l.warmup ?? [], l.review ?? []]).flat();

  // The youngest students do not get steps that need reading or building sentences.
  for (const s of every) {
    const phrase = s.id && items[s.id].kind === 'phrase';
    if ((s.type === 'read' && phrase) || s.type === 'question' || s.type === 'cloze' || (s.type === 'spell' && (!s.copy || s.tiles.length > 4))) s.minGrade = 1;
    if (s.type === 'order') s.minGrade = s.tiles.length > 8 ? 4 : 1;
    if (units.some((u) => u.l === s.id)) s.minGrade = Math.max(s.minGrade ?? 0, 2);
  }
  for (const s of every) {
    s.minGrade = Math.max(min, s.minGrade ?? 0);
    s.maxGrade = Math.min(max, s.maxGrade ?? 12);
  }
  const suits = (steps) => steps?.filter((s) => s.minGrade <= s.maxGrade);
  return lessons.map((l) => ({ ...l, steps: suits(l.steps), warmup: suits(l.warmup), review: suits(l.review) }));
}
const [young, old] = versions.map(makeLessons);
const both = (a, b) => a && [...a, ...b];
const lessons = young.map((l, i) => ({ ...l, steps: both(l.steps, old[i].steps), warmup: both(l.warmup, old[i].warmup), review: both(l.review, old[i].review) }));
const every = lessons.flatMap((l) => [l.steps, l.warmup ?? [], l.review ?? []]).flat();

// Checks
const right = (s) => (s.type === 'sight' ? s.text : s.type === 'cloze' ? s.blank : s.type === 'question' ? s.answer : s.id);
const position = [0, 0, 0];
for (const s of every) {
  for (const k of s.ids ?? s.pages ?? (s.type === 'sight' ? [] : [s.id])) if (!items[k]) fail(`No item ${k}`);
  const list = s.choices ?? s.options;
  if (!list) continue;
  if (list.length !== 3 || new Set(list).size !== 3 || !list.includes(right(s))) fail(`Bad choices ${JSON.stringify(s)}`);
  position[list.indexOf(right(s))]++;
}

const doc = {
  level: 2, name: 'Emerging', version: 1, spanish, items, sight,
  units: versions[0].units.map((u, i) => {
    const o = versions[1].units[i], join = (a, b) => [...new Set([...a, ...b])];
    return { id: u.id, title: u.title, es: u.es, color: u.color, area: u.area, words: join(u.w, o.w), phrases: join([...u.p, u.l], [...o.p, o.l]), sight: u.sight };
  }),
  lessons,
};
const out = new URL('../../public/levels/2/', import.meta.url);
const files = { 'level.json': `${JSON.stringify(doc, null, 1)}\n` };
for (const k of Object.keys(items)) files[`pictures/${items[k].pic}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${drawing(k)}</svg>\n`;
if (Object.keys(files).length !== Object.keys(items).length + 1) fail('Two items share a picture');
const read = (f) => {
  try {
    return readFileSync(new URL(f, out), 'utf8');
  } catch {
    return null;
  }
};
if (process.argv.includes('--check')) {
  const stale = Object.keys(files).filter((f) => read(f) !== files[f]);
  if (stale.length) fail(`Out of date, run "npm run content": ${stale.join(', ')}`);
} else {
  mkdirSync(new URL('pictures/', out), { recursive: true });
  for (const [f, body] of Object.entries(files)) writeFileSync(new URL(f, out), body);
}
const size = (key, grade) => lessons.map((l) => l[key]?.filter((s) => (s.minGrade ?? 0) <= grade && grade <= (s.maxGrade ?? 12)).length ?? '-').join(' ');
const grades = [0, 5, 12];
console.log({
  items: Object.keys(items).length, words: versions.map((v) => new Set(v.units.flatMap((u) => u.w)).size), sight: sight.length, lessons: lessons.length, rightAnswerPosition: position,
  leastUsedWord: versions.map((v) => Math.min(...v.units.flatMap((u) => u.w).map((w) => every.filter((s) => s.maxGrade >= v.min && s.minGrade <= v.max && (s.ids ?? [s.id]).includes(w)).length))),
  ...Object.fromEntries(['steps', 'warmup', 'review'].flatMap((k) => grades.map((g) => [`${k}, grade ${g}`, size(k, g)]))),
});
