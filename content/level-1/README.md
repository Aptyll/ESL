# Level 1 "Entering"

The source of the Level 1 lessons. The site loads `public/levels/1/`, which is built from here and should not be edited by hand.

- `content.mjs`: themes, words, sentences and sight words
- `spanish.mjs`: Spanish help lines. **Draft: a fluent speaker has not checked them yet**
- `mix.mjs`: new sentences made only from known words, used in reviews
- `art.mjs`: pictures. Objects come from `icons.json` (Microsoft Fluent Emoji, see `LICENSE-fluent-emoji.txt`); people and scenes are drawn here. `letters.json` holds outlines of the Andika font for text inside pictures
- `build.mjs`: makes the lessons and checks every question

After a change, run `npm run content` and commit the result. `npm test` fails if the two are out of step.

## What is in `level.json`

- `items`: id -> `{text, es, pic, kind: word|phrase, say?}`. Give `say` to a computer voice when present ("read" is spoken "reed").
- `units`: `{id, title, es, color, area, words[], phrases[], sight[]}` holding item ids.
- `lessons`: `{id, unit, day, title, es, steps[]}`. Three per unit, then `check` (20 questions, no retry).
- Each lesson also has `warmup` (played before it: words from 1, 3, 6 and 12 lessons ago; empty for the first lesson) and `review` (played after it). A student does one new lesson a day.
- Items whose id starts with `mix.` have `review: true`. They are never taught with a `learn` step.
- A step may carry `minGrade`. Skip it for students below that grade (kindergarten is 0).
- Step types. `choices` always has three entries; the answer is `id` unless noted.
  - `learn`: show picture and text, play audio
  - `listen`: play audio, choose a picture
  - `read`: show text, choose a picture
  - `label`: show picture, choose the text
  - `sight`: play `text`, choose the written word; answer is `text`
  - `cloze`: sentence with `blank` removed, choose the word; answer is `blank`
  - `spell`: letter `tiles` in order; `copy: true` shows the word
  - `order`: word `tiles` in order
  - `do`: play a direction with the picture hidden; the student acts it out, reveals the picture, then confirms. No wrong answer. Units with `act` only
  - `match`: four `ids`; pair each picture with its word. No `id` or `choices`
  - `say`: play the model, then the student speaks

Skills: listen, do and sight = Listening, read, label and match = Reading, say = Speaking, cloze, spell and order = Writing.


Themes and activities follow the Level 1 (Entering) abilities in WIDA's public Can Do Descriptors. All questions are original.
