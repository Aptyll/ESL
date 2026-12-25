import type { PracticeSet } from '../types';

export const grades4to5: PracticeSet[] = [
  {
    id: 'new-at-school',
    grades: '4-5',
    title: 'New at school',
    subject: 'School life',
    scene: 'hallway',
    sceneAlt:
      'A school hallway with three doors: office, library and cafeteria. A girl in a yellow shirt is waving. A boy in a blue shirt is carrying a red backpack.',
    listening: [
      {
        id: 'school-l1',
        source: 'Omar, please take this book back to the library.',
        question: 'Where does Omar go?',
        answer: 'To the library',
        distractors: ['To the cafeteria', 'To the office'],
        why: 'The teacher says, "take this book back to the library."',
      },
      {
        id: 'school-l2',
        source:
          'Good morning, class. We have a new student today. His name is Omar. At lunch, please sit with him and show him where to get his food.',
        question: 'What should the students do at lunch?',
        answer: 'Sit with Omar',
        distractors: ['Clean the classroom', 'Finish their homework'],
        why: 'The teacher says, "At lunch, please sit with him."',
      },
      {
        id: 'school-l3',
        source:
          'On Thursday, our class will visit the library instead of going to gym. Please bring back any books you borrowed. If you forget your book, you can still come with us, but you cannot borrow a new one.',
        question: 'What happens if a student forgets to bring back a book?',
        answer: 'The student can visit but cannot borrow a new book.',
        distractors: ['The student has to go to gym.', 'The student has to buy the book.'],
        why: 'The teacher says, "you can still come with us, but you cannot borrow a new one."',
      },
    ],
    reading: [
      {
        id: 'school-r1',
        source: 'Lunch is at 11:30. Please line up by the door.',
        question: 'Where do students line up?',
        answer: 'By the door',
        distractors: ['In the library', 'On the bus'],
        why: 'The sign says, "Please line up by the door."',
      },
      {
        id: 'school-r2',
        source:
          'Dear Omar,\nWelcome to our class! I sit next to the window. I like soccer too. Do you want to play with us at recess?\nYour friend,\nMia',
        question: 'Why did Mia write this note?',
        answer: 'To ask Omar to play',
        distractors: ['To ask Omar for help with homework', 'To tell Omar goodbye', 'To tell Omar about a new teacher'],
        why: 'Mia asks, "Do you want to play with us at recess?"',
      },
      {
        id: 'school-r3',
        source:
          'Starting at a new school can be hard. At first, Omar felt nervous because he did not know anyone. Then Mia showed him around and introduced him to her friends. By Friday, Omar was the one helping another new student find the office.',
        question: 'How did Omar change during the week?',
        answer: 'First he was nervous, and later he helped someone else.',
        distractors: [
          'First he was friendly, and later he wanted to be alone.',
          'First he helped Mia, and later he was angry with her.',
          'First he liked the school, and later he wanted to leave.',
        ],
        why: 'The words "at first" and "by Friday" show the change. He felt nervous, and then he was helping.',
      },
    ],
    speaking: [
      {
        id: 'school-s1',
        model: {
          question: 'Look at the girl. What do you see?',
          answer: 'I see a girl. She is waving. She is wearing a yellow shirt.',
        },
        question: 'Look at the boy. What do you see?',
        starter: 'I see a boy. He is',
        words: ['boy', 'backpack', 'red', 'blue', 'carrying'],
      },
      {
        id: 'school-s2',
        model: {
          question: 'How do you get ready for school? Tell the steps in order.',
          answer:
            'First, I get dressed. Next, I eat breakfast with my sister. Then I walk to the bus stop early because my bus comes at seven o’clock.',
        },
        question: 'What do you do at school before lunch? Tell the steps in order.',
        starter: 'First, I',
        words: ['first', 'next', 'then', 'after that', 'because'],
      },
    ],
    writing: {
      id: 'school-w1',
      use: 'inform',
      prompt:
        'A new student is coming to your class. Write a note to help. Tell where important places are and what students do there.',
      starter: 'Welcome to our school!',
      words: ['next to', 'library', 'cafeteria', 'first', 'also'],
      checklist: [
        'I told about two or more places.',
        'I told what students do there.',
        'I used words like "also" or "next to".',
      ],
      example:
        'Welcome to our school! The library is next to the office. You can borrow two books there every week. The cafeteria is at the end of the hall. We eat lunch at 11:30, and you can also get breakfast there before class. If you get lost, ask me and I will help you.',
    },
  },
  {
    id: 'school-garden',
    grades: '4-5',
    title: 'The school garden',
    subject: 'Science',
    scene: 'garden',
    sceneAlt:
      'A garden. On the left, a girl waters a tall tomato plant in the sun. On the right, a small plant grows in the shade under a tree.',
    listening: [
      {
        id: 'garden-l1',
        source: 'The girl is watering the plant.',
        question: 'What is the girl doing?',
        answer: 'Watering the plant',
        distractors: ['Eating lunch', 'Reading a book'],
        why: 'You hear, "The girl is watering the plant."',
      },
      {
        id: 'garden-l2',
        source:
          'Here is how we plant a seed. First, we dig a small hole. Next, we put the seed in the hole. Then, we cover the seed with soil. Last, we water it.',
        question: 'What do they do right after they put the seed in the hole?',
        answer: 'Cover the seed with soil',
        distractors: ['Dig a small hole', 'Water the seed'],
        why: 'The word "then" tells the next step: "Then, we cover the seed with soil."',
      },
      {
        id: 'garden-l3',
        source:
          'Our class grew two bean plants. We gave both plants the same amount of water. We put one plant by a sunny window and the other plant in a dark closet. After two weeks, the plant by the window was tall and green. The plant in the closet was weak and yellow.',
        question: 'What did the class learn?',
        answer: 'Plants need light to grow well.',
        distractors: ['Plants grow best in the dark.', 'Plants do not need water.'],
        why: 'Both plants got the same water. Only the light was different, and the plant with light grew well.',
      },
    ],
    reading: [
      {
        id: 'garden-r1',
        source: 'Roots grow under the ground. They take in water.',
        question: 'What do roots do?',
        answer: 'Take in water',
        distractors: ['Make seeds', 'Give shade'],
        why: 'The text says roots "take in water."',
      },
      {
        id: 'garden-r2',
        source:
          'Bees visit flowers to drink a sweet liquid called nectar. While a bee drinks, a yellow powder called pollen sticks to its body. The bee carries the pollen to the next flower.',
        question: 'How does pollen get to the next flower?',
        answer: 'It sticks to a bee, and the bee carries it.',
        distractors: [
          'A bee drinks it and grows bigger.',
          'It turns into a sweet liquid.',
          'The next flower pulls it from the ground.',
        ],
        why: 'The pollen "sticks to its body," and the bee "carries the pollen to the next flower."',
      },
      {
        id: 'garden-r3',
        source:
          'Leaves use sunlight, water and air to make food for a plant. A tomato plant in the shade may stay small because its leaves cannot make enough food. As a result, many gardeners plant tomatoes in a place that gets at least six hours of sun each day.',
        question: 'Why do many gardeners plant tomatoes in a sunny place?',
        answer: 'So the leaves can make enough food for the plant',
        distractors: [
          'So the soil can stay wet all day',
          'So the plant can grow without any water',
          'So the plant can stay small and easy to pick',
        ],
        why: 'In the shade, the leaves "cannot make enough food." The words "as a result" connect this to choosing a sunny place.',
      },
    ],
    speaking: [
      {
        id: 'garden-s1',
        model: {
          question: 'Look at the left side. What do you see?',
          answer: 'I see a tall plant with red tomatoes. A girl is watering the plant.',
        },
        question: 'Look at the right side. What do you see?',
        starter: 'I see a',
        words: ['tree', 'small', 'plant', 'shade', 'under'],
      },
      {
        id: 'garden-s2',
        model: {
          question: 'Why does the girl water the plant?',
          answer:
            'She waters the plant because plants need water to live. If the plant does not get water, its leaves will turn brown and it may die.',
        },
        question: 'Why is one plant tall and the other plant small?',
        starter: 'One plant is tall because',
        words: ['because', 'sunlight', 'shade', 'grow', 'if'],
      },
    ],
    writing: {
      id: 'garden-w1',
      use: 'explain',
      prompt: 'Look at the two plants in the picture. Explain why one plant is tall and the other plant is small.',
      starter: 'The two plants are different because',
      words: ['sunlight', 'shade', 'leaves', 'because', 'as a result'],
      checklist: [
        'I told how the two plants are different.',
        'I told why it happened.',
        'I used words like "because" or "as a result".',
      ],
      example:
        'The two plants are different because they do not get the same amount of light. The tall plant is in the sun. Its leaves use sunlight to make food, so it grows big and has tomatoes. The small plant is under a tree. The tree makes shade, and the leaves cannot make enough food. As a result, the plant stays small.',
    },
  },
  {
    id: 'river-story',
    grades: '4-5',
    title: 'Luz and the river',
    subject: 'Stories',
    scene: 'river',
    sceneAlt:
      'A river with a dark cloud above it. A small brown dog sits in a boat. A girl in a red shirt stands on the grass and holds a rope tied to the boat.',
    listening: [
      {
        id: 'river-l1',
        source: 'The dog is in the boat.',
        question: 'Where is the dog?',
        answer: 'In the boat',
        distractors: ['On the grass', 'In the house'],
        why: 'You hear, "The dog is in the boat."',
      },
      {
        id: 'river-l2',
        source:
          'Luz wanted to go fishing. Then she saw a dark cloud over the river. She put her fishing pole away and ran to her grandfather’s house.',
        question: 'Why did Luz stop fishing?',
        answer: 'She saw a dark cloud.',
        distractors: ['She caught a big fish.', 'She lost her fishing pole.'],
        why: 'She saw "a dark cloud over the river," so she put her fishing pole away.',
      },
      {
        id: 'river-l3',
        source:
          'Luz pulled the rope as hard as she could, but the boat did not move. Her hands hurt, and her shoes were full of water. "I am not leaving without Bo," she said. She took a deep breath and pulled again.',
        question: 'What do Luz’s actions show about her?',
        answer: 'She does not give up.',
        distractors: ['She is bored with the boat.', 'She is afraid of dogs.'],
        why: 'It is hard and her hands hurt, but she "pulled again."',
      },
    ],
    reading: [
      {
        id: 'river-r1',
        source: 'Bo is a small brown dog. He likes to ride in the boat.',
        question: 'What does Bo like to do?',
        answer: 'Ride in the boat',
        distractors: ['Sleep in the house', 'Run on the road'],
        why: 'The story says Bo "likes to ride in the boat."',
      },
      {
        id: 'river-r2',
        source:
          'The wind blew hard. The rope came loose, and the boat began to float away with Bo inside. Luz ran along the river and called his name.',
        question: 'What is the problem in the story?',
        answer: 'The boat is floating away with Bo.',
        distractors: [
          'Luz cannot find her shoes.',
          'Bo does not want to get in the boat.',
          'Luz does not know how to swim.',
        ],
        why: 'The boat "began to float away with Bo inside."',
      },
      {
        id: 'river-r3',
        source:
          'At last, the boat bumped against the shore. Bo jumped out and shook water all over Luz. She laughed until her sides hurt. "Next time," said Grandfather, tying the rope with two strong knots, "we check the rope before we do anything else."',
        question: 'What lesson does the story teach?',
        answer: 'Be careful and check things before you start.',
        distractors: [
          'Dogs should never go near water.',
          'It is more fun to play when it rains.',
          'Do not ask older people for help.',
        ],
        why: 'Grandfather says, "we check the rope before we do anything else."',
      },
    ],
    speaking: [
      {
        id: 'river-s1',
        model: {
          question: 'Look at the dog. What do you see?',
          answer: 'I see a small brown dog. The dog is sitting in a boat on the river.',
        },
        question: 'Look at the girl. What do you see?',
        starter: 'I see a girl. She is',
        words: ['girl', 'rope', 'holding', 'red', 'grass'],
      },
      {
        id: 'river-s2',
        model: {
          question: 'What happened before this picture? Tell the story.',
          answer:
            'Luz and Bo went to the river in the morning. Luz tied the boat to a tree, and Bo jumped in. Suddenly, the sky got dark and the wind started to blow.',
        },
        question: 'What happens after this picture? Tell the end of the story.',
        starter: 'Suddenly,',
        words: ['suddenly', 'pulled', 'wind', 'then', 'finally'],
      },
    ],
    writing: {
      id: 'river-w1',
      use: 'narrate',
      prompt: 'Write a story about a person or an animal with a problem. Tell what happens and how the problem ends.',
      starter: 'One day,',
      words: ['one day', 'suddenly', 'then', 'felt', 'finally'],
      checklist: ['I told who is in the story.', 'I told the problem.', 'I told how it ends.'],
      example:
        'One day, my little brother lost his favorite toy bear. He looked under his bed, but it was not there. He felt so sad that he did not want to eat dinner. Then I heard a funny noise in the kitchen. Our cat was sleeping on top of the bear! Finally, my brother laughed and hugged them both.',
    },
  },
  {
    id: 'class-store',
    grades: '4-5',
    title: 'The class store',
    subject: 'Math',
    scene: 'store',
    sceneAlt:
      'A class store table with three things for sale. A pencil costs 1 dollar, a notebook costs 3 dollars and a ball costs 5 dollars.',
    listening: [
      {
        id: 'store-l1',
        source: 'The ball costs five dollars.',
        question: 'What costs five dollars?',
        answer: 'The ball',
        distractors: ['The pencil', 'The notebook'],
        why: 'You hear, "The ball costs five dollars."',
      },
      {
        id: 'store-l2',
        source: 'Sam has four dollars. He buys one notebook for three dollars. He keeps the rest of his money.',
        question: 'How much money does Sam keep?',
        answer: 'One dollar',
        distractors: ['Three dollars', 'Seven dollars'],
        why: '"The rest" means what is left. Four minus three is one.',
      },
      {
        id: 'store-l3',
        source:
          'The class sold twelve pencils on Monday and eight pencils on Tuesday. On Wednesday, they sold more pencils than on Monday and Tuesday combined.',
        question: 'What do we know about Wednesday?',
        answer: 'The class sold more than twenty pencils.',
        distractors: ['The class sold fewer than eight pencils.', 'The class sold exactly twelve pencils.'],
        why: '"Combined" means added together. Twelve plus eight is twenty, and they sold more than that.',
      },
    ],
    reading: [
      {
        id: 'store-r1',
        source: 'Notebooks: $3 each',
        question: 'How much is one notebook?',
        answer: '$3',
        distractors: ['$1', '$5'],
        why: 'The word "each" means the price for one.',
      },
      {
        id: 'store-r2',
        source: 'Special! Buy two notebooks and get one pencil free. This special ends on Friday.',
        question: 'How can you get a free pencil?',
        answer: 'Buy two notebooks before the special ends',
        distractors: ['Buy two pencils on Friday', 'Buy one notebook next week', 'Come to the store on Saturday'],
        why: 'The sign says, "Buy two notebooks and get one pencil free." The word "ends" tells when it stops.',
      },
      {
        id: 'store-r3',
        source:
          'Ana and Leo each have $10. Ana buys two balls that cost $5 each. Leo buys three notebooks that cost $3 each. Leo says, "I have money left, but you do not."',
        question: 'Is Leo right?',
        answer: 'Yes, because Leo spent $9 and Ana spent all $10.',
        distractors: [
          'Yes, because one ball costs less than one notebook.',
          'No, because Leo and Ana spent the same amount.',
          'No, because Leo bought more things than Ana.',
        ],
        why: 'Three notebooks cost $9, so Leo has $1 left. Two balls cost $10, so Ana has nothing left.',
      },
    ],
    speaking: [
      {
        id: 'store-s1',
        model: {
          question: 'What can you buy for one dollar?',
          answer: 'I can buy a pencil. The pencil costs one dollar.',
        },
        question: 'What can you buy for five dollars?',
        starter: 'I can buy',
        words: ['ball', 'costs', 'dollars', 'notebook', 'pencil'],
      },
      {
        id: 'store-s2',
        model: {
          question: 'You have six dollars. Can you buy two notebooks? Explain how you know.',
          answer:
            'Yes, I can buy two notebooks. One notebook costs three dollars. Three plus three equals six, so I have enough money.',
        },
        question: 'You have ten dollars. What will you buy? Explain how you know you have enough money.',
        starter: 'I will buy',
        words: ['plus', 'equals', 'enough', 'so', 'left'],
      },
    ],
    writing: {
      id: 'store-w1',
      use: 'argue',
      prompt:
        'The class store made $50. Some students want to buy books. Other students want to have a party. What should the class do? Give reasons.',
      starter: 'I think the class should',
      words: ['I think', 'because', 'also', 'for example', 'however'],
      checklist: [
        'I told what I think.',
        'I gave two or more reasons.',
        'I used words like "because" or "for example".',
      ],
      example:
        'I think the class should buy books. A party is fun, but it ends in one hour. Books last for a long time, and every student can read them. Also, we can share the books with next year’s class. For example, we could buy science books and funny stories so everyone finds something to like.',
    },
  },
  {
    id: 'our-town',
    grades: '4-5',
    title: 'Our town',
    subject: 'Social studies',
    scene: 'town',
    sceneAlt:
      'A map of a town. A river runs down the middle with one bridge across it. On the left side are a farm at the top and a market at the bottom. On the right side are a school at the top and homes at the bottom.',
    listening: [
      {
        id: 'town-l1',
        source: 'Look at the left side of the map. The farm is above the market.',
        question: 'What is above the market?',
        answer: 'The farm',
        distractors: ['The school', 'The homes'],
        why: 'You hear, "The farm is above the market."',
      },
      {
        id: 'town-l2',
        source:
          'Long ago, there was no bridge in our town. People crossed the river in small boats. Now, people can walk or drive across the bridge.',
        question: 'How did people cross the river long ago?',
        answer: 'In small boats',
        distractors: ['In cars', 'On a bridge'],
        why: 'The words "long ago" and "now" show two different times. Long ago, people used small boats.',
      },
      {
        id: 'town-l3',
        source:
          'The farmers in our town grow more corn than their families need. They sell the extra corn at the market. With that money, they buy things they cannot grow, such as tools and shoes.',
        question: 'Why do the farmers sell corn?',
        answer: 'To get money for things they cannot grow',
        distractors: ['To make space for a new bridge', 'To help their families eat more corn'],
        why: 'They use the money to "buy things they cannot grow, such as tools and shoes."',
      },
    ],
    reading: [
      {
        id: 'town-r1',
        source: 'Map key: The blue line is the river.',
        question: 'What does the blue line show?',
        answer: 'The river',
        distractors: ['The road', 'The farm'],
        why: 'The map key says, "The blue line is the river."',
      },
      {
        id: 'town-r2',
        source:
          'The first families built their homes beside the river for two reasons. They needed fresh water to drink. They also used boats on the river to carry food and wood.',
        question: 'What is one reason families lived beside the river?',
        answer: 'They needed water to drink.',
        distractors: [
          'They wanted to build a school.',
          'They wanted to live far from the water.',
          'They wanted to move closer to a big city.',
        ],
        why: 'The first reason is, "They needed fresh water to drink."',
      },
      {
        id: 'town-r3',
        source:
          'Some people want the town to build a second bridge. They say it would help the school bus arrive on time. Other people disagree. They say the town should repair the old bridge first because that would cost less.',
        question: 'Why do some people disagree with building a second bridge?',
        answer: 'They think repairing the old bridge would cost less.',
        distractors: [
          'They think the school bus is always on time.',
          'They think the town does not need any bridge.',
          'They think the old bridge is too new to repair.',
        ],
        why: 'The word "because" gives their reason: "because that would cost less."',
      },
    ],
    speaking: [
      {
        id: 'town-s1',
        model: {
          question: 'What is on the left side of the river?',
          answer: 'The farm and the market are on the left side of the river.',
        },
        question: 'What is on the right side of the river?',
        starter: 'On the right side, I see',
        words: ['school', 'homes', 'river', 'right', 'side'],
      },
      {
        id: 'town-s2',
        model: {
          question: 'How do you go from the farm to the school?',
          answer:
            'First, go down the road from the farm to the bridge. Next, cross the bridge to the other side of the river. Then go up the road, and you will see the school.',
        },
        question: 'How do you go from the homes to the market?',
        starter: 'First, go',
        words: ['first', 'cross', 'bridge', 'down', 'then'],
      },
    ],
    writing: {
      id: 'town-w1',
      use: 'inform',
      prompt: 'Write about a place in your town. Tell where it is, what people do there and why it is important.',
      starter: 'One important place in my town is',
      words: ['near', 'people', 'important', 'also', 'because'],
      checklist: ['I told where the place is.', 'I told what people do there.', 'I told why it is important.'],
      example:
        'One important place in my town is the park. It is near my school, across from the fire station. People play soccer and walk their dogs there. Families also have birthday parties under the big trees. The park is important because everyone can use it for free, and neighbors can meet each other.',
    },
  },
];
