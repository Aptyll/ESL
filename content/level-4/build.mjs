// Turns the words, texts and pictures into public/levels/4/. The work is done in ../long-lessons.mjs.
import { buildLevel } from '../long-lessons.mjs';
import { units } from './words.mjs';
import { pics } from './art.mjs';
import a from './k-1.mjs';
import b from './2-3.mjs';
import c from './4-5.mjs';
import d from './6-8.mjs';
import e from './9-12.mjs';
import finalTexts from './check.mjs';

const bands = { a: { min: 0, max: 1, texts: a }, b: { min: 2, max: 3, texts: b }, c: { min: 4, max: 5, texts: c }, d: { min: 6, max: 8, texts: d }, e: { min: 9, max: 12, texts: e } };
const textPics = {
  mistakes: { a: ['spill', 'try'], b: ['mistake', 'practice'], c: ['improve', 'attempt'], d: ['failure', 'realize'], e: ['effort', 'refine'] },
  animals: { a: ['fur', 'hibernate'], b: ['nocturnal', 'camouflage'], c: ['nocturnal', 'foxes'], d: ['nocturnal', 'cavefish'], e: ['wetland', 'beachmouse'] },
  speed: { a: ['far', 'slow'], b: ['late', 'route'], c: ['schedule', 'distance'], d: ['average', 'speed'], e: ['constant', 'zone'] },
  folktales: { a: ['king', 'clever'], b: ['greedy', 'trick'], c: ['folktale', 'greedy'], d: ['folktale', 'version'], e: ['oral', 'universal'] },
  moving: { a: ['pack', 'neighbor'], b: ['arrive', 'miss'], c: ['country', 'belong'], d: ['journey', 'factor'], e: ['ancestor', 'migration'] },
  caves: { a: ['cave', 'rock'], b: ['fossil', 'icicles'], c: ['cave', 'icicles'], d: ['excavate', 'layer'], e: ['contaminate', 'icicles'] },
  farm: { a: ['farm', 'fresh'], b: ['market', 'crop'], c: ['harvest', 'demand'], d: ['truck', 'supply'], e: ['diversify', 'weevil'] },
  reviews: { a: ['funny', 'interesting'], b: ['interesting', 'review'], c: ['movie', 'detail'], d: ['actor', 'flaw'], e: ['subjective', 'review'] },
  recipes: { a: ['mix', 'half'], b: ['double', 'fraction'], c: ['double', 'recipe'], d: ['multiply', 'ratio'], e: ['amount', 'proportion'] },
  music: { a: ['drum', 'guitar'], b: ['stage', 'beat'], c: ['compose', 'guitar'], d: ['perform', 'guitar'], e: ['record', 'collaborate'] },
};

buildLevel({
  level: 4, name: 'Expanding', seed: 23, bands, units, pics, textPics, finalTexts,
  alike: [['mistake', 'fix', 'sorry'], ['fur', 'tail', 'claws', 'den', 'hide', 'cave'], ['fast', 'slow', 'far'], ['early', 'late', 'minute'], ['giant', 'king'], ['clever', 'trick', 'forest'], ['pack', 'move', 'truck'], ['rock', 'cave', 'dark', 'underground', 'dig'], ['crop', 'pick', 'fresh', 'sell', 'farm'], ['funny', 'scary', 'boring', 'interesting', 'actor', 'movie'], ['mix', 'pour', 'cup', 'bake', 'spill', 'recipe'], ['drum', 'guitar', 'instrument', 'beat', 'clap'], ['map', 'country']],
  loose: ['supply', 'demand', 'Best explanation of the day'],
});
