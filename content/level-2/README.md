# Level 2 "Emerging"

The source of the Level 2 lessons. The site loads `public/levels/2/`, which is built from here and should not be edited by hand. After a change, run `npm run content` and commit the result. `npm test` fails if the two are out of step.

- `content.mjs`: themes, words, sentences, stories, questions and their Spanish help lines. **The Spanish is a draft: a fluent speaker has not checked it yet**
- `older.mjs`: what grades 6 to 12 get instead: other words, sentences and 9 other stories, about jobs, tests and money. Everything it does not name is shared with `content.mjs`
- `art.mjs`: pictures, drawn with Level 1's helpers. `icons.json` holds the extra Microsoft Fluent Emoji (license in `../level-1/LICENSE-fluent-emoji.txt`) and `letters.json` the extra Andika letters
- `build.mjs`: makes the lessons, warm-ups, reviews and check

## The plan

Level 1 teaches words and single sentences. Level 2 moves to short sentences that belong together, which is how WIDA describes the end of Level 2. Ten themes, three lessons each, one new lesson a day:

1. Four words and two sentences
2. Four more words, two more sentences and a direction in two steps
3. A story in four pictures: read it, answer who, what, where, how and why questions, and put it in order. Then one longer sentence with a joining word, and three sentences that differ by one detail

Warm-ups bring back Level 1 words the theme needs, then words from 1, 3, 6 and 12 lessons ago. Reviews bring back earlier stories. The check asks 20 questions.

The format is Level 1's (see `../level-1/README.md`), with three more steps, shown by `src/lesson/steps/level2.tsx`:

- `story`: `title`, `titleEs`, and `pages` (item ids). Not scored
- `question`: about the item `id`: `ask`, `askEs`, three `options` and the `answer`. With `heard`, the item's words are only heard, and it counts as Listening. Otherwise Reading
- `sequence`: `ids` in the right order. The site mixes them. Reading

Items with `review: true` are never taught with a `learn` step. Ids that start with `old.` are Level 1 words.

Kindergarten skips steps that need reading or building a sentence, 1st grade skips the longer sentences, and building the longest sentences starts in 4th grade. 

Every step carries `minGrade` and `maxGrade`, so one lesson id holds both versions: kindergarten to 5th grade, and 6th to 12th. The themes, their order and the written words are the same in both.

Themes and activities follow the Level 2 abilities in WIDA's public Can Do Descriptors and the 2020 standards' proficiency level descriptors. All questions are original.
