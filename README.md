# ESL

A website that helps English learners in Alabama public schools practice a little every day. It works on phones, tablets and laptops. The six levels follow WIDA's six English proficiency levels.

"Liftoff" is a working name.

## Run it

```
npm install
npm run dev      # local site
npm test         # unit tests
npm run build    # type check, then build to dist/
```

## Where things live

| Path | What |
| --- | --- |
| `src/App.tsx` | Pages. Each is a plain `#name` in the address |
| `src/shell/` | Header, tabs, icons, `Hear` and `Help` |
| `src/lib/` | Students on this device, saved data, reading aloud, recording |
| `src/screens/` | Welcome, path, lessons, words |
| `src/session/` | What comes next in the day's 20 minutes (`#session`) |
| `src/goals/` | Daily and weekly goals and progress |
| `src/practice/` | Practice in the style of the ACCESS test |
| `src/sound/` | The dark listening card and the sound waves, shared by lessons and practice |
| `content/level-N/` | Source of a level's lessons and pictures |
| `public/levels/N/` | What the site loads, built from `content/`. Do not edit by hand |

## Publishing

GitHub Pages serves the root of `main` (Settings > Pages > Deploy from a branch > `main`, `/ (root)`). After each push to `main`, `.github/workflows/publish.yml` tests and builds the site and commits the result to the root.

- `index.html`, `assets/`, `levels/` and `favicon.svg` in the root are the built site. **Never edit or commit them by hand.**
- The page's source is `app.html`. Put pictures and audio in `public/`.
- Use relative addresses such as `./levels/1/level.json`, never `/levels/...`, because the site lives under `/ESL/`.
- Link between pages with `#name`, so a refresh always works.

## Rules

- **Student data stays on the device.** The repository and the site hold no student information. Nicknames, progress and recordings are never sent anywhere.
- Use the color and font variables at the top of `src/styles.css`.
- A beginner must be able to use every screen: few words, a picture, and a `Hear` button.
- Do not copy WIDA test items. All questions are original.
