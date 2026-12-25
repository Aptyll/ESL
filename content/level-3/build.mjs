// Turns the words, texts and pictures into public/levels/3/. The work is done in ../long-lessons.mjs.
import { buildLevel } from '../long-lessons.mjs';
import { units } from './words.mjs';
import { pics } from './art.mjs';
import a from './k-1.mjs';
import b from './2-5.mjs';
import c from './6-12.mjs';
import finalTexts from './check.mjs';

const bands = { a: { min: 0, max: 1, texts: a }, b: { min: 2, max: 5, texts: b }, c: { min: 6, max: 12, texts: c } };
const textPics = {
  teamwork: { a: ['turns', 'solve'], b: ['team', 'suggest'], c: ['responsible', 'compromise'] },
  storms: { a: ['inside', 'thunder'], b: ['warning', 'lightning'], c: ['warning', 'storm'] },
  graphs: { a: ['more'], b: ['graph'], c: ['survey'] },
  stories: { a: ['lost', 'title'], b: ['brave', 'title'], c: ['narrator', 'travel'] },
  past: { a: ['ride', 'longago'], b: ['past'], c: ['industry'] },
  health: { a: ['wash', 'healthy'], b: ['heart', 'sleep'], c: ['stress', 'affect'] },
  turtles: { a: ['nest', 'crawl'], b: ['crawl', 'protect'], c: ['endangered', 'threat'] },
  garden: { a: ['tall', 'garden'], b: ['measure', 'row'], c: ['budget', 'area'] },
  opinions: { a: ['favorite', 'think'], b: ['opinion', 'prefer'], c: ['argument', 'opinion'] },
  voting: { a: ['vote', 'rule'], b: ['community', 'vote'], c: ['debate'] },
};

buildLevel({
  level: 3, name: 'Developing', seed: 11, bands, units, pics, textPics, finalTexts,
  alike: [['storm', 'lightning', 'thunder', 'inside', 'safe'], ['graph', 'most', 'fewest', 'compare'], ['more', 'fewer', 'count', 'same'], ['story', 'beginning', 'title', 'end', 'character'], ['long', 'short', 'tall', 'row', 'garden', 'measure'], ['wash', 'soap'], ['longago', 'old', 'past', 'ride'], ['turtle', 'crawl', 'shell', 'protect', 'beach', 'ocean'], ['team', 'share', 'turns', 'agree', 'leader'], ['vote', 'choose', 'rule'], ['favorite', 'better', 'choose', 'because', 'think'], ['new', 'change', 'now']],
  loose: ['The rest', 'because', 'while', 'for example', 'However,', 'Yes', 'watch', 'warning'],
});
