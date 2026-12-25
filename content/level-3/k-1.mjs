// Level 3 texts for kindergarten and grade 1. Everything here is read aloud to the student.
// talk = heard only. read = on the screen. Each question: [question, answer, [two wrong answers], why the answer is right]
// tell = the student speaks. write = the student draws and writes on paper.
export default {
  teamwork: {
    talk: { text: 'Mia and Leo want the red ball. Leo says, "Let’s take turns. You go first." Mia is happy.', q: [
      ['What do Mia and Leo want?', 'The red ball', ['The blue car', 'The big book'], 'You hear, "Mia and Leo want the red ball."'],
      ['Who goes first?', 'Mia', ['Leo', 'The teacher'], 'Leo tells Mia, "You go first."'],
      ['What is Leo’s idea?', 'To take turns', ['To go home', 'To hide the ball'], 'Leo says, "Let’s take turns."'] ] },
    read: { title: 'The Tall Tower', text: 'Our team made a tower. It fell down! That was a problem. Sam had an idea. We put the big blocks at the bottom. Now the tower is tall.', q: [
      ['What did the team make?', 'A tower', ['A cake', 'A boat'], 'The story says, "Our team made a tower."'],
      ['What was the problem?', 'The tower fell down.', ['Sam was sick.', 'The blocks were wet.'], 'The story says, "It fell down!"'],
      ['Where did they put the big blocks?', 'At the bottom', ['At the top', 'In a bag'], 'They put "the big blocks at the bottom."'] ] },
    tell: [
      { q: 'What do you share with a friend?', starter: 'I share my', words: ['toys', 'crayons', 'with'], model: 'I share my crayons with my friend Ana.' },
      { q: 'Two friends want one swing. What can they do?', starter: 'They can', words: ['take turns', 'first', 'then'], model: 'They can take turns. First Mia swings, and then Leo swings.' } ],
    write: { prompt: 'Draw you and a friend. You are working together. Write about your picture.', starter: 'We work together to', words: ['we', 'make', 'help'], check: ['I drew two people.', 'I wrote what we do.'], example: 'We work together to make a big house. I help my friend.' },
    order: ['We work and play together.', 'I share my toys with you.'],
  },
  storms: {
    talk: { text: 'Boys and girls, I hear thunder. Please stop playing. Line up at the door. We will go inside to be safe.', q: [
      ['What does the teacher hear?', 'Thunder', ['A bus', 'A bird'], 'The teacher says, "I hear thunder."'],
      ['Where do the children line up?', 'At the door', ['At the slide', 'At the bus'], 'The teacher says, "Line up at the door."'],
      ['Why do they go inside?', 'To be safe', ['To eat lunch', 'To see a movie'], 'The teacher says, "We will go inside to be safe."'] ] },
    read: { title: 'Bo and the Storm', text: 'Bo is a little dog. A storm came at night. Boom! The thunder was loud. Bo hid under the bed. I gave Bo a hug. Then Bo went to sleep.', q: [
      ['Who is Bo?', 'A little dog', ['A little boy', 'A big cat'], 'The story says, "Bo is a little dog."'],
      ['Where did Bo hide?', 'Under the bed', ['In a box', 'Behind a tree'], 'The story says, "Bo hid under the bed."'],
      ['Why did Bo hide?', 'The thunder was loud.', ['The bed was soft.', 'The sun was hot.'], '"The thunder was loud," so Bo was afraid.'] ] },
    tell: [
      { q: 'What do you see and hear in a storm?', starter: 'I see', words: ['rain', 'lightning', 'hear', 'thunder'], model: 'I see rain and lightning. I hear loud thunder.' },
      { q: 'What do you do when there is a storm?', starter: 'When there is a storm, I', words: ['inside', 'safe', 'with'], model: 'When there is a storm, I go inside. I stay with my family.' } ],
    write: { prompt: 'Draw a storm. Write what you see and hear.', starter: 'In the storm, I', words: ['see', 'hear', 'and'], check: ['I drew a storm.', 'I wrote what I see or hear.'], example: 'In the storm, I see rain. I hear thunder and wind.' },
    order: ['The wind blows and the rain falls.', 'We go inside to be safe.'],
  },
  graphs: {
    talk: { text: 'Our class likes fruit. Five children like apples. Three children like bananas. Two children like oranges.', q: [
      ['How many children like apples?', 'Five', ['Three', 'Two'], 'You hear, "Five children like apples."'],
      ['Which fruit do most children like?', 'Apples', ['Bananas', 'Oranges'], 'Five is more than three and two.'],
      ['How many children like oranges?', 'Two', ['Five', 'Ten'], 'You hear, "Two children like oranges."'] ] },
    read: { title: 'How We Come to School', text: 'This graph shows our class. Six children ride the bus. Four children walk. Four children come by car. Most children ride the bus.', pic: 'busgraph', q: [
      ['How many children walk?', 'Four', ['Six', 'One'], 'It says, "Four children walk."'],
      ['What do most children do?', 'Ride the bus', ['Walk', 'Come by car'], 'It says, "Most children ride the bus."'],
      ['Which two are the same?', 'Walk and car', ['Bus and car', 'Bus and walk'], 'Four children walk and four children come by car.'] ] },
    tell: [
      { q: 'What animal do you like the most? Tell why.', starter: 'I like', words: ['the most', 'because'], model: 'I like dogs the most because they play with me.' },
      { q: 'You have five crayons. Your friend has two. Who has more?', starter: 'I have', words: ['more', 'fewer', 'five', 'two'], model: 'I have more crayons. I have five, and my friend has two.' } ],
    write: { prompt: 'Draw four red apples and two green apples. Write about them.', starter: 'I see more', words: ['red', 'green', 'fewer'], check: ['I drew six apples.', 'I used "more" or "fewer".'], example: 'I see more red apples. I see fewer green apples.' },
    order: ['Most of us like red apples.', 'I have more than you do.'],
  },
  stories: {
    talk: { text: 'A little duck was lost. She said, "Where is my mother?" A frog said, "Come with me." At the end, the duck found her mother.', q: [
      ['Who was lost?', 'A little duck', ['A frog', 'A mother'], 'You hear, "A little duck was lost."'],
      ['Who helped the duck?', 'A frog', ['A dog', 'A fish'], 'The frog said, "Come with me."'],
      ['What happened at the end?', 'The duck found her mother.', ['The duck went to sleep.', 'The frog was lost.'], 'You hear, "At the end, the duck found her mother."'] ] },
    read: { title: 'The Red Hat', text: 'Ana lost her red hat. She looked under the bed. She looked in the box. Then she saw her cat. The cat was asleep in the hat! Ana laughed.', q: [
      ['What did Ana lose?', 'Her red hat', ['Her blue shoe', 'Her cat'], 'The story says, "Ana lost her red hat."'],
      ['Where did Ana look first?', 'Under the bed', ['In the box', 'In the tree'], 'First she looked "under the bed."'],
      ['Where was the cat?', 'In the hat', ['On the bed', 'At school'], 'The story says, "The cat was asleep in the hat!"'] ] },
    tell: [
      { q: 'Tell about a story you like. Who is in it?', starter: 'I like the story about', words: ['character', 'is', 'funny'], model: 'I like the story about three bears. The little bear is funny.' },
      { q: 'The duck was lost. How did she feel? Tell why.', starter: 'The duck felt', words: ['sad', 'scared', 'because', 'mother'], model: 'The duck felt sad because she could not find her mother.' } ],
    write: { prompt: 'Draw a story. Show the beginning and the end. Write about it.', starter: 'At the beginning,', words: ['at the end', 'then', 'was'], check: ['I drew the beginning and the end.', 'I wrote who is in my story.'], example: 'At the beginning, a bird was lost. At the end, the bird was at home.' },
    order: ['The cat sleeps in the hat.', 'She was sad because she was lost.'],
  },
  past: {
    talk: { text: 'Grandma did not ride a bus to school. She walked with her brother. Now I ride a yellow bus. We both like school!', q: [
      ['How did Grandma go to school?', 'She walked.', ['She rode a bus.', 'She rode a horse.'], 'You hear, "She walked with her brother."'],
      ['How does the child go to school now?', 'On a yellow bus', ['In a boat', 'On a bike'], 'You hear, "Now I ride a yellow bus."'],
      ['What is the same for both?', 'They like school.', ['They ride a bus.', 'They walk.'], 'You hear, "We both like school!"'] ] },
    read: { title: 'Long Ago', text: 'Long ago, there were no cars. People rode horses. There were no lights. People used candles at night. Now we have cars and lights. Many things change!', q: [
      ['What did people ride long ago?', 'Horses', ['Cars', 'Buses'], 'It says, "People rode horses."'],
      ['What did people use at night?', 'Candles', ['Phones', 'Umbrellas'], 'It says, "People used candles at night."'],
      ['What do we have now?', 'Cars and lights', ['No cars', 'Only candles'], 'It says, "Now we have cars and lights."'] ] },
    tell: [
      { q: 'You were a baby. What can you do now?', starter: 'Now I can', words: ['run', 'read', 'when', 'baby'], model: 'Now I can run and read. When I was a baby, I could not walk.' },
      { q: 'Tell about something old and something new.', starter: 'My old', words: ['new', 'is', 'but'], model: 'My old shoes are too small, but my new shoes are just right.' } ],
    write: { prompt: 'Draw you as a baby. Then draw you now. Write what changed.', starter: 'When I was a baby, I', words: ['now', 'I can', 'was'], check: ['I drew two pictures.', 'I wrote about now.'], example: 'When I was a baby, I was little. Now I can ride a bike.' },
    order: ['Long ago, people rode horses.', 'Now I ride the bus to school.'],
  },
  health: {
    talk: { text: 'It is time for lunch. First, wash your hands with soap. Next, dry your hands. Then, sit down and eat.', q: [
      ['What do you do first?', 'Wash your hands', ['Sit down', 'Eat'], 'You hear, "First, wash your hands with soap."'],
      ['What do you do after you wash?', 'Dry your hands', ['Go to sleep', 'Read a book'], 'You hear, "Next, dry your hands."'],
      ['What time is it?', 'Time for lunch', ['Time for bed', 'Time for art'], 'You hear, "It is time for lunch."'] ] },
    read: { title: 'Strong and Healthy', text: 'I want to be healthy. I eat apples and drink water. I run and jump with my friends. At night, I brush my teeth and go to sleep. I feel strong!', q: [
      ['What does the child eat?', 'Apples', ['Candy', 'Cake'], 'It says, "I eat apples and drink water."'],
      ['What does the child do with friends?', 'Run and jump', ['Eat and sleep', 'Read and write'], 'It says, "I run and jump with my friends."'],
      ['When does the child brush?', 'At night', ['At lunch', 'At recess'], 'It says, "At night, I brush my teeth."'] ] },
    tell: [
      { q: 'What do you do to be healthy?', starter: 'To be healthy, I', words: ['eat', 'exercise', 'sleep', 'and'], model: 'To be healthy, I eat fruit and I run at recess.' },
      { q: 'Tell how you wash your hands. What is first? What is next?', starter: 'First, I', words: ['water', 'soap', 'next', 'then'], model: 'First, I put water and soap on my hands. Next, I rub them. Then I dry them.' } ],
    write: { prompt: 'Draw a healthy food and draw yourself moving. Write about your picture.', starter: 'I am healthy because I', words: ['eat', 'run', 'play'], check: ['I drew a healthy food.', 'I wrote what I do.'], example: 'I am healthy because I eat carrots. I play and run.' },
    order: ['I wash my hands with soap.', 'I sleep so my body can rest.'],
  },
  turtles: {
    talk: { text: 'Look at the big turtle. She crawls on the beach at night. She makes a nest in the sand. She puts her eggs in the nest.', q: [
      ['Where is the turtle?', 'On the beach', ['In a tree', 'At the store'], 'You hear, "She crawls on the beach at night."'],
      ['What does she make?', 'A nest', ['A boat', 'A cake'], 'You hear, "She makes a nest in the sand."'],
      ['What does she put in the nest?', 'Her eggs', ['Her food', 'Her shell'], 'You hear, "She puts her eggs in the nest."'] ] },
    read: { title: 'Little Turtles', text: 'Baby turtles come out of the eggs. They are very little. They crawl to the ocean. Please do not touch them. We can protect the turtles.', q: [
      ['What comes out of the eggs?', 'Baby turtles', ['Baby birds', 'Little fish'], 'It says, "Baby turtles come out of the eggs."'],
      ['Where do they go?', 'To the ocean', ['To the road', 'To the woods'], 'It says, "They crawl to the ocean."'],
      ['What should we not do?', 'Touch the turtles', ['Look at the ocean', 'Protect the turtles'], 'It says, "Please do not touch them."'] ] },
    tell: [
      { q: 'What does a sea turtle look like?', starter: 'A sea turtle has', words: ['shell', 'big', 'hard'], model: 'A sea turtle has a big, hard shell.' },
      { q: 'How can we keep the beach clean for the turtles?', starter: 'We can', words: ['pick up', 'trash', 'so', 'safe'], model: 'We can pick up trash so the turtles are safe.' } ],
    write: { prompt: 'Draw a turtle and its nest. Write about the turtle.', starter: 'The turtle', words: ['nest', 'eggs', 'beach'], check: ['I drew a turtle and a nest.', 'I wrote what the turtle does.'], example: 'The turtle makes a nest on the beach. She has many eggs.' },
    order: ['The turtle makes a nest in the sand.', 'We can protect the little turtles.'],
  },
  garden: {
    talk: { text: 'We have two plants. The bean plant is tall. The flower is short. Tomorrow we will measure them again.', q: [
      ['Which plant is tall?', 'The bean plant', ['The flower', 'The tree'], 'You hear, "The bean plant is tall."'],
      ['How many plants do they have?', 'Two', ['Five', 'One'], 'You hear, "We have two plants."'],
      ['What will they do tomorrow?', 'Measure the plants', ['Eat the plants', 'Buy a tree'], 'You hear, "Tomorrow we will measure them again."'] ] },
    read: { title: 'Our Garden', text: 'We made a garden at school. We put the seeds in three long rows. Each day we give them water. My plant is as tall as my hand. Leo’s plant is as tall as his shoe!', q: [
      ['How many rows are in the garden?', 'Three', ['Two', 'Ten'], 'It says, "We put the seeds in three long rows."'],
      ['What do they give the seeds each day?', 'Water', ['Milk', 'Paper'], 'It says, "Each day we give them water."'],
      ['How tall is Leo’s plant?', 'As tall as his shoe', ['As tall as a house', 'As tall as a bus'], 'It says, "Leo’s plant is as tall as his shoe!"'] ] },
    tell: [
      { q: 'Name something long and something short.', starter: 'A', words: ['is long', 'is short', 'and'], model: 'A bus is long, and a crayon is short.' },
      { q: 'Who is taller, you or your teacher? How do you know?', starter: 'My teacher is', words: ['taller', 'than', 'because'], model: 'My teacher is taller than me. I know because I look up at her.' } ],
    write: { prompt: 'Draw a tall plant and a short plant. Write about them.', starter: 'One plant is', words: ['tall', 'short', 'the other'], check: ['I drew two plants.', 'I wrote "tall" and "short".'], example: 'One plant is tall. The other plant is short.' },
    order: ['The tree is taller than the house.', 'We put seeds in a long row.'],
  },
  opinions: {
    talk: { text: 'My favorite place is the park. I like it because it has a big slide. My sister likes the pool better.', q: [
      ['What place does the child like?', 'The park', ['The store', 'The library'], 'You hear, "My favorite place is the park."'],
      ['Why does the child like it?', 'It has a big slide.', ['It has a lot of books.', 'It is very quiet.'], 'The word "because" tells why: "because it has a big slide."'],
      ['What does the sister like better?', 'The pool', ['The slide', 'The park'], 'You hear, "My sister likes the pool better."'] ] },
    read: { title: 'A Class Pet', text: 'We can choose a class pet. I think a fish is the best pet. A fish is quiet. A fish does not need a walk. Ben wants a rabbit because it is soft.', q: [
      ['What does the writer want?', 'A fish', ['A rabbit', 'A dog'], 'It says, "I think a fish is the best pet."'],
      ['What is one good thing about a fish?', 'It is quiet.', ['It is soft.', 'It is big.'], 'It says, "A fish is quiet."'],
      ['Why does Ben want a rabbit?', 'It is soft.', ['It can swim.', 'It is quiet.'], 'Ben wants a rabbit "because it is soft."'] ] },
    tell: [
      { q: 'What is your favorite food? Tell why.', starter: 'My favorite food is', words: ['because', 'it is', 'I like'], model: 'My favorite food is soup because it is warm.' },
      { q: 'What pet is best for a class? Tell why.', starter: 'I think', words: ['the best', 'because', 'can'], model: 'I think a turtle is the best because it is slow and quiet.' } ],
    write: { prompt: 'What do you like to play? Draw it. Write why you like it.', starter: 'I like to play', words: ['because', 'fun', 'with'], check: ['I drew what I like to play.', 'I wrote why.'], example: 'I like to play soccer because I can run with my friends.' },
    order: ['I like dogs because they are fun.', 'I think red is better than blue.'],
  },
  voting: {
    talk: { text: 'We will read one book today. Raise your hand if you want the bear book. Now raise your hand if you want the train book. The train book wins!', q: [
      ['How do the children vote?', 'They raise their hands.', ['They stand up.', 'They write a name.'], 'The teacher says, "Raise your hand."'],
      ['How many books will they read today?', 'One', ['Two', 'Ten'], 'You hear, "We will read one book today."'],
      ['Which book wins?', 'The train book', ['The bear book', 'The dog book'], 'You hear, "The train book wins!"'] ] },
    read: { title: 'Our Rules', text: 'Our class has three rules. Be kind. Listen to the teacher. Walk in the hall. Rules help us stay safe. We follow the rules every day.', q: [
      ['How many rules does the class have?', 'Three', ['One', 'Six'], 'It says, "Our class has three rules."'],
      ['What do children do in the hall?', 'Walk', ['Run', 'Jump'], 'One rule is, "Walk in the hall."'],
      ['Why do they have rules?', 'To stay safe', ['To win a game', 'To go home'], 'It says, "Rules help us stay safe."'] ] },
    tell: [
      { q: 'What is one rule in your class?', starter: 'One rule is', words: ['we', 'do not', 'listen'], model: 'One rule is that we listen when a friend talks.' },
      { q: 'Why is it good to have rules?', starter: 'Rules are good because', words: ['safe', 'help', 'fair'], model: 'Rules are good because they help us stay safe and play fair.' } ],
    write: { prompt: 'Make a new rule for your class. Draw it and write it.', starter: 'Our rule is', words: ['be', 'help', 'please'], check: ['I drew my rule.', 'I wrote my rule.'], example: 'Our rule is to help a friend who is sad.' },
    order: ['We follow the rules at school.', 'Raise your hand if you want to vote.'],
  },
};
