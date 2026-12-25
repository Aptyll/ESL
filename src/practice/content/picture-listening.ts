import type { GradeGroup } from '../../lib/profiles';
import type { ChoiceQuestion, PictureSpec, PracticeSet } from '../types';

/** What each picture shows, and the picture. The words are read to students who cannot see it. */
type Pictures = Record<string, PictureSpec>;
/** The clip, the question, the picture that answers it, and why. */
type Ask = [source: string, question: string, answer: string, why: string];

function pictureSet(
  id: string,
  grades: GradeGroup,
  title: string,
  subject: string,
  pictures: Pictures,
  asks: Ask[],
): PracticeSet {
  const listening = asks.map(([source, question, answer, why], i): ChoiceQuestion => ({
    id: `${id}-l${i + 1}`,
    source,
    question,
    answer,
    distractors: Object.keys(pictures).filter((name) => name !== answer),
    why,
    pictures,
  }));
  return { id, grades, title, subject, listening };
}
const level1 = (name: string): PictureSpec => ({ kind: 'level1', name });

/** Hear a question, tap the picture. Each set asks about the same four pictures in harder and harder ways. */
export const pictureListening: PracticeSet[] = [
  pictureSet(
    'k-school-things',
    'K',
    'School things',
    'School life',
    {
      'A pencil': level1('pencil'),
      'A book': level1('book'),
      'A backpack': level1('backpack'),
      Scissors: level1('scissors'),
    },
    [
      ['This is a book.', 'Where is the book?', 'A book', 'You hear, "This is a book."'],
      ['I write my name.', 'What do I use?', 'A pencil', 'You write with a pencil.'],
      ['We cut the paper.', 'What do we use?', 'Scissors', 'You cut with scissors.'],
      [
        'It is time to go home. I put my book in my bag.',
        'Where is my book now?',
        'A backpack',
        'A backpack is a bag for school.',
      ],
    ],
  ),
  pictureSet(
    'k-feelings',
    'K',
    'How do you feel?',
    'School life',
    {
      'A happy face': level1('happy'),
      'A sad face': level1('sad'),
      'A sick face': level1('sick'),
      'A tired face': level1('tired'),
    },
    [
      ['Look at me. I am happy.', 'Which face is happy?', 'A happy face', 'You hear, "I am happy."'],
      ['Ana is sad. She wants her mom.', 'How does Ana feel?', 'A sad face', 'You hear, "Ana is sad."'],
      [
        'Leo is hot. His head hurts. He goes to the nurse.',
        'How does Leo feel?',
        'A sick face',
        'His head hurts and he goes to the nurse. Leo is sick.',
      ],
      [
        'It is late. Mia wants to go to bed.',
        'How does Mia feel?',
        'A tired face',
        'Mia wants to go to bed. She is tired.',
      ],
    ],
  ),
  pictureSet(
    '1-weather',
    '1',
    'What is the weather?',
    'Science',
    { Sun: level1('sun'), Rain: level1('rain'), Snow: level1('snow'), 'A cloud': level1('cloud') },
    [
      ['Look up! I see one big white cloud.', 'What do I see?', 'A cloud', 'You hear "one big white cloud."'],
      ['Take your umbrella. You will get wet.', 'What is the weather?', 'Rain', 'You need an umbrella in the rain.'],
      [
        'It is hot today. We can play outside. Wear your hat.',
        'What is the weather?',
        'Sun',
        'It is hot, and a hat helps in the sun.',
      ],
      [
        'It is very cold. The ground is white. We can make a snowman.',
        'What is the weather?',
        'Snow',
        'You make a snowman with snow.',
      ],
    ],
  ),
  pictureSet(
    '1-shapes',
    '1',
    'Find the shape',
    'Math',
    {
      'A circle': { kind: 'shape', shape: 'circle' },
      'A square': { kind: 'shape', shape: 'square' },
      'A triangle': { kind: 'shape', shape: 'triangle' },
      'A rectangle': { kind: 'shape', shape: 'rectangle' },
    },
    [
      ['A circle is round, like a ball.', 'Which shape is a circle?', 'A circle', 'A circle is round.'],
      ['My shape has three sides.', 'Which shape is it?', 'A triangle', 'A triangle has three sides.'],
      [
        'My shape has four sides. All the sides are the same.',
        'Which shape is it?',
        'A square',
        'A square has four sides that are the same.',
      ],
      [
        'My shape has four sides. Two sides are long and two sides are short.',
        'Which shape is it?',
        'A rectangle',
        'A rectangle can have two long sides and two short sides.',
      ],
    ],
  ),
  pictureSet(
    '23-clocks',
    '2-3',
    'What time is it?',
    'Math',
    {
      'A clock at 8:00': { kind: 'clock', hour: 8, minute: 0 },
      'A clock at 8:30': { kind: 'clock', hour: 8, minute: 30 },
      'A clock at 12:00': { kind: 'clock', hour: 12, minute: 0 },
      'A clock at 3:00': { kind: 'clock', hour: 3, minute: 0 },
    },
    [
      [
        'School starts at eight o’clock.',
        'Which clock shows when school starts?',
        'A clock at 8:00',
        'At eight o’clock, the short hand is on the 8 and the long hand is on the 12.',
      ],
      [
        'We eat lunch at noon.',
        'Which clock shows lunch time?',
        'A clock at 12:00',
        'Noon is twelve o’clock. Both hands are on the 12.',
      ],
      [
        'Math starts at eight thirty.',
        'Which clock shows when math starts?',
        'A clock at 8:30',
        'At eight thirty, the long hand is on the 6.',
      ],
      [
        'The bus comes at two o’clock. Today it is one hour late.',
        'Which clock shows when the bus comes today?',
        'A clock at 3:00',
        'One hour after two o’clock is three o’clock.',
      ],
    ],
  ),
  pictureSet(
    '23-bird',
    '2-3',
    'Where is the bird?',
    'Stories',
    {
      'A bird on the bridge': { kind: 'bird', where: 'on' },
      'A bird under the bridge': { kind: 'bird', where: 'under' },
      'A bird flying over the bridge': { kind: 'bird', where: 'over' },
      'A bird next to the bridge': { kind: 'bird', where: 'next to' },
    },
    [
      [
        'The bird is under the bridge.',
        'Where is the bird?',
        'A bird under the bridge',
        'You hear, "The bird is under the bridge."',
      ],
      [
        'The bird is not on the bridge. It stands on the grass next to the bridge.',
        'Where is the bird?',
        'A bird next to the bridge',
        'You hear "on the grass next to the bridge."',
      ],
      [
        'The bird was hungry, so it flew up high over the bridge to look for fish.',
        'Where did the bird go?',
        'A bird flying over the bridge',
        'You hear "flew up high over the bridge."',
      ],
      [
        'First, the bird swam under the bridge. Then it stood on the grass. Last, it sat on top of the bridge.',
        'Where is the bird at the end?',
        'A bird on the bridge',
        'The word "last" tells the end: it sat on top of the bridge.',
      ],
    ],
  ),
  pictureSet(
    'plant-parts',
    '4-5',
    'Parts of a plant',
    'Science',
    {
      'A plant with the leaves in color': { kind: 'plant', part: 'leaves' },
      'A plant with the flower in color': { kind: 'plant', part: 'flower' },
      'A plant with the roots in color': { kind: 'plant', part: 'roots' },
      'A plant with the stem in color': { kind: 'plant', part: 'stem' },
    },
    [
      [
        'The flower is at the top of the plant.',
        'Which picture shows the flower?',
        'A plant with the flower in color',
        'You hear that the flower is "at the top of the plant."',
      ],
      [
        'This part grows under the ground. It takes in water from the soil.',
        'Which part is it?',
        'A plant with the roots in color',
        'Roots grow under the ground and take in water.',
      ],
      [
        'This part holds the plant up. Water moves through it to the leaves.',
        'Which part is it?',
        'A plant with the stem in color',
        'The stem holds the plant up and carries water to the leaves.',
      ],
      [
        'Plants make their own food. The green parts that grow out from the stem catch sunlight. They use it to turn water and air into food.',
        'Which part makes most of the food?',
        'A plant with the leaves in color',
        'The leaves grow out from the stem and catch sunlight to make food.',
      ],
    ],
  ),
  pictureSet(
    'pizza-fractions',
    '4-5',
    'How much is left?',
    'Math',
    {
      'A circle with one of two parts shaded': { kind: 'fraction', shaded: 1, parts: 2 },
      'A circle with one of four parts shaded': { kind: 'fraction', shaded: 1, parts: 4 },
      'A circle with three of four parts shaded': { kind: 'fraction', shaded: 3, parts: 4 },
      'A circle with one of three parts shaded': { kind: 'fraction', shaded: 1, parts: 3 },
    },
    [
      [
        'One half of the circle is red.',
        'Which circle is it?',
        'A circle with one of two parts shaded',
        'One half means one of two equal parts.',
      ],
      [
        'We cut the pizza into three equal parts. One part is left.',
        'Which picture shows the pizza that is left?',
        'A circle with one of three parts shaded',
        'One of three equal parts is one third.',
      ],
      [
        'Sam cut a pizza into four equal pieces. He ate one piece.',
        'Which picture shows the pizza that is left?',
        'A circle with three of four parts shaded',
        'Four pieces take away one piece leaves three pieces, or three fourths.',
      ],
      [
        'Half of the pizza was left. Then Rosa ate half of what was left.',
        'Which picture shows the pizza that is left now?',
        'A circle with one of four parts shaded',
        'Half of one half is one fourth.',
      ],
    ],
  ),
  pictureSet(
    'water-cycle',
    '6-8',
    'The water cycle',
    'Science',
    {
      'Water rising into the air under the sun': { kind: 'water', part: 'evaporation' },
      'Tiny drops forming a cloud': { kind: 'water', part: 'condensation' },
      'Rain falling from a cloud': { kind: 'water', part: 'rain' },
      'A river flowing down to the sea': { kind: 'water', part: 'river' },
    },
    [
      [
        'Water falls from the cloud as rain or snow.',
        'Which picture shows this step?',
        'Rain falling from a cloud',
        'You hear, "Water falls from the cloud."',
      ],
      [
        'After the rain, water runs down the mountain and flows into the sea.',
        'Which picture shows this step?',
        'A river flowing down to the sea',
        'Water that "runs down the mountain and flows into the sea" is a river.',
      ],
      [
        'The sun heats the water at the surface of the sea. Some of the water turns into a gas that we cannot see, and it rises into the air.',
        'Which picture shows evaporation?',
        'Water rising into the air under the sun',
        'In evaporation, heat turns water into a gas that rises.',
      ],
      [
        'High in the sky, the air is cold. The gas cools down and changes back into tiny drops of water, but the drops are still too light to fall.',
        'Which picture shows this step?',
        'Tiny drops forming a cloud',
        'Tiny drops that are too light to fall make a cloud. This is condensation.',
      ],
    ],
  ),
  pictureSet(
    'reading-minutes',
    '6-8',
    'Which graph fits?',
    'Math',
    {
      'Bars that get taller each day': { kind: 'bars', values: [30, 58, 92] },
      'Bars that get shorter each day': { kind: 'bars', values: [92, 58, 30] },
      'Three bars of the same height': { kind: 'bars', values: [58, 58, 58] },
      'Bars with the tallest one on Tuesday': { kind: 'bars', values: [40, 92, 40] },
    },
    [
      [
        'Dana read for the same number of minutes each day.',
        'Which graph shows Dana’s reading?',
        'Three bars of the same height',
        'The same number each day means that the bars are the same height.',
      ],
      [
        'Marco read a little on Monday. He read more on Tuesday, and even more on Wednesday.',
        'Which graph shows Marco’s reading?',
        'Bars that get taller each day',
        'He read more each day, so each bar is taller than the one before.',
      ],
      [
        'Lin read the most on Tuesday. On Monday and Wednesday, Lin had soccer practice and read less.',
        'Which graph shows Lin’s reading?',
        'Bars with the tallest one on Tuesday',
        'You hear, "Lin read the most on Tuesday."',
      ],
      [
        'Ivy planned to read more each day. Instead, her reading time decreased from Monday to Wednesday because she had more homework.',
        'Which graph shows what really happened?',
        'Bars that get shorter each day',
        'The word "decreased" means went down. "Instead" tells you that the plan did not happen.',
      ],
    ],
  ),
  pictureSet(
    'line-graphs',
    '9-12',
    'Tell it with a graph',
    'Math',
    {
      'A line that goes up': { kind: 'line', points: [14, 38, 62, 90] },
      'A line that goes down': { kind: 'line', points: [90, 62, 38, 14] },
      'A flat line': { kind: 'line', points: [52, 52, 52] },
      'A line that goes up and then down': { kind: 'line', points: [14, 52, 88, 52, 14] },
    },
    [
      [
        'The temperature stayed the same all morning.',
        'Which graph shows the temperature?',
        'A flat line',
        'It "stayed the same," so the line is flat.',
      ],
      [
        'A tank is full of water. The water runs out at a steady rate until the tank is almost empty.',
        'Which graph shows the amount of water in the tank?',
        'A line that goes down',
        'The amount of water gets smaller over time, so the line goes down.',
      ],
      [
        'Every week, Amir puts part of his pay into a savings account. He has not taken any money out.',
        'Which graph shows the money in the account?',
        'A line that goes up',
        'Money goes in and none comes out, so the total keeps going up.',
      ],
      [
        'Sales of the new phone climbed quickly in the first months. Once a rival company released a cheaper model, sales fell back to where they had started.',
        'Which graph shows the sales?',
        'A line that goes up and then down',
        'Sales "climbed" and later "fell back," so the line goes up and then down.',
      ],
    ],
  ),
  pictureSet(
    'circuits',
    '9-12',
    'Will the bulb light?',
    'Science',
    {
      'A closed switch, a battery and one lit bulb': { kind: 'circuit', bulbs: 1, switchClosed: true, battery: true },
      'An open switch, a battery and one bulb that is off': {
        kind: 'circuit',
        bulbs: 1,
        switchClosed: false,
        battery: true,
      },
      'A closed switch, a battery and two lit bulbs': { kind: 'circuit', bulbs: 2, switchClosed: true, battery: true },
      'A closed switch, no battery and one bulb that is off': {
        kind: 'circuit',
        bulbs: 1,
        switchClosed: true,
        battery: false,
      },
    },
    [
      [
        'This circuit has two bulbs, and both of them are on.',
        'Which circuit is it?',
        'A closed switch, a battery and two lit bulbs',
        'You hear "two bulbs."',
      ],
      [
        'The switch is open, so there is a gap in the path. The electricity cannot flow.',
        'Which circuit is it?',
        'An open switch, a battery and one bulb that is off',
        'An open switch leaves a gap in the path.',
      ],
      [
        'The wires are connected and the switch is closed, but the bulb stays off because nothing is supplying energy.',
        'Which circuit is it?',
        'A closed switch, no battery and one bulb that is off',
        'The battery supplies the energy. Here the battery is missing.',
      ],
      [
        'Jada’s bulb did not light. She checked the battery, and it was fine. Then she noticed that the switch was open, so she closed it.',
        'Which picture shows Jada’s circuit after she fixed it?',
        'A closed switch, a battery and one lit bulb',
        'She closed the switch, so the path is complete and the one bulb lights.',
      ],
    ],
  ),
];
