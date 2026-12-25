# Level 3 "Developing"

The source of the Level 3 lessons. The site loads `public/levels/3/`, which is built from here and should not be edited by hand. After a change, run `npm run content` and commit the result.

## One lesson, three versions

A first grader and an eleventh grader at Level 3 need different texts. So the ten topics are the same for everyone, but the words, texts and tasks come in three versions, picked by the student's grade:

| Version | Grades | File | How it works |
| --- | --- | --- | --- |
| a | K to 1 | `k-1.mjs` | 15 to 40 word texts, all read aloud. Drawing and writing on paper |
| b | 2 to 5 | `2-5.mjs` | Listening of 40 to 60 words, reading of 75 to 100. Grades 2 and 3 write on paper |
| c | 6 to 12 | `6-12.mjs` | Listening of 60 to 80 words, reading of 120 to 155, about teenage and adult life |

Every step carries `minGrade` and `maxGrade`, so `level.json` has one lesson id for all three.

## Files

- `words.mjs`: topics, and each word with its meaning, a sentence and Spanish. **The Spanish is a draft that a fluent speaker has not checked**
- `k-1.mjs`, `2-5.mjs`, `6-12.mjs`: texts, questions, speaking and writing tasks
- `check.mjs`: new texts for the check at the end
- `art.mjs`, `icons.json`, `letters.json`: pictures, drawn with the Level 1 helpers
- `build.mjs`: gives all of this to `../long-lessons.mjs`, which makes the lessons for Level 3 and up and checks them. It stops if an explanation quotes words that are not in the text, if a model answer does not begin with its starter, or if the right answer is too often the longest

## A topic

1. New words: 6 words, then sentences with a missing word
2. Listen and read: 3 questions on a short talk, 3 or 4 on a text
3. Speak and write: 2 speaking tasks and 1 writing task

Each lesson also has a `warmup` and a `review` of older words, as in Level 1. The steps that are new here (`meaning`, `passage`, `talk`, `tell`, `compose`) are in `src/lesson/steps/level3.tsx`.

The level of language follows WIDA's public descriptors for the end of Level 3: simple and some compound sentences, ideas joined with words such as "because" and "however", and school subject words. All texts and questions are original. A teacher has not reviewed them yet.
