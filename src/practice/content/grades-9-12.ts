import type { PracticeSet } from '../types';

export const grades9to12: PracticeSet[] = [
  {
    id: 'g912-job',
    grades: '9-12',
    title: 'A first job',
    subject: 'Work and school life',
    scene: 'job',
    sceneAlt:
      'A job interview in a bookstore. A manager sits at a desk with a paper. A young person sits across from the manager. A sign says Help wanted.',
    listening: [
      {
        id: 'g912-job-l1',
        source: 'Please bring your application to the desk.',
        question: 'What should the person bring?',
        answer: 'An application',
        distractors: ['A chair', 'A uniform'],
        why: 'You hear, "Please bring your application to the desk."',
      },
      {
        id: 'g912-job-l2',
        source:
          'Thanks for coming in. The job is on weekends, from ten to four. You would help customers find books and put new books on the shelves. We train everyone, so you do not need experience.',
        question: 'What does the manager say about experience?',
        answer: 'It is not necessary for this job.',
        distractors: ['It must be at another bookstore.', 'It takes one weekend to get.'],
        why: 'The manager says, "We train everyone, so you do not need experience."',
      },
      {
        id: 'g912-job-l3',
        source:
          'I was impressed by your interview, and I would like to offer you the job. There is one concern. You mentioned soccer games on some Saturdays. If you can send me your game schedule by Friday, I can plan around it. Otherwise, I will need someone who is free every weekend.',
        question: 'What does the applicant need to do to keep the offer?',
        answer: 'Send the soccer schedule by Friday',
        distractors: ['Stop playing soccer', 'Come to a second interview'],
        why: 'The manager can plan "if you can send me your game schedule by Friday." The word "otherwise" tells what happens if not.',
      },
    ],
    reading: [
      {
        id: 'g912-job-r1',
        source: 'HELP WANTED\nWeekends, 10 to 4\nAsk for Ms. Grant',
        question: 'When is the job?',
        answer: 'On weekends',
        distractors: ['In the evening', 'On school days'],
        why: 'The sign says, "Weekends, 10 to 4."',
      },
      {
        id: 'g912-job-r2',
        source:
          'Dear Ms. Grant,\nThank you for meeting with me on Tuesday. I enjoyed learning about the store, and I am excited about the chance to work with you. As you asked, I have attached my game schedule.\nSincerely,\nDavid Reyes',
        question: 'What is the main purpose of this email?',
        answer: 'To thank the manager and send information she requested',
        distractors: [
          'To ask the manager for directions to the store',
          'To tell the manager that he does not want the job',
          'To complain about the time of the interview',
        ],
        why: 'David writes "thank you for meeting with me" and "as you asked, I have attached my game schedule."',
      },
      {
        id: 'g912-job-r3',
        source:
          'Some researchers have found that teenagers who work a few hours a week learn to manage time and money. However, the benefits seem to disappear when students work more than about 20 hours. These students often sleep less and spend less time on schoolwork. The question, then, may not be whether teenagers should work, but how much.',
        question: 'Which statement best summarizes the author’s view?',
        answer: 'Working can help teenagers if the number of hours is limited.',
        distractors: [
          'Teenagers should not have jobs until they finish school.',
          'Working more hours always teaches teenagers more.',
          'Researchers have not studied teenagers who work.',
        ],
        why: 'The last sentence gives the view: the question is not "whether teenagers should work, but how much."',
      },
    ],
    speaking: [
      {
        id: 'g912-job-s1',
        model: {
          question: 'Describe the manager in the picture.',
          answer:
            'The manager is sitting behind the desk. She is holding a paper, and she is probably reading the application.',
        },
        question: 'Describe the applicant in the picture. What is happening?',
        starter: 'The applicant is',
        words: ['sitting', 'across from', 'interview', 'probably', 'answering'],
      },
      {
        id: 'g912-job-s2',
        model: {
          question: 'Tell me about a time you solved a problem.',
          answer:
            'Last year, my group had a project due on Monday, but one member got sick. I divided her part among the rest of us and called her to check our facts. We finished on time, and I learned that planning early makes problems smaller.',
        },
        question: 'Tell me about a skill you have. How did you learn it, and how could it help you at work?',
        starter: 'One skill I have is',
        words: ['learned', 'practice', 'responsible', 'for example', 'would help me'],
      },
    ],
    writing: {
      id: 'g912-job-w1',
      use: 'argue',
      prompt:
        'Should high school students have jobs during the school year? State your position, support it with reasons and respond to someone who disagrees.',
      starter: 'High school students',
      words: ['benefit', 'responsibility', 'however', 'some people argue', 'therefore'],
      checklist: [
        'I stated my position clearly.',
        'I supported it with reasons and details.',
        'I responded to someone who disagrees.',
      ],
      example:
        'High school students should be allowed to work during the school year, but only for a limited number of hours. A job teaches responsibility, because other people depend on you to arrive on time. It also helps students understand the value of money. Some people argue that work takes time away from studying, and that can be true. However, a student who works eight hours on a weekend still has every school night free. Therefore, schools and families should set limits instead of saying no.',
    },
  },
  {
    id: 'g912-wetland',
    grades: '9-12',
    title: 'Why wetlands matter',
    subject: 'Science',
    scene: 'wetland',
    sceneAlt:
      'A wetland between a farm field and a bay. Tall grass grows in shallow water. A white heron stands in the grass and fish swim in the bay.',
    listening: [
      {
        id: 'g912-wetland-l1',
        source: 'A wetland is land that is covered with shallow water.',
        question: 'What covers a wetland?',
        answer: 'Water',
        distractors: ['Snow', 'Buildings'],
        why: 'You hear that it is "covered with shallow water."',
      },
      {
        id: 'g912-wetland-l2',
        source:
          'When it rains hard, water runs off the fields and carries soil with it. As the water moves through the wetland, the plants slow it down. The soil sinks to the bottom, and cleaner water flows into the bay.',
        question: 'How do the plants help clean the water?',
        answer: 'They slow the water so the soil sinks.',
        distractors: ['They drink all of the water.', 'They push the soil into the bay.'],
        why: 'You hear, "the plants slow it down. The soil sinks to the bottom."',
      },
      {
        id: 'g912-wetland-l3',
        source:
          'People once thought of wetlands as wasted space, so they drained them to build roads and farms. Only later, when floods became worse, did many towns realize what they had lost. A wetland works like a sponge. It soaks up water during a storm and lets it go slowly.',
        question: 'Why does the speaker compare a wetland to a sponge?',
        answer: 'To explain how it reduces flooding',
        distractors: ['To show that it is small and soft', 'To argue that it is wasted space'],
        why: 'Like a sponge, a wetland "soaks up water during a storm and lets it go slowly," so less water floods the town.',
      },
    ],
    reading: [
      {
        id: 'g912-wetland-r1',
        source: 'Heron: a tall bird that hunts for fish in shallow water',
        question: 'What does a heron eat?',
        answer: 'Fish',
        distractors: ['Grass', 'Seeds'],
        why: 'The definition says it "hunts for fish."',
      },
      {
        id: 'g912-wetland-r2',
        source:
          'Fertilizer helps crops grow, but rain can wash it into a bay. There, it feeds tiny living things called algae. When large numbers of algae die and break down, they use up the oxygen in the water. Fish and crabs then have to leave the area or die.',
        question: 'What directly causes the loss of oxygen in the water?',
        answer: 'Large numbers of algae breaking down',
        distractors: ['Crops growing in the fields', 'Fish leaving the area', 'Rain falling on the bay'],
        why: 'The text says that when algae "die and break down, they use up the oxygen in the water."',
      },
      {
        id: 'g912-wetland-r3',
        source:
          'A company has proposed building stores on 40 acres of wetland. To replace what is lost, it promises to create a new wetland of the same size a few miles away. Although this plan sounds fair, studies of artificial wetlands suggest that they can take decades to support as many plants and animals as natural ones, and some never do. The town should consider what "the same size" really means.',
        question: 'Why does the author mention the phrase "the same size"?',
        answer: 'To suggest that equal area does not mean equal value',
        distractors: [
          'To prove that the new wetland will be larger',
          'To show that the company measured the land incorrectly',
          'To explain how stores can help plants and animals',
        ],
        why: 'The author doubts the plan because artificial wetlands "can take decades to support as many plants and animals as natural ones."',
      },
    ],
    speaking: [
      {
        id: 'g912-wetland-s1',
        model: {
          question: 'Describe the left side of the picture.',
          answer: 'On the left, there is a farm field with rows of plants. It is higher than the water next to it.',
        },
        question: 'Describe the middle and the right side of the picture.',
        starter: 'In the middle, there is',
        words: ['wetland', 'grass', 'heron', 'bay', 'shallow'],
      },
      {
        id: 'g912-wetland-s2',
        model: {
          question: 'What happens to rain that falls on the field?',
          answer:
            'When rain falls on the field, some of it runs downhill and picks up soil. Next, it enters the wetland, where the plants slow it down. By the time the water reaches the bay, it is cleaner than before.',
        },
        question: 'What could happen if the wetland were replaced with a parking lot? Explain the effects.',
        starter: 'If the wetland were replaced,',
        words: ['would', 'flood', 'habitat', 'as a result', 'soak up'],
      },
    ],
    writing: {
      id: 'g912-wetland-w1',
      use: 'explain',
      prompt:
        'Explain how a wetland affects the water, the animals and the people near it. Use the picture and what you have learned.',
      starter: 'A wetland affects everything around it.',
      words: ['filter', 'habitat', 'flooding', 'in addition', 'consequently'],
      checklist: [
        'I explained effects on water, animals and people.',
        'I gave causes and effects.',
        'I connected my ideas with words like "consequently".',
      ],
      example:
        'A wetland affects everything around it. First, its plants act as a filter. They slow the water that runs off fields, so soil and other materials sink before they reach the bay. In addition, the shallow water is a habitat for fish and for birds such as herons that hunt them. People benefit too. During a storm, a wetland soaks up a large amount of water; consequently, there is less flooding in nearby towns.',
    },
  },
  {
    id: 'g912-solar',
    grades: '9-12',
    title: 'Solar panels at school',
    subject: 'Math',
    scene: 'solar',
    sceneAlt:
      'A school building with solar panels on the roof under a bright sun. A sign says Cost 60,000 dollars, Saves 10,000 dollars a year.',
    listening: [
      {
        id: 'g912-solar-l1',
        source: 'The solar panels are on the roof.',
        question: 'Where are the solar panels?',
        answer: 'On the roof',
        distractors: ['Next to the door', 'In a classroom'],
        why: 'You hear, "The solar panels are on the roof."',
      },
      {
        id: 'g912-solar-l2',
        source:
          'The panels cost sixty thousand dollars. They will save the school about ten thousand dollars every year. So after about six years, the savings will equal the cost.',
        question: 'What will happen after about six years?',
        answer: 'The school will have saved as much as it paid.',
        distractors: ['The school will need to buy new panels.', 'The panels will stop saving money.'],
        why: 'You hear, "after about six years, the savings will equal the cost."',
      },
      {
        id: 'g912-solar-l3',
        source:
          'The estimate assumes that the price of electricity stays the same. In reality, the price has gone up in most recent years. If that continues, the panels will pay for themselves even sooner than we predicted.',
        question: 'How would a higher price for electricity change the estimate?',
        answer: 'The school would recover the cost faster.',
        distractors: ['The panels would cost more to buy.', 'The school would save less each year.'],
        why: 'When electricity costs more, each year of savings is worth more, so the panels pay for themselves "even sooner than we predicted."',
      },
    ],
    reading: [
      {
        id: 'g912-solar-r1',
        source: 'Cost: $60,000\nSaves: $10,000 each year',
        question: 'How much money do the panels save each year?',
        answer: '$10,000',
        distractors: ['$6,000', '$60,000'],
        why: 'The sign says, "Saves: $10,000 each year."',
      },
      {
        id: 'g912-solar-r2',
        source:
          'Let y be the number of years and S be the total savings in dollars. The equation S = 10,000y shows that the savings grow by the same amount each year. This kind of steady change is called a constant rate.',
        question: 'What does "constant rate" mean in this text?',
        answer: 'The change is the same every year.',
        distractors: [
          'The change becomes faster every year.',
          'The savings never change at all.',
          'The cost is paid one time only.',
        ],
        why: 'The text explains it: "the savings grow by the same amount each year."',
      },
      {
        id: 'g912-solar-r3',
        source:
          'Plan A costs $60,000 and saves $10,000 a year. Plan B costs $30,000 and saves $6,000 a year. A board member prefers Plan B because it pays for itself in five years instead of six. A student representative points out that the panels last at least 20 years. Over that time, she argues, Plan A would save far more, even after its higher cost is subtracted.',
        question: 'How do the two speakers differ?',
        answer: 'One looks at how soon the cost is recovered, and the other looks at the total savings over time.',
        distractors: [
          'One thinks solar panels work, and the other thinks they do not.',
          'One wants the higher cost, and the other wants no panels at all.',
          'One uses correct numbers, and the other uses incorrect numbers.',
        ],
        why: 'The board member cares that Plan B "pays for itself in five years." The student compares savings over "at least 20 years."',
      },
    ],
    speaking: [
      {
        id: 'g912-solar-s1',
        model: {
          question: 'What information does the sign give about cost?',
          answer: 'The sign shows that the solar panels cost sixty thousand dollars.',
        },
        question: 'What information does the sign give about savings? Describe the building too.',
        starter: 'The sign shows that',
        words: ['saves', 'each year', 'building', 'roof', 'panels'],
      },
      {
        id: 'g912-solar-s2',
        model: {
          question: 'How long does it take to recover the cost? Explain your reasoning.',
          answer:
            'It takes six years. The panels save ten thousand dollars each year. If you divide sixty thousand by ten thousand, you get six, so after six years the savings equal the cost.',
        },
        question: 'How much will the school have gained after ten years? Explain your reasoning.',
        starter: 'After ten years, the school will have',
        words: ['multiply', 'subtract', 'total', 'savings', 'therefore'],
      },
    ],
    writing: {
      id: 'g912-solar-w1',
      use: 'argue',
      prompt:
        'The school has $60,000. It can buy solar panels or new computers. Write to the principal. Recommend one choice and support it with evidence.',
      starter: 'Dear Principal,',
      words: ['recommend', 'evidence', 'long-term', 'on the other hand', 'for these reasons'],
      checklist: [
        'I made a clear recommendation.',
        'I used numbers or facts as evidence.',
        'I wrote about the other choice too.',
      ],
      example:
        'Dear Principal, I recommend that the school buy solar panels. The evidence is in the numbers. The panels cost $60,000, but they save $10,000 each year, so they pay for themselves in six years. On the other hand, new computers would help students right away, and I understand why some teachers want them. However, computers become old in a few years. Solar panels are a long-term choice, and the money we save could buy computers later. For these reasons, I hope you will choose the panels.',
    },
  },
];
