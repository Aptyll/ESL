// Builds a level whose lessons come in versions by grade (Level 3 and up), checking every item as it goes.
// Each level's own build.mjs gives its words, texts and pictures. With --check on the command line it
// compares with what is in public/levels/ and writes nothing.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

/**
 * level, name   the level's number and WIDA name
 * seed          any number. It fixes the order of the choices, so that a rebuild changes nothing
 * bands         the versions: { a: { min, max, texts } }, by lowest and highest grade
 * pictureBands  versions whose word questions use pictures. The others use meanings
 * units         topics and words, see level-3/words.mjs
 * pics          pictures by name
 * textPics      pictures beside the texts, by topic and version: [listening, reading]. A text's own `pic` comes first
 * finalTexts    the texts of the check, by version
 * alike         groups of pictures too alike to be a wrong answer for each other
 * matchPictures false when most words are too abstract for a picture. Only the pictureBands then match words with pictures
 * loose         quoted words in an explanation that name a word rather than quote the text
 */
export function buildLevel({ level, name, seed, bands, pictureBands = ['a'], units, pics, textPics, finalTexts, alike = [], loose = [], matchPictures = true }) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuffle = x => { x = [...x]; for (let i = x.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const fail = m => { throw new Error(m); };

  const items = {};
  for (const u of units) {
    u.by = Object.fromEntries(Object.keys(bands).map(g => [g, []]));
    for (const [key, [groups, es, mean, use, wrong, text = key]] of Object.entries(u.words)) {
      const id = `${u.id}.${key}`, at = use.indexOf(text);
      if (at < 0 || /\w/.test(use[at - 1] ?? '') || /\w/.test(use[at + text.length] ?? '')) fail(`"${text}" is not a word in: ${use}`);
      if (use.indexOf(text, at + 1) >= 0) fail(`"${text}" twice in: ${use}`);
      if (new RegExp(`\\b${text}\\b`, 'i').test(mean)) fail(`meaning gives away ${text}`);
      if (Object.values(items).some(i => i.text === text)) fail(`repeated word ${text}`);
      if (wrong.length !== 2 || wrong.includes(text)) fail(`wrong answers of ${text}`);
      items[id] = { text, es, mean, use, pic: key, kind: 'word' };
      items[`${id}.use`] = { text: use, pic: key, kind: 'phrase', blank: text, wrong };
      for (const g of groups) u.by[g].push(id);
    }
    for (const g in bands) if (u.by[g].length !== 6) fail(`${u.id} ${g} has ${u.by[g].length} words`);
  }

  const word = id => ({ type: 'learn', id });
  const sentence = id => `${id}.use`;
  const say = id => ({ type: 'say', id });
  const cloze = id => { const i = items[sentence(id)]; return { type: 'cloze', id: sentence(id), blank: i.blank, choices: shuffle([i.blank, ...i.wrong]), minGrade: 1 }; };
  const match = ids => ({ type: 'match', ids: shuffle(ids).slice(0, 4) });
  /** The start of a review: words to match with pictures, or questions about two words where pictures would only be a guess. */
  const recap = (g, toMatch, toAsk) => (matchPictures || pictureBands.includes(g) ? [match(toMatch)] : toAsk.slice(0, 2).map((id, i) => ask(g, id, toAsk, i)));
  const clash = (x, y) => alike.some(g => g.includes(items[x].pic) && g.includes(items[y].pic));
  const others = (id, near, far, ok = () => true) => {
    const out = [];
    for (const o of [...shuffle(near), ...shuffle(far)]) if (out.length < 2 && o !== id && !out.includes(o) && ok(id, o) && out.every(x => ok(x, o))) out.push(o);
    return out.length === 2 ? out : fail(`not enough choices for ${id}`);
  };
  /** What asks about one word: pictures for the youngest, meanings for the others. */
  const ask = (g, id, near, i) => {
    const all = units.flatMap(u => u.by[g]);
    if (!pictureBands.includes(g)) return { type: 'meaning', id, options: shuffle([id, ...others(id, near, all)]).map(x => items[x].text) };
    return { type: ['listen', 'label', 'listen', 'read'][i % 4], id, choices: shuffle([id, ...others(id, near, all, (x, y) => !clash(x, y))]) };
  };
  const text = (type, key, t, pic) => t.q.map(([question, answer, wrong, why], part) => {
    if (wrong.length !== 2 || new Set([answer, ...wrong]).size !== 3) fail(`choices of ${question}`);
    const source = `${t.title ?? ''} ${t.text}`.replace(/\s+/g, ' ');
    for (const [, quote] of why.matchAll(/"([^"]+)"/g))
      if (!source.toLowerCase().includes(quote.replace(/[.,!?]$/, '').toLowerCase()) && !question.includes(quote) && !named.has(quote)) fail(`Not in the text: "${quote}" (${key})`);
    return { type, key: `${key}-${part + 1}`, title: t.title ?? '', text: t.text, pic: t.pic ?? pic, part, question, answer, options: shuffle([answer, ...wrong]), why };
  });
  const named = new Set(loose);
  const order = (id, t, first = false) => {
    items[id] ??= { text: t, pic: '', kind: 'phrase' };
    const parts = t.split(' ');
    let tiles; do tiles = shuffle(parts); while (tiles.join() === parts.join());
    return { type: 'order', id, tiles, minGrade: 1 };
  };
  const forBand = (g, steps) => steps.map(s => ({ ...s, minGrade: Math.max(bands[g].min, s.minGrade ?? 0), maxGrade: bands[g].max }));

  const lessons = [];
  const add = (unit, day, title, es, build, more = {}) => {
    const l = { id: `${level}-${unit}${day ? `-${day}` : ''}`, unit, day: day || 1, title, es, ...more, warmup: [], steps: [], review: [] };
    for (const g in bands) {
      const parts = build(g, bands[g].texts);
      for (const part of ['warmup', 'steps', 'review']) l[part].push(...forBand(g, parts[part] ?? []));
    }
    if (more.check) { delete l.warmup; delete l.review; }
    lessons.push(l);
  };

  // How often each word has come up in warm-ups and reviews, so that the rarest goes next
  const used = {};
  const rarest = (ids, n) => { const out = shuffle(ids).sort((x, y) => (used[x] ?? 0) - (used[y] ?? 0)).slice(0, n); for (const x of out) used[x] = (used[x] ?? 0) + 1; return out; };

  units.forEach((u, n) => {
    const known = g => units.slice(0, n).flatMap(v => v.by[g]);
    const before = (g, n2) => (known(g).length ? rarest(known(g), n2) : []);
    const warmup = (g, ids) => ids.map((id, i) => (i % 3 === 2 ? cloze(id) : ask(g, id, known(g).length ? known(g) : u.by[g], i)));
    const unitText = (g, t) => t[u.id] ?? fail(`no ${g} texts for ${u.id}`);
    const key = (g, k) => `${level}-${u.id}-${g}-${k}`;
    const pic = (g, k) => textPics[u.id][g][k];

    add(u.id, 1, 'New words', 'Palabras nuevas', g => {
      const ids = u.by[g], s = shuffle(ids);
      return {
        warmup: warmup(g, before(g, 5)),
        steps: [
          ...ids.slice(0, 3).map(word), ...shuffle(ids.slice(0, 3)).map((id, i) => ask(g, id, ids, i)),
          ...ids.slice(3).map(word), ...shuffle(ids.slice(3)).map((id, i) => ask(g, id, ids, i + 1)),
          ...s.slice(0, 3).map(cloze), say(sentence(s[3])), say(sentence(s[4])),
        ],
        review: [...recap(g, ids, s), ...before(g, 4).map((id, i) => ask(g, id, known(g), i)), ...s.slice(3).map(cloze), say(sentence(s[0])), say(sentence(s[5])), ...before(g, 2).map(id => say(sentence(id)))],
      };
    });
    add(u.id, 2, 'Listen and read', 'Escuchar y leer', (g, t) => {
      const x = unitText(g, t), s = shuffle(u.by[g]);
      return {
        warmup: warmup(g, s.slice(0, 3)),
        steps: [...text('talk', key(g, 'talk'), x.talk, pic(g, 0)), ...text('passage', key(g, 'read'), x.read, pic(g, 1)), order(key(g, 'join1'), x.order[0]), say(key(g, 'join1'))],
        review: [...recap(g, [...s.slice(2, 5), known(g).at(-1) ?? s[0]], s), ...s.slice(3).map((id, i) => ask(g, id, u.by[g], i)), ...before(g, 4).map(cloze), ...before(g, 2).map(id => say(sentence(id)))],
      };
    });
    add(u.id, 3, 'Speak and write', 'Hablar y escribir', (g, t) => {
      const x = unitText(g, t), s = shuffle(u.by[g]);
      const { prompt, starter = '', words, check, example } = x.write;
      // `source: true` lets the student open the reading again while they speak or write about it.
      const source = task => (task.source ? { source: { title: x.read.title, text: x.read.text } } : {});
      return {
        warmup: warmup(g, s.slice(3)),
        steps: [
          order(key(g, 'join2'), x.order[1]), say(key(g, 'join2')),
          ...x.tell.map((task, i) => ({ type: 'tell', key: key(g, `tell-${i + 1}`), question: task.q, starter: task.starter ?? '', words: task.words, model: task.model, ...source(task) })),
          { type: 'compose', key: key(g, 'write'), prompt, starter, words, checklist: check, example, ...source(x.write) },
        ],
        // The first topic has no earlier words to bring back, so its own sentences are said again.
        review: [...s.slice(0, 3).map(cloze), ...(n ? [] : s.slice(3).map(id => say(sentence(id)))), ...before(g, 5).map((id, i) => ask(g, id, known(g), i)), ...before(g, 3).map(id => say(sentence(id)))],
      };
    });
    // Every sentence starter must be how the example begins, so that students can follow it.
    for (const g in bands) {
      const x = unitText(g, bands[g].texts);
      const plain = s => s.toLowerCase().replace(/[.,!?]/g, '');
      if (!plain(x.write.example).startsWith(plain(x.write.starter ?? ''))) fail(`example of ${u.id} ${g} does not begin with its starter`);
      for (const m of x.tell) if (!plain(m.model).startsWith(plain(m.starter ?? ''))) fail(`model of "${m.q}" does not begin with "${m.starter}"`);
    }
  });

  add('check', 0, `Level ${level} check`, `Prueba del nivel ${level}`, g => {
    const picked = units.map(u => shuffle(u.by[g])[0]);
    return { steps: [
      ...picked.slice(0, 7).map((id, i) => ask(g, id, units.flatMap(u => u.by[g]), i)), ...picked.slice(7).map(cloze),
      ...text('talk', `${level}-check-${g}-talk`, finalTexts[g].talk), ...text('passage', `${level}-check-${g}-read`, finalTexts[g].read),
    ] };
  }, { check: true });

  // Checks on the finished lessons
  const every = lessons.flatMap(l => [...(l.warmup ?? []), ...l.steps, ...(l.review ?? [])]);
  const wordCount = t => t.split(/\s+/).length;
  let questions = 0, longest = 0;
  const place = [0, 0, 0];
  for (const s of every) {
    for (const id of s.ids ?? (s.id ? [s.id, ...(s.type === 'cloze' ? [] : (s.choices ?? []))] : [])) items[id] ?? fail(`missing ${id}`);
    if (s.type === 'match' && new Set(s.ids).size !== 4) fail('bad match');
    const right = s.type === 'cloze' ? s.blank : s.type === 'meaning' ? items[s.id].text : s.answer ?? s.id, from = s.options ?? s.choices;
    if (from) { if (from.length !== 3 || new Set(from).size !== 3 || !from.includes(right)) fail(`bad choices ${JSON.stringify(s)}`); place[from.indexOf(right)]++; }
    if (s.answer) { questions++; if (s.options.every(o => o === s.answer || o.length < s.answer.length)) longest++; }
    if (s.pic && !pics[s.pic]) fail(`no picture ${s.pic}`);
  }
  for (const l of lessons) for (const part of ['steps', 'review']) for (let grade = 0; l[part] && grade <= 12; grade++)
    if (!l[part].some(x => (x.minGrade ?? 0) <= grade && (x.maxGrade ?? 12) >= grade)) fail(`${l.id} has no ${part} for grade ${grade}`);
  for (const i of Object.values(items)) if (i.pic && !pics[i.pic]) fail(`no picture ${i.pic}`);
  if (/[\u2014\u2013]/.test(JSON.stringify([items, lessons]))) fail('long dash in the text');
  if (longest / questions > 0.45) fail(`The right answer is the longest one in ${longest} of ${questions} questions`);

  const clean = Object.fromEntries(Object.entries(items).map(([id, { blank, wrong, ...i }]) => [id, i]));
  const doc = { level, name, version: 1, spanish: 'draft', items: clean,
    units: units.map(u => ({ id: u.id, title: u.title, es: u.es, color: u.color, area: u.area, words: Object.keys(u.words).map(k => `${u.id}.${k}`), phrases: [], sight: [] })), lessons };
  const out = new URL(`../public/levels/${level}/`, import.meta.url);
  const files = { 'level.json': JSON.stringify(doc, null, 1) + '\n' };
  for (const [name, body] of Object.entries(pics)) files[`pictures/${name}.svg`] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>\n`;
  const read = f => { try { return readFileSync(new URL(f, out), 'utf8'); } catch { return null; } };
  if (process.argv.includes('--check')) {
    const old = Object.keys(files).filter(f => read(f) !== files[f]);
    if (old.length) fail(`Out of date, run "npm run content": ${old.join(', ')}`);
  } else {
    mkdirSync(new URL('pictures/', out), { recursive: true });
    for (const f of readdirSync(new URL('pictures/', out))) if (!files[`pictures/${f}`]) rmSync(new URL(`pictures/${f}`, out));
    for (const [f, body] of Object.entries(files)) writeFileSync(new URL(f, out), body);
  }
  const size = g => lessons.map(l => [l.warmup, l.steps, l.review].map(p => (p ?? []).filter(s => s.minGrade <= bands[g].max && s.maxGrade >= bands[g].min).length).join('+')).join(' ');
  console.log({ words: units.flatMap(u => Object.keys(u.words)).length, lessons: lessons.length, textQuestions: questions, longestIsRight: `${longest}/${questions}`, rightAnswerPosition: place,
    textLengths: Object.fromEntries(Object.entries(bands).map(([g, x]) => [g, ['talk', 'read'].map(k => { const n = units.map(u => wordCount(x.texts[u.id][k].text)); return `${k} ${Math.min(...n)}-${Math.max(...n)} words`; }).join(', ')])),
    partsPerLesson: Object.fromEntries(Object.keys(bands).map(g => [g, size(g)])) });
}
