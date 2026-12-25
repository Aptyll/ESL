import type { GradeGroup } from '../../lib/profiles';
import type { PracticeSet, SpeakingTask } from '../types';

const sceneAlt =
  'A person in a yellow hat is fishing from a white boat on a river. Behind the boat there is a red bridge, with pine trees, purple mountains and the sun. A white bird stands on the grass.';

function river(id: string, grades: GradeGroup, title: string, tasks: Omit<SpeakingTask, 'id'>[]): PracticeSet {
  return {
    id,
    grades,
    title,
    subject: 'Talk about a picture',
    scene: 'fishing',
    sceneAlt,
    speaking: tasks.map((task, i) => ({ id: `${id}-s${i + 1}`, ...task })),
  };
}

/** One picture for every grade. The youngest name what they see, and the oldest explain and give reasons. */
export const riverSpeaking: PracticeSet[] = [
  river('k-river', 'K', 'On the river', [
    {
      model: { question: 'Look at the sky. What do you see?', answer: 'I see the sun. The sun is yellow.' },
      question: 'What do you see?',
      es: '¿Qué ves?',
      starter: 'I see a ____.',
      words: ['boat', 'bird', 'tree', 'water'],
    },
    {
      model: { question: 'What color is the sun?', answer: 'The sun is yellow.' },
      question: 'What color is the bird?',
      es: '¿De qué color es el pájaro?',
      starter: 'The bird is ____.',
      words: ['white', 'red', 'blue', 'green'],
    },
  ]),
  river('1-river', '1', 'On the river', [
    {
      model: { question: 'Look at the sky. What do you see?', answer: 'I see a big yellow sun.' },
      question: 'What do you see?',
      es: '¿Qué ves?',
      starter: 'I see a ____ and a ____.',
      words: ['boat', 'river', 'bridge', 'bird', 'tree'],
    },
    {
      model: { question: 'What is the bird doing?', answer: 'The bird is standing on the grass.' },
      question: 'What is the person doing?',
      es: '¿Qué hace la persona?',
      starter: 'The person is ____.',
      words: ['fishing', 'sitting', 'boat', 'hat'],
    },
  ]),
  river('23-river', '2-3', 'A day on the river', [
    {
      model: { question: 'What do you see behind the bridge?', answer: 'I see trees and mountains behind the bridge.' },
      question: 'What do you see?',
      es: '¿Qué ves?',
      starter: 'I see a ____ on the ____.',
      words: ['boat', 'river', 'bridge', 'bird', 'fishing'],
    },
    {
      model: {
        question: 'What does the bird do next?',
        answer: 'The bird sees a fish. First, it walks into the water. Then it eats the fish.',
      },
      question: 'What does the person do next? Tell a story.',
      es: '¿Qué hace la persona después? Cuenta una historia.',
      starter: 'First, the person ____. Then ____.',
      words: ['first', 'then', 'fish', 'pull', 'home'],
    },
  ]),
  river('river-picture', '4-5', 'A day on the river', [
    {
      model: {
        question: 'What do you see behind the bridge?',
        answer: 'I see tall green trees and purple mountains behind the bridge. The sun is in the sky.',
      },
      question: 'What do you see?',
      es: '¿Qué ves?',
      starter: 'I see a ____ on the ____.',
      words: ['boat', 'river', 'bridge', 'bird', 'fishing'],
    },
    {
      model: {
        question: 'Why is the bird next to the river?',
        answer: 'I think the bird is next to the river because it is looking for fish to eat.',
      },
      question: 'Is this a good place to spend a day? Why?',
      es: '¿Es un buen lugar para pasar el día? ¿Por qué?',
      starter: 'I think this is a ____ place because ____.',
      words: ['quiet', 'because', 'weather', 'also', 'fishing'],
    },
  ]),
  river('68-river', '6-8', 'Life on the river', [
    {
      model: {
        question: 'Describe the land behind the river.',
        answer: 'Behind the river there is a green hill with pine trees, and there are mountains in the distance.',
      },
      question: 'Describe the river and the people or animals there.',
      es: 'Describe el río y las personas o los animales que hay allí.',
      starter: 'In the middle of the river, there is ____.',
      words: ['boat', 'bridge', 'next to', 'under', 'fishing'],
    },
    {
      model: {
        question: 'How does the bird use the river?',
        answer:
          'The bird uses the river to find food. It also drinks the water and may build its nest in the tall grass near it.',
      },
      question: 'How do people use rivers? Give two or more examples.',
      es: '¿Cómo usan los ríos las personas? Da dos o más ejemplos.',
      starter: 'People use rivers to ____. For example, ____.',
      words: ['for example', 'also', 'travel', 'food', 'water'],
    },
  ]),
  river('912-river', '9-12', 'The river and the town', [
    {
      model: {
        question: 'Describe the background of the picture.',
        answer:
          'In the background, a line of mountains rises behind a low green hill, and a few pine trees stand on either side.',
      },
      question: 'Describe this place to someone who cannot see the picture.',
      es: 'Describe este lugar a alguien que no puede ver la imagen.',
      starter: 'The picture shows ____. In the background, ____.',
      words: ['in the background', 'beneath', 'bridge', 'calm', 'fishing'],
    },
    {
      model: {
        question: 'Should the town build a second bridge?',
        answer:
          'I think the town should build a second bridge because more people drive now than before. Although it would cost a lot, it would save drivers time every day.',
      },
      question: 'Should the town allow large motorboats on this river? Give reasons.',
      es: '¿Debería la ciudad permitir lanchas de motor grandes en este río? Da razones.',
      starter: 'In my opinion, the town ____ because ____.',
      words: ['however', 'wildlife', 'noise', 'tourists', 'as a result'],
    },
  ]),
];
