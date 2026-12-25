import type { PracticeSet } from '../types';

export const grades2to3: PracticeSet[] = [
  {
    id: 'g23-river',
    grades: '2-3',
    title: 'Bo goes for a ride',
    subject: 'Stories',
    scene: 'river',
    sceneAlt: 'A brown dog sits in a boat on a river. A girl on the grass holds a rope. There is a dark cloud.',
    listening: [
      {
        id: 'g23-river-l1',
        source: 'The girl is holding a rope.',
        question: 'What is the girl holding?',
        answer: 'A rope',
        distractors: ['A fish', 'A book'],
        why: 'You hear, "The girl is holding a rope."',
      },
      {
        id: 'g23-river-l2',
        source: 'Bo sees a duck on the river. He wants to play with the duck, so he jumps into the boat.',
        question: 'Why does Bo jump into the boat?',
        answer: 'He wants to play with the duck.',
        distractors: ['He is afraid of the rain.', 'He wants to go to sleep.'],
        why: 'You hear, "He wants to play with the duck, so he jumps into the boat."',
      },
      {
        id: 'g23-river-l3',
        source:
          'Luz called Bo, but he did not come. Then she had an idea. She opened her lunch bag and took out some chicken. Bo smelled it and jumped out of the boat right away.',
        question: 'How did Luz get Bo out of the boat?',
        answer: 'She used food.',
        distractors: ['She pulled his ears.', 'She called her mother.'],
        why: 'She "took out some chicken," and Bo jumped out when he smelled it.',
      },
    ],
    reading: [
      {
        id: 'g23-river-r1',
        source: 'The boat is on the river. A dog is in the boat.',
        question: 'Who is in the boat?',
        answer: 'A dog',
        distractors: ['A girl', 'A duck'],
        why: 'It says, "A dog is in the boat."',
      },
      {
        id: 'g23-river-r2',
        source:
          'The sky turned dark. Luz felt a drop of rain on her nose. "Come on, Bo!" she said. They ran home and closed the door just before the storm began.',
        question: 'What happened just after they closed the door?',
        answer: 'The storm began.',
        distractors: ['The sun came out.', 'Bo ran away.'],
        why: 'They closed the door "just before the storm began," so the storm came after.',
      },
      {
        id: 'g23-river-r3',
        source:
          'At home, Bo shook his wet fur. Water went on the floor, on the chair and on Grandfather’s newspaper. Grandfather looked at the newspaper. Then he looked at Bo and started to laugh. "I guess the news today is rain," he said.',
        question: 'How did Grandfather feel?',
        answer: 'He thought it was funny.',
        distractors: ['He was angry at Bo.', 'He was afraid of the rain.'],
        why: 'He "started to laugh" and made a joke.',
      },
    ],
    speaking: [
      {
        id: 'g23-river-s1',
        model: {
          question: 'Look at the dog. Tell what you see.',
          answer: 'I see a brown dog. It is sitting in a white and red boat.',
        },
        question: 'Look at the girl. Tell what you see.',
        starter: 'I see a girl. She is',
        words: ['girl', 'holding', 'rope', 'grass', 'river'],
      },
      {
        id: 'g23-river-s2',
        model: {
          question: 'Tell about a time you were surprised.',
          answer:
            'One day I came home, and there was a kitten in my kitchen. I was so surprised! My dad said it was for me, and I named it Star.',
        },
        question: 'Tell about a time you had fun outside.',
        starter: 'One day I',
        words: ['one day', 'then', 'with', 'fun', 'because'],
      },
    ],
    writing: {
      id: 'g23-river-w1',
      use: 'narrate',
      prompt: 'Look at the picture. Write a story about the girl and the dog. Tell what happens first, next and last.',
      starter: 'One day,',
      words: ['one day', 'then', 'boat', 'rain', 'last'],
      checklist: ['I told what happens first and next.', 'I told how the story ends.', 'I used big letters and dots.'],
      example:
        'One day, Luz and her dog went to the river. The dog jumped in the boat. Then it started to rain. Luz pulled the boat with a rope. At last, the dog was safe, and they ran home.',
    },
  },
  {
    id: 'g23-town',
    grades: '2-3',
    title: 'A map of our town',
    subject: 'Social studies',
    scene: 'town',
    sceneAlt:
      'A map. A river is in the middle with a bridge. The farm and market are on the left. The school and homes are on the right.',
    listening: [
      {
        id: 'g23-town-l1',
        source: 'The homes are near the school.',
        question: 'What is near the school?',
        answer: 'The homes',
        distractors: ['The farm', 'The market'],
        why: 'You hear, "The homes are near the school."',
      },
      {
        id: 'g23-town-l2',
        source:
          'On Saturday, Mr. Diaz brings corn from his farm to the market. People buy the corn and take it home for dinner.',
        question: 'Where do people buy the corn?',
        answer: 'At the market',
        distractors: ['At the school', 'At the farm'],
        why: 'Mr. Diaz "brings corn from his farm to the market," and people buy it there.',
      },
      {
        id: 'g23-town-l3',
        source:
          'The bridge will be closed on Monday so workers can fix it. The school bus will take a longer road. If you ride the bus, please be ready ten minutes early.',
        question: 'What should bus riders do on Monday?',
        answer: 'Be ready early',
        distractors: ['Stay home from school', 'Help fix the bridge'],
        why: 'You hear, "If you ride the bus, please be ready ten minutes early."',
      },
    ],
    reading: [
      {
        id: 'g23-town-r1',
        source: 'The bridge goes over the river.',
        question: 'What goes over the river?',
        answer: 'The bridge',
        distractors: ['The farm', 'The school'],
        why: 'It says, "The bridge goes over the river."',
      },
      {
        id: 'g23-town-r2',
        source:
          'A farmer grows food. A teacher helps children learn. A firefighter puts out fires. Each worker helps the town.',
        question: 'How are these workers the same?',
        answer: 'They all help the town.',
        distractors: ['They all grow food.', 'They all work at a school.'],
        why: 'It says, "Each worker helps the town."',
      },
      {
        id: 'g23-town-r3',
        source:
          'Our town needs a park. Right now, children play ball in the street, and that is not safe. A park would give them a place to run and play. Older people could walk there too.',
        question: 'Why does the writer want a park?',
        answer: 'Children need a safe place to play.',
        distractors: ['Cars need a place to stop.', 'The street is too short.'],
        why: 'The writer says playing in the street "is not safe."',
      },
    ],
    speaking: [
      {
        id: 'g23-town-s1',
        model: {
          question: 'What do you see at the top of the map on the left?',
          answer: 'I see a farm. It has a red barn and some corn.',
        },
        question: 'What do you see at the bottom of the map on the left?',
        starter: 'I see a',
        words: ['market', 'food', 'red', 'sell', 'road'],
      },
      {
        id: 'g23-town-s2',
        model: {
          question: 'What does a bus driver do? Why is it important?',
          answer:
            'A bus driver takes children to school. It is important because many children live too far away to walk.',
        },
        question: 'What does a teacher do? Why is it important?',
        starter: 'A teacher',
        words: ['helps', 'learn', 'important', 'because', 'also'],
      },
    ],
    writing: {
      id: 'g23-town-w1',
      use: 'argue',
      prompt: 'What does your town need? Write what it needs and tell why.',
      starter: 'My town needs',
      words: ['needs', 'because', 'also', 'people', 'safe'],
      checklist: ['I told what my town needs.', 'I told why.', 'I used the word "because".'],
      example:
        'My town needs a new library because the old one is small. People cannot find a place to sit. A big library is also a good place to go when it is hot.',
    },
  },
  {
    id: 'g23-store',
    grades: '2-3',
    title: 'Shopping day',
    subject: 'Math',
    scene: 'store',
    sceneAlt: 'A class store with a pencil for 1 dollar, a notebook for 3 dollars and a ball for 5 dollars.',
    listening: [
      {
        id: 'g23-store-l1',
        source: 'The notebook costs three dollars.',
        question: 'How much is the notebook?',
        answer: 'Three dollars',
        distractors: ['One dollar', 'Five dollars'],
        why: 'You hear, "The notebook costs three dollars."',
      },
      {
        id: 'g23-store-l2',
        source:
          'Jada buys one pencil and one notebook. She pays one dollar for the pencil and three dollars for the notebook.',
        question: 'How much does Jada pay in all?',
        answer: 'Four dollars',
        distractors: ['Two dollars', 'Three dollars'],
        why: '"In all" means add. One dollar and three dollars make four dollars.',
      },
      {
        id: 'g23-store-l3',
        source:
          'Three friends want to share twelve pencils. Each friend should get the same number. Marco says, "Let’s make three equal groups."',
        question: 'What does Marco want to do?',
        answer: 'Give each friend the same number',
        distractors: ['Keep all the pencils', 'Buy twelve more pencils'],
        why: '"Equal groups" means every group has the same number.',
      },
    ],
    reading: [
      {
        id: 'g23-store-r1',
        source: 'The store opens at 9:00 and closes at 3:00.',
        question: 'When does the store open?',
        answer: '9:00',
        distractors: ['3:00', '12:00'],
        why: 'It says, "The store opens at 9:00."',
      },
      {
        id: 'g23-store-r2',
        source: 'Monday: 5 balls sold\nTuesday: 8 balls sold\nWednesday: 3 balls sold',
        question: 'On which day did the store sell the fewest balls?',
        answer: 'Wednesday',
        distractors: ['Monday', 'Tuesday'],
        why: '"Fewest" means the smallest number. Three is the smallest.',
      },
      {
        id: 'g23-store-r3',
        source:
          'Rosa wants a ball that costs $5. She has $2 now. She earns $1 each time she waters her neighbor’s plants. She will buy the ball when she has enough money.',
        question: 'What does Rosa need to do before she buys the ball?',
        answer: 'Water the plants three times',
        distractors: ['Water the plants one time', 'Buy new plants for her neighbor'],
        why: 'She needs $3 more, and she "earns $1 each time she waters" the plants.',
      },
    ],
    speaking: [
      {
        id: 'g23-store-s1',
        model: {
          question: 'Tell about the notebook.',
          answer: 'The notebook is purple. It costs three dollars. You can write in it.',
        },
        question: 'Tell about the ball.',
        starter: 'The ball is',
        words: ['green', 'costs', 'dollars', 'play', 'can'],
      },
      {
        id: 'g23-store-s2',
        model: {
          question: 'How are the pencil and the notebook different?',
          answer:
            'The pencil costs one dollar, but the notebook costs three dollars. You write with a pencil, and you write in a notebook.',
        },
        question: 'How are the ball and the pencil different?',
        starter: 'The ball',
        words: ['but', 'costs', 'more', 'less', 'round'],
      },
    ],
    writing: {
      id: 'g23-store-w1',
      use: 'explain',
      prompt: 'You have $6. What can you buy at the store? Explain how you know you have enough money.',
      starter: 'I can buy',
      words: ['costs', 'and', 'because', 'enough', 'left'],
      checklist: ['I told what I can buy.', 'I told what it costs.', 'I told how I know.'],
      example:
        'I can buy a ball and a pencil. The ball costs $5 and the pencil costs $1. I have enough money because 5 and 1 make 6. I have no money left.',
    },
  },
];
