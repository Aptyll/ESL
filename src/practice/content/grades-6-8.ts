import type { PracticeSet } from '../types';

export const grades6to8: PracticeSet[] = [
  {
    id: 'g68-ice',
    grades: '6-8',
    title: 'Keeping ice cold',
    subject: 'Science',
    scene: 'lab',
    sceneAlt:
      'A science experiment. Cup A is wrapped in cloth and has a lot of ice. Cup B is not wrapped and has little ice and more water. A student wears safety glasses.',
    listening: [
      {
        id: 'g68-ice-l1',
        source: 'Before we start the experiment, put on your safety glasses.',
        question: 'What should students do first?',
        answer: 'Put on safety glasses',
        distractors: ['Clean the table', 'Pour the water'],
        why: 'The word "before" tells you this comes first: "put on your safety glasses."',
      },
      {
        id: 'g68-ice-l2',
        source:
          'We put the same amount of ice in two cups. We wrapped cup A in thick cloth. We left cup B with nothing around it. Then we waited thirty minutes and measured the ice that was left.',
        question: 'What was different about the two cups?',
        answer: 'Only one cup was wrapped in cloth.',
        distractors: ['Only one cup had ice in it.', 'One cup waited longer than the other.'],
        why: 'The ice and the time were the same. The speaker says, "We wrapped cup A in thick cloth."',
      },
      {
        id: 'g68-ice-l3',
        source:
          'You might think the cloth kept the ice cold because cloth is cold. In fact, cloth is not cold at all. It has tiny spaces filled with air, and heat moves slowly through air. The heat in the room could not reach the ice quickly, so less of it melted.',
        question: 'What mistake does the speaker correct?',
        answer: 'The idea that cloth itself is cold',
        distractors: ['The idea that ice can melt in a room', 'The idea that cloth has air in it'],
        why: 'The words "you might think" introduce the mistake, and "in fact" introduces the correction.',
      },
    ],
    reading: [
      {
        id: 'g68-ice-r1',
        source: 'Question: Does cloth slow down melting?\nMaterials: ice, two cups, cloth, a timer',
        question: 'What will students use to measure time?',
        answer: 'A timer',
        distractors: ['A cup', 'Cloth'],
        why: 'The list of materials includes "a timer."',
      },
      {
        id: 'g68-ice-r2',
        source:
          'After 30 minutes, 80 grams of ice were left in cup A, and 45 grams were left in cup B. Both cups started with 100 grams. The results support our prediction that cloth would slow down the melting.',
        question: 'What did the students predict?',
        answer: 'Ice would melt more slowly in the cup with cloth.',
        distractors: [
          'Ice would melt at the same speed in both cups.',
          'All of the ice would melt in 30 minutes.',
          'Ice would melt faster in the cup with cloth.',
        ],
        why: 'The text names their "prediction that cloth would slow down the melting."',
      },
      {
        id: 'g68-ice-r3',
        source:
          'Materials that slow the movement of heat are called insulators. Wool, foam and even snow are insulators because they trap air. Metal, in contrast, is a conductor, so heat passes through it easily. This explains why a metal spoon in hot soup soon feels hot, while a wooden one does not.',
        question: 'What can you conclude about wood?',
        answer: 'Heat moves through wood more slowly than through metal.',
        distractors: [
          'Wood is a better conductor than metal.',
          'Wood becomes colder when it is in soup.',
          'Wood and metal move heat in the same way.',
        ],
        why: 'The metal spoon "soon feels hot, while a wooden one does not," so wood slows the heat.',
      },
    ],
    speaking: [
      {
        id: 'g68-ice-s1',
        model: {
          question: 'Describe cup A.',
          answer: 'Cup A is wrapped in cloth. It still has a lot of ice in it, and there is only a little water.',
        },
        question: 'Describe cup B. How is it different from cup A?',
        starter: 'Cup B is not',
        words: ['wrapped', 'melted', 'less', 'water', 'however'],
      },
      {
        id: 'g68-ice-s2',
        model: {
          question: 'How would you test which cloth works best?',
          answer:
            'First, I would wrap each cup in a different kind of cloth. I would put the same amount of ice in every cup so the test is fair. After thirty minutes, I would measure the ice. The cup with the most ice has the best cloth.',
        },
        question:
          'Your lunch is cold in the morning. How could you keep it cold until noon? Explain why it would work.',
        starter: 'I could keep my lunch cold by',
        words: ['wrap', 'heat', 'slowly', 'as a result', 'so that'],
      },
    ],
    writing: {
      id: 'g68-ice-w1',
      use: 'explain',
      prompt:
        'Look at the experiment. Explain what happened to the ice in each cup and why. Use what you know about heat.',
      starter: 'The ice in the two cups melted at different speeds because',
      words: ['wrapped', 'heat', 'melted', 'in contrast', 'as a result'],
      checklist: [
        'I told what happened in both cups.',
        'I explained why it happened.',
        'I connected my ideas with words like "as a result".',
      ],
      example:
        'The ice in the two cups melted at different speeds because only cup A was wrapped in cloth. Cloth holds air, and heat moves slowly through air. As a result, the heat in the room could not reach the ice in cup A quickly, and most of it stayed frozen. In contrast, nothing protected cup B. Heat went through the sides of the cup, so more of its ice melted.',
    },
  },
  {
    id: 'g68-paper',
    grades: '6-8',
    title: 'The paper drive',
    subject: 'Math',
    scene: 'chart',
    sceneAlt: 'A bar chart called Paper recycled, in pounds. September 20, October 35, November 30, December 50.',
    listening: [
      {
        id: 'g68-paper-l1',
        source: 'In September, our school recycled twenty pounds of paper.',
        question: 'How much paper did the school recycle in September?',
        answer: 'Twenty pounds',
        distractors: ['Thirty pounds', 'Fifty pounds'],
        why: 'You hear, "our school recycled twenty pounds of paper."',
      },
      {
        id: 'g68-paper-l2',
        source:
          'The amount went up from September to October. It went down a little in November because we had a week of vacation. In December, we put a box in every classroom, and the amount went up again.',
        question: 'Why did the amount go down in November?',
        answer: 'There was a vacation.',
        distractors: ['The boxes were full.', 'Students used less paper in class.'],
        why: 'You hear, "It went down a little in November because we had a week of vacation."',
      },
      {
        id: 'g68-paper-l3',
        source:
          'Our goal for January is ten percent more than December. December was fifty pounds. Some students want a goal of one hundred pounds, but I think a goal should be hard and still possible.',
        question: 'What does the speaker think about a goal of one hundred pounds?',
        answer: 'It is probably too high.',
        distractors: ['It is exactly ten percent more.', 'It is too easy to reach.'],
        why: 'The speaker says a goal should be "still possible," so one hundred pounds seems like too much.',
      },
    ],
    reading: [
      {
        id: 'g68-paper-r1',
        source: 'December: 50 pounds\nThis was our best month!',
        question: 'Which month was the best?',
        answer: 'December',
        distractors: ['September', 'October'],
        why: 'Under "December" it says, "This was our best month!"',
      },
      {
        id: 'g68-paper-r2',
        source:
          'The school recycled 20 pounds of paper in September and 35 pounds in October. That is an increase of 15 pounds. If the amount increases by 15 pounds again, the next total will be 50 pounds.',
        question: 'What does the word "increase" tell you?',
        answer: 'The amount became larger.',
        distractors: ['The amount stayed the same.', 'The amount became smaller.', 'The amount was not measured.'],
        why: 'It went from 20 to 35, and the text calls that "an increase of 15 pounds."',
      },
      {
        id: 'g68-paper-r3',
        source:
          'Nina says, "We recycled more in October than in November, so students cared less in November." Tyler disagrees. "There were only 15 school days in November," he says. "October had 22. We should compare pounds per day, not pounds per month."',
        question: 'What is Tyler’s argument?',
        answer: 'The comparison is not fair because the months had different numbers of school days.',
        distractors: [
          'Students cared less about recycling in November.',
          'The school should recycle only in October.',
          'The numbers Nina used were written down incorrectly.',
        ],
        why: 'Tyler wants to "compare pounds per day" because November had fewer school days.',
      },
    ],
    speaking: [
      {
        id: 'g68-paper-s1',
        model: {
          question: 'What does the chart show about September and October?',
          answer:
            'The chart shows that the school recycled 20 pounds in September and 35 pounds in October. The amount went up.',
        },
        question: 'What does the chart show about November and December?',
        starter: 'The chart shows that',
        words: ['November', 'December', 'pounds', 'more than', 'went up'],
      },
      {
        id: 'g68-paper-s2',
        model: {
          question: 'What is the total for September and October? Explain how you found it.',
          answer:
            'The total is 55 pounds. I looked at the bars for both months. Then I added 20 and 35, and the sum is 55.',
        },
        question: 'How much more paper was recycled in December than in September? Explain how you found it.',
        starter: 'To find the difference, I',
        words: ['subtract', 'difference', 'from', 'equals', 'because'],
      },
    ],
    writing: {
      id: 'g68-paper-w1',
      use: 'argue',
      prompt:
        'Your school wants to recycle more. Should each classroom have a goal, or should the whole school share one goal? Give reasons for your choice.',
      starter: 'In my opinion,',
      words: ['in my opinion', 'one reason', 'for example', 'although', 'therefore'],
      checklist: [
        'I made my choice clear.',
        'I gave two or more reasons with details.',
        'I wrote about what someone who disagrees might say.',
      ],
      example:
        'In my opinion, each classroom should have its own goal. One reason is that a small group can see its own work. For example, my class would check our box every Friday. Although some people say a shared goal brings the school together, it is easy to think that someone else will do the work. Therefore, a goal for each classroom would help us recycle more.',
    },
  },
  {
    id: 'g68-bus',
    grades: '6-8',
    title: 'The Montgomery bus boycott',
    subject: 'Social studies',
    scene: 'bus',
    sceneAlt: 'A street in the 1950s. A bus with empty seats drives by while three people walk on the sidewalk.',
    listening: [
      {
        id: 'g68-bus-l1',
        source: 'The bus is almost empty. Many people are walking.',
        question: 'What are many people doing?',
        answer: 'Walking',
        distractors: ['Driving', 'Riding the bus'],
        why: 'You hear, "Many people are walking."',
      },
      {
        id: 'g68-bus-l2',
        source:
          'In 1955, buses in Montgomery, Alabama, were segregated. Black riders had to give up their seats to white riders. On December first, Rosa Parks refused to give up her seat, and she was arrested.',
        question: 'What did Rosa Parks do?',
        answer: 'She said no to an unfair rule.',
        distractors: ['She drove a bus in Montgomery.', 'She made the rule about seats.'],
        why: '"Refused" means said no. She "refused to give up her seat."',
      },
      {
        id: 'g68-bus-l3',
        source:
          'For more than a year, thousands of people did not ride the buses. They walked for miles or shared cars, even in bad weather. The bus company lost a great deal of money. This kind of protest, when people stop using or buying something, is called a boycott.',
        question: 'How did the boycott put pressure on the bus company?',
        answer: 'The company lost money because people did not ride.',
        distractors: ['The company had to buy cars for people.', 'The company had to repair its old buses.'],
        why: 'People stopped riding, and "the bus company lost a great deal of money."',
      },
    ],
    reading: [
      {
        id: 'g68-bus-r1',
        source: 'Do not ride the bus on Monday. Walk or share a car.',
        question: 'What does the sign ask people to do?',
        answer: 'Walk or share a car',
        distractors: ['Ride the bus', 'Stay on the bus'],
        why: 'The sign says, "Walk or share a car."',
      },
      {
        id: 'g68-bus-r2',
        source:
          'People in Montgomery helped each other during the boycott. Drivers picked up workers at certain corners. Churches raised money for gas. Because so many people worked together, the boycott lasted 381 days.',
        question: 'What is the main idea?',
        answer: 'The boycott lasted a long time because people cooperated.',
        distractors: [
          'Churches wanted to buy new buses.',
          'Workers did not like to share cars.',
          'Gas cost too much money in Montgomery.',
        ],
        why: 'The last sentence brings the details together: "Because so many people worked together, the boycott lasted 381 days."',
      },
      {
        id: 'g68-bus-r3',
        source:
          'In 1956, the Supreme Court ruled that segregation on Alabama’s buses was against the law. The decision ended the boycott, but it did not end segregation in schools, restaurants or jobs. Still, the boycott showed that ordinary people could bring change without violence, and later protests used the same idea.',
        question: 'Which sentence would the author most likely agree with?',
        answer: 'The boycott was an important step, but more work was needed.',
        distractors: [
          'The boycott ended all segregation in the United States.',
          'The boycott had no effect on later protests.',
          'Change happened only because of the Supreme Court.',
        ],
        why: 'The author says it "did not end segregation in schools" and also that it "showed that ordinary people could bring change."',
      },
    ],
    speaking: [
      {
        id: 'g68-bus-s1',
        model: {
          question: 'Describe the bus in the picture.',
          answer: 'The bus is green and white. It is driving down the street, and most of the seats are empty.',
        },
        question: 'Describe the people in the picture. What are they doing?',
        starter: 'The people are',
        words: ['walking', 'sidewalk', 'instead of', 'together', 'while'],
      },
      {
        id: 'g68-bus-s2',
        model: {
          question: 'Why did people decide to walk instead of ride?',
          answer:
            'People walked because they believed the rules on the buses were unfair. When they stopped riding, the company lost money. This showed everyone that they were serious about change.',
        },
        question: 'Why was it hard to keep the boycott going? How did people solve that problem?',
        starter: 'It was hard because',
        words: ['miles', 'work', 'shared', 'in order to', 'even though'],
      },
    ],
    writing: {
      id: 'g68-bus-w1',
      use: 'inform',
      prompt:
        'Write about a person who made things better for other people. The person can be famous or someone you know. Tell what the person did and what changed.',
      starter: 'One person who made a difference is',
      words: ['before', 'decided', 'as a result', 'changed', 'today'],
      checklist: ['I told who the person is.', 'I told what the person did, with details.', 'I told what changed.'],
      example:
        'One person who made a difference is my neighbor, Mrs. Lee. Before she moved here, the empty lot on our street was full of trash. She decided to clean it, and she asked every family to help for one hour. As a result, the lot changed into a garden. Today, people who never spoke to each other share vegetables and stories there.',
    },
  },
];
