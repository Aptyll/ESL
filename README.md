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
| `src/goals/` | Daily and weekly goals and progress |
| `src/practice/` | Practice in the style of the ACCESS test |
| `content/level-N/` | Source of a level's lessons and pictures |
| `public/levels/N/` | What the site loads, built from `content/`. Do not edit by hand |

## Rules

- **Student data stays on the device.** The repository and the site hold no student information. Nicknames, progress and recordings are never sent anywhere.
- Use the color and font variables at the top of `src/styles.css`.
- A beginner must be able to use every screen: few words, a picture, and a `Hear` button.
- Do not copy WIDA test items. All questions are original.
