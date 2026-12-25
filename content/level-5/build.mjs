// Turns the words, texts and pictures into public/levels/5/. The work is done in ../long-lessons.mjs.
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
  brain: { a: ['shoe', 'brain'], b: ['skill', 'path'], c: ['recall', 'strategy'], d: ['distraction', 'cab'], e: ['assume', 'retain'] },
  energy: { a: ['battery', 'kite'], b: ['wire', 'solar'], c: ['generate', 'farmlight'], d: ['solar', 'source'], e: ['infrastructure', 'consume'] },
  chance: { a: ['pick', 'maybe'], b: ['outcome', 'socks'], c: ['random', 'umbrella'], d: ['pizza', 'claim'], e: ['misleading', 'sample'] },
  poems: { a: ['puddle', 'lion'], b: ['hands', 'moon'], c: ['kite', 'tomato'], d: ['symbol', 'stage'], e: ['convey', 'notebook'] },
  rights: { a: ['unfair', 'bus'], b: ['sign', 'boycott'], c: ['courage', 'shoes'], d: ['movement', 'votebridge'], e: ['organize', 'testify'] },
  space: { a: ['float', 'moon'], b: ['telescope', 'gravity'], c: ['orbit', 'helicopter'], d: ['rover', 'autonomous'], e: ['launch', 'moonmine'] },
  scale: { a: ['elephants', 'map'], b: ['direction', 'model'], c: ['orbit', 'statue'], d: ['dimension', 'projection'], e: ['money', 'magnitude'] },
  privacy: { a: ['screen', 'password'], b: ['stranger', 'device'], c: ['risk', 'phonekids'], d: ['collect', 'surveillance'], e: ['track', 'private'] },
  inventors: { a: ['wagon', 'wiper'], b: ['curious', 'robot'], c: ['prototype', 'wiper'], d: ['innovation', 'chemist'], e: ['commercial', 'patent'] },
  jobs: { a: ['baker', 'vet'], b: ['truck', 'library'], c: ['plane', 'career'], d: ['interview', 'apprenticeship'], e: ['adapt', 'goal'] },
};

buildLevel({
  level: 5, name: 'Bridging', seed: 23, bands, units, pics, textPics, finalTexts, matchPictures: false,
  alike: [
    ['brain', 'remember', 'forget', 'learn', 'question'], ['push', 'pull', 'move'], ['heat', 'light'], ['maybe', 'always', 'never', 'sometimes', 'guess', 'pick'],
    ['poem', 'rhyme', 'beat'], ['whisper', 'roar', 'speakup'], ['march', 'sign', 'together', 'peace'], ['star', 'planet', 'moon'], ['rocket', 'astronaut', 'float'],
    ['near', 'far', 'map'], ['tiny', 'giant', 'toy'], ['screen', 'click', 'password', 'secret'], ['trust', 'grownup'], ['build', 'fix', 'tool', 'broken', 'builder', 'wheel'], ['job', 'builder', 'farmer', 'baker'],
  ],
});
