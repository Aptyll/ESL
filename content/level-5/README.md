# Level 5 "Bridging"

The source of the Level 5 lessons. The site loads `public/levels/5/`, which is built from here and should not be edited by hand. After a change, run `npm run content` and commit the result.

## Five versions

Level 5 is about grade-level language, so each of the ten topics has its own words, texts and tasks for each grade group. They follow WIDA's grade groups, with kindergarten and grade 1 together:

| Version | Grades | File | Listening | Reading |
| --- | --- | --- | --- | --- |
| a | K to 1 | `k-1.mjs` | 50 to 70 words | 60 to 95 words, also read aloud |
| b | 2 to 3 | `2-3.mjs` | 55 to 90 | 75 to 150 |
| c | 4 to 5 | `4-5.mjs` | 75 to 100 | 170 to 225 |
| d | 6 to 8 | `6-8.mjs` | 75 to 130 | 220 to 320 |
| e | 9 to 12 | `9-12.mjs` | 95 to 145 | 270 to 335 |

## Files

- `words.mjs`: topics, and each word with its meaning, a sentence and Spanish. **The Spanish is a draft that a fluent speaker has not checked**
- `k-1.mjs` to `9-12.mjs`: texts, questions, speaking and writing tasks, in the format of Level 3
- `check.mjs`: new texts for the check at the end
- `art.mjs`, `icons.json`: pictures. The letters in them come from Level 3
- `build.mjs`: gives all of this to `../long-lessons.mjs`, which makes the lessons and checks them

## The format of a text

- `talk` is heard, `read` is on the screen. A question is `[question, answer, [two wrong answers], why]`. Words in double quotes in `why` must be in the text
- `tell` is a speaking task and `write` a writing task. `starter` may be left out. `source: true` lets the student open the reading again while they answer
- A reading can hold two texts. Each begins with a line such as `Source 1: ...` or `Poem 1: ...`, which the site shows as a heading
- `order` holds two sentences to put in order. Only one order may be right, so avoid words that can move

## How it differs from Level 4

The descriptions of Level 5 are based on WIDA's public descriptors (2020 edition and the Can Do Descriptors), not on a definition from the school:

- Texts at grade level, with longer sentences and academic words. Some give two sources that disagree
- Questions about purpose, tone, implied meaning, word choice, and how the parts of a text work together
- Writing that uses evidence, answers the other side and, from grade 6, says how certain a claim is
- Less help: from grade 6 most tasks have no sentence starter, and word questions use meanings instead of pictures

The texts and questions are original. The main facts about real people and events were checked against public sources, but not every number was, and a teacher has not reviewed the texts yet. The speakers in the listening texts are invented.
