// Level 4 texts for kindergarten and grade 1. Everything here is read aloud to the student.
// talk = heard only. read = on the screen. Each question: [question, answer, [two wrong answers], why the answer is right]
// tell = the student speaks. write = the student draws and writes on paper.
export default {
  mistakes: {
    talk: { text: 'Ben helps at lunch. He holds the milk with one hand. Oh no! The milk spills on the floor. "I am sorry," says Ben. "That is okay," says Dad. "Let’s clean it up. Next time, use two hands."', q: [
      ['What spills on the floor?', 'The milk', ['The soup', 'The paint'], 'You hear, "The milk spills on the floor."'],
      ['What does Dad tell Ben to do next time?', 'Use two hands', ['Eat more lunch', 'Go to his room'], 'Dad says, "Next time, use two hands."'],
      ['How does Dad feel?', 'He is not mad.', ['He is very mad.', 'He is sick.'], 'Dad says, "That is okay," and he helps.'] ] },
    read: { title: 'Mei and the Bike', text: 'Mei wants to ride a bike. She tries, but she falls down. She gets up and tries again. She falls again! Her sister says, "Look up, not down." Mei looks up. Now she can ride all the way to the big tree.', q: [
      ['What does Mei want to do?', 'Ride a bike', ['Climb a tree', 'Play ball'], 'The story says, "Mei wants to ride a bike."'],
      ['What does Mei do after she falls?', 'She tries again.', ['She goes home.', 'She yells at her sister.'], 'The story says, "She gets up and tries again."'],
      ['What helps Mei ride?', 'She looks up.', ['She gets a new bike.', 'She holds the tree.'], 'Her sister says, "Look up, not down."'] ] },
    tell: [
      { q: 'Tell about something that was hard for you. How did you learn it?', starter: 'It was hard for me to', words: ['first', 'then', 'practice'], model: 'It was hard for me to tie my shoes. First, my mom helped me. Then I practiced every day. Now I can do it.' },
      { q: 'Your friend makes a mistake and is sad. What can you say?', starter: 'I can say', words: ['okay', 'try again', 'help'], model: 'I can say, "It is okay. You can try again. I will help you."' } ],
    write: { prompt: 'Draw a time you made a mistake. Write what happened and how you fixed it.', starter: 'I made a mistake when', words: ['first', 'then', 'fixed', 'because'], check: ['I drew what happened.', 'I wrote how I fixed it.'], example: 'I made a mistake when I spilled my paint. Then I got a towel and I fixed it.' },
    order: ['I fell down, but I got up.', 'Next time, I will use two hands.'],
  },
  animals: {
    talk: { text: 'This is a rabbit. It has long ears, so it can hear a fox. It has strong back legs, so it can run fast. When a fox comes, the rabbit hides in a hole under the ground.', q: [
      ['What do the long ears do?', 'They help the rabbit hear.', ['They help the rabbit eat.', 'They help the rabbit fly.'], 'You hear, "It has long ears, so it can hear a fox."'],
      ['Where does the rabbit hide?', 'In a hole', ['In a tree', 'In a house'], 'You hear that it "hides in a hole under the ground."'],
      ['Why does the rabbit hide?', 'The fox wants to eat it.', ['The sun is too hot.', 'It wants to play.'], 'A fox eats rabbits. When a fox comes, the rabbit is not safe.'] ] },
    read: { title: 'Bears in Winter', text: 'In the fall, a bear eats and eats. It gets very fat. Then winter comes. It is cold, and there is not much food. The bear goes into its den. It sleeps for a long time. Its thick fur keeps it warm.', q: [
      ['When does the bear eat a lot?', 'In the fall', ['In the winter', 'At night'], 'It says, "In the fall, a bear eats and eats."'],
      ['Where does the bear sleep?', 'In its den', ['In the snow', 'In a nest'], 'It says, "The bear goes into its den."'],
      ['Why does the bear eat so much?', 'There is little food in winter.', ['It wants to run fast.', 'Its fur is too thin.'], 'In winter, "there is not much food."'] ] },
    tell: [
      { q: 'Pick an animal. What does it have? How does that help it?', starter: 'My animal is', words: ['wings', 'claws', 'tail', 'so it can'], model: 'My animal is a cat. It has sharp claws, so it can climb a tree. It has a long tail.' },
      { q: 'How are a bird and a fish not the same?', starter: 'A bird has', words: ['wings', 'fly', 'swim', 'but'], model: 'A bird has wings and can fly, but a fish has fins and can swim.' } ],
    write: { prompt: 'Draw an animal in its home. Write where it lives and what helps it.', starter: 'This is a', words: ['lives', 'has', 'so it can', 'because'], check: ['I drew the animal and its home.', 'I wrote where it lives.', 'I wrote what helps it.'], example: 'This is a fox. It lives in a den. It has good ears, so it can hear a mouse.' },
    order: ['The bird has wings, so it can fly.', 'The bear sleeps in its warm den.'],
  },
  speed: {
    talk: { text: 'Ana and Leo go to school. Ana walks. It takes ten minutes. Leo rides his bike. It takes five minutes. They leave home at the same time. Leo gets to school first and waits for Ana at the door.', q: [
      ['How does Leo go to school?', 'He rides a bike.', ['He walks.', 'He takes a bus.'], 'You hear, "Leo rides his bike."'],
      ['How long does Ana walk?', 'Ten minutes', ['Five minutes', 'Two minutes'], 'Ana walks, and "It takes ten minutes."'],
      ['Why does Leo get there first?', 'A bike is faster than walking.', ['He leaves home early.', 'Ana stops to play.'], 'They leave at the same time, but Leo takes five minutes and Ana takes ten.'] ] },
    read: { title: 'The Snail and the Bug', text: 'A snail and a bug had a race to the red flower. The bug was fast, but he stopped to eat a leaf. Then he stopped to nap. The snail was slow, but she did not stop. She got to the flower first!', q: [
      ['Where did they race to?', 'The red flower', ['The big rock', 'The green tree'], 'It says they "had a race to the red flower."'],
      ['What did the bug do?', 'He stopped two times.', ['He never stopped.', 'He got lost.'], 'The bug stopped "to eat a leaf," and then "to nap."'],
      ['Why did the snail win?', 'She did not stop.', ['She was faster.', 'She got a ride.'], 'The story says, "The snail was slow, but she did not stop."'] ] },
    tell: [
      { q: 'How do you come to school? Is it fast or slow?', starter: 'I come to school', words: ['walk', 'bus', 'minutes', 'far'], model: 'I come to school on the bus. It takes ten minutes because my house is far.' },
      { q: 'Look at a clock in your mind. What do you do early in the day? What do you do late?', starter: 'Early in the day, I', words: ['early', 'late', 'then'], model: 'Early in the day, I eat breakfast. Then I go to school. Late in the day, I take a bath.' } ],
    write: { prompt: 'Draw something fast and something slow. Write about them.', starter: 'A', words: ['fast', 'slow', 'but', 'than'], check: ['I drew two things.', 'I wrote which one is faster.'], example: 'A car is fast, but a turtle is slow. The car is faster than the turtle.' },
    order: ['A bus is faster than a bike.', 'We are late because we missed the bus.'],
  },
  folktales: {
    talk: { text: 'A king had a big stone in the road. "Who can move it?" he asked. Strong men pushed, but the stone did not move. Then a little girl dug a hole next to the stone. The stone rolled into the hole! "You are clever," said the king.', q: [
      ['What was in the road?', 'A big stone', ['A tall tree', 'A sleeping dog'], 'You hear, "A king had a big stone in the road."'],
      ['What did the girl do?', 'She dug a hole.', ['She called her dad.', 'She pushed hard.'], 'You hear, "a little girl dug a hole next to the stone."'],
      ['Why did the king say she was clever?', 'She had a good idea.', ['She was very strong.', 'She had a crown.'], 'Strong men could not move it, but the girl thought of a way.'] ] },
    read: { title: 'The Mouse and the Big Cat', text: 'A big cat caught a little mouse. "Please let me go," said the mouse. "One day I will help you." The cat laughed, but he let the mouse go. Later, the cat was stuck in a net. The mouse cut the net with her teeth. The cat was free!', q: [
      ['What did the mouse ask the cat to do?', 'Let her go', ['Give her food', 'Play a game'], 'The mouse said, "Please let me go."'],
      ['How did the mouse help the cat?', 'She cut the net.', ['She called a man.', 'She gave him milk.'], 'The story says, "The mouse cut the net with her teeth."'],
      ['What does this story teach us?', 'Little friends can help, too.', ['Cats are always mean.', 'Nets are fun.'], 'The cat laughed at first, but the little mouse helped him.'] ] },
    tell: [
      { q: 'Tell a story you know. What happens first? What happens at the end?', starter: 'This story is about', words: ['first', 'then', 'at the end'], model: 'This story is about three pigs. First, they make houses. Then a wolf comes. At the end, the pigs are safe in the brick house.' },
      { q: 'You find a magic hat. What can it do?', starter: 'My magic hat can', words: ['magic', 'when', 'then'], model: 'My magic hat can make me fly. When I put it on, I go up over the trees.' } ],
    write: { prompt: 'Draw a clever animal in a forest. Write what it does.', starter: 'One day, a clever', words: ['forest', 'said', 'then', 'at the end'], check: ['I drew the animal.', 'I wrote what it did.', 'My story has an end.'], example: 'One day, a clever bird saw a fox in the forest. The bird hid in a tree. At the end, the fox went home.' },
    order: ['The clever girl dug a big hole.', 'The mouse cut the net to help the cat.'],
  },
  moving: {
    talk: { text: 'Today we move to a new home. I put my teddy bear in my backpack. Mom puts the plates in a box. Dad puts the bed in the truck. I say goodbye to my neighbor, Mr. Lee. He gives me a card with his name and address, so I can write to him.', q: [
      ['What does the child put in the backpack?', 'A teddy bear', ['The plates', 'A bed'], 'You hear, "I put my teddy bear in my backpack."'],
      ['Who is Mr. Lee?', 'A neighbor', ['A teacher', 'A truck driver'], 'You hear, "my neighbor, Mr. Lee."'],
      ['Why does Mr. Lee give a card?', 'He wants to stay friends.', ['It is his birthday.', 'He wants a new home.'], 'The card has his address "so I can write to him."'] ] },
    read: { title: 'The First Day', text: 'Omar is new at school. He does not know where to sit. A girl waves at him. "Sit with me," she says. She shows him the gym, the library and the best slide. Now Omar has a friend. He tells his mom, "I want to go back tomorrow!"', q: [
      ['What does Omar not know?', 'Where to sit', ['How to read', 'His name'], 'It says, "He does not know where to sit."'],
      ['What does the girl show him?', 'Places at school', ['Her house', 'A new book'], 'She shows him "the gym, the library and the best slide."'],
      ['How does Omar feel at the end?', 'Happy', ['Scared', 'Sick'], 'Omar says, "I want to go back tomorrow!"'] ] },
    tell: [
      { q: 'A new child comes to your class. How can you help?', starter: 'I can help by', words: ['show', 'sit with', 'play', 'because'], model: 'I can help by showing the new child our room. We can sit together and play, because it is hard to be new.' },
      { q: 'You go on a long trip. What do you pack? Tell why.', starter: 'I pack', words: ['pack', 'because', 'need'], model: 'I pack a coat because it is cold there. I need my teddy bear to sleep.' } ],
    write: { prompt: 'Draw a place you miss or a place you want to go. Write about it.', starter: 'I want to go to', words: ['miss', 'because', 'there is', 'with'], check: ['I drew the place.', 'I wrote why I want to go there.'], example: 'I want to go to my grandma’s house. I miss her because she lives far away.' },
    order: ['I miss my friend because he moved away.', 'We put our toys in a big box.'],
  },
  caves: {
    talk: { text: 'Put on your hat and turn on your light. It is dark in the cave. Walk slowly, because the rocks are wet. Look up! Do you see the little bats? They sleep in the day. Please be quiet, so the bats can sleep.', q: [
      ['Why do the children need a light?', 'The cave is dark.', ['The cave is hot.', 'The cave is small.'], 'You hear, "It is dark in the cave."'],
      ['Why must they walk slowly?', 'The rocks are wet.', ['The bats are big.', 'They are tired.'], 'You hear, "Walk slowly, because the rocks are wet."'],
      ['When do the bats sleep?', 'In the day', ['At night', 'In the rain'], 'You hear, "They sleep in the day."'] ] },
    read: { title: 'Sam Finds a Shell', text: 'Sam dug a hole in his yard. He found a rock. In the rock, there was a little shell! But the sea was far away. "Long, long ago, the sea was here," said his teacher. "The shell turned into stone."', q: [
      ['What was in the rock?', 'A shell', ['A bone', 'A worm'], 'It says, "In the rock, there was a little shell!"'],
      ['What was here long ago?', 'The sea', ['A school', 'A farm'], 'The teacher said, "Long, long ago, the sea was here."'],
      ['Why was Sam surprised?', 'His home is far from the sea.', ['His yard is very big.', 'His shovel was new.'], 'It says, "But the sea was far away."'] ] },
    tell: [
      { q: 'You go into a dark cave. What do you see, hear and feel?', starter: 'In the cave, I see', words: ['dark', 'hear', 'feel', 'rocks'], model: 'In the cave, I see bats and big rocks. I hear water. I feel a little scared because it is dark.' },
      { q: 'What lives or grows under the ground?', starter: 'Under the ground, there are', words: ['worms', 'roots', 'bones', 'dig'], model: 'Under the ground, there are worms and roots. A rabbit can dig a home there, too.' } ],
    write: { prompt: 'Draw what you find when you dig a hole. Write about it.', starter: 'I dig a hole and', words: ['find', 'rock', 'bone', 'it is'], check: ['I drew what I found.', 'I wrote what it looks like.'], example: 'I dig a hole and find a big bone. It is white and hard. I think it is from a dinosaur.' },
    order: ['The cave is dark, so I need a light.', 'We dug a hole and found a bone.'],
  },
  farm: {
    talk: { text: 'Good morning! I am a farmer. I get up early, before the sun. First, I feed the hens. Then I pick up the eggs and put them in a box. A truck takes the eggs to the store. You can buy them and eat them for breakfast!', q: [
      ['What does the farmer do first?', 'Feed the hens', ['Drive the truck', 'Eat breakfast'], 'You hear, "First, I feed the hens."'],
      ['Where does the truck go?', 'To the store', ['To the school', 'To the farm'], 'You hear, "A truck takes the eggs to the store."'],
      ['When does the farmer get up?', 'When it is still dark', ['At lunch', 'After school'], 'The farmer gets up "before the sun."'] ] },
    read: { title: 'Where Does Bread Come From?', text: 'Bread starts on a farm. The farmer grows a crop called wheat. A machine cuts the wheat. Then a mill turns it into flour. The baker mixes the flour with water. He bakes it in the oven. Now we have fresh bread!', q: [
      ['What crop do we need for bread?', 'Wheat', ['Apples', 'Carrots'], 'It says, "The farmer grows a crop called wheat."'],
      ['What does the mill make?', 'Flour', ['Milk', 'Water'], 'It says, "a mill turns it into flour."'],
      ['What happens last?', 'The bread is baked.', ['The wheat is cut.', 'The wheat grows.'], 'The baker "bakes it in the oven" at the end.'] ] },
    tell: [
      { q: 'What food do you like? Where does it come from?', starter: 'I like', words: ['farm', 'grows', 'comes from', 'store'], model: 'I like corn. It grows on a farm. Then a truck takes it to the store.' },
      { q: 'You have a little store. What do you sell? Tell why people buy it.', starter: 'In my store, I sell', words: ['sell', 'fresh', 'because'], model: 'In my store, I sell fresh bread. People buy it because it smells good.' } ],
    write: { prompt: 'Draw how an apple gets from the tree to you. Write the steps.', starter: 'First, a farmer', words: ['first', 'then', 'truck', 'store'], check: ['I drew two or more steps.', 'I used "first" and "then".'], example: 'First, a farmer picks the apple. Then a truck takes it to the store. We buy it and eat it.' },
    order: ['The truck takes fresh eggs to the store.', 'We pick the corn and put it in boxes.'],
  },
  reviews: {
    talk: { text: 'I saw a movie about a penguin who wants to fly. The penguin was very funny. He put paper wings on his arms! I did not like the storm because it was scary. But the end was happy, so I want to see it again.', q: [
      ['Who is the movie about?', 'A penguin', ['A pirate', 'A plane'], 'You hear, "I saw a movie about a penguin who wants to fly."'],
      ['Which part did the child not like?', 'The storm', ['The end', 'The paper wings'], 'You hear, "I did not like the storm because it was scary."'],
      ['Does the child like the movie?', 'Yes, most of it', ['No, not at all', 'We do not know'], 'The child says, "I want to see it again."'] ] },
    read: { title: 'My Book Review', text: 'I read a book called "Too Many Cats." A boy finds one cat, then two cats, then ten cats! The cats sleep in his shoes. The pictures are funny. Some words are hard, but my sister helped me. I think you will like this book if you like cats.', q: [
      ['What is the book about?', 'A boy and many cats', ['A girl and her sister', 'A dog in a shoe'], 'It says, "A boy finds one cat, then two cats, then ten cats!"'],
      ['What was hard for the child?', 'Some of the words', ['The pictures', 'Finding the book'], 'It says, "Some words are hard."'],
      ['Who will like this book?', 'People who like cats', ['People who like fish', 'Only teachers'], 'It says, "you will like this book if you like cats."'] ] },
    tell: [
      { q: 'What movie or show do you like? Tell two reasons.', starter: 'I like the show', words: ['because', 'funny', 'and', 'also'], model: 'I like the show about the blue dog because it is funny. I also like the songs.' },
      { q: 'What is boring to you? What is interesting?', starter: 'I think', words: ['boring', 'interesting', 'but', 'because'], model: 'I think waiting is boring, but bugs are interesting because they are all different.' } ],
    write: { prompt: 'Draw a part of a book you like. Write why you like it.', starter: 'I like the book about', words: ['because', 'funny', 'the best part', 'when'], check: ['I drew a part of the book.', 'I wrote why I like it.'], example: 'I like the book about a bear because it is funny. The best part is when he sits on a cake.' },
    order: ['The movie was funny, but it was long.', 'I like this book because it has cats.'],
  },
  recipes: {
    talk: { text: 'Let’s make fruit salad. First, wash your hands. Next, cut two bananas and one apple. Ask a grown-up to help you cut. Put the fruit in a bowl and mix it. Last, pour a little orange juice on top. Yum!', q: [
      ['What do you do first?', 'Wash your hands', ['Cut the apple', 'Pour the juice'], 'You hear, "First, wash your hands."'],
      ['How many bananas do you need?', 'Two', ['One', 'Four'], 'You hear, "cut two bananas and one apple."'],
      ['Why should a grown-up help?', 'A knife is sharp.', ['The bowl is heavy.', 'The juice is cold.'], 'You hear, "Ask a grown-up to help you cut." Cutting can hurt you.'] ] },
    read: { title: 'Half for You', text: 'Lena and Max have one big cookie. They both want it. Lena cuts the cookie. One part is big, and one part is small. "That is not half!" says Max. So Lena cuts a little from the big part and eats it. Now the two parts are the same.', q: [
      ['How many cookies do they have at first?', 'One', ['Two', 'Three'], 'It says they "have one big cookie."'],
      ['Why does Max say, "That is not half"?', 'The parts are not the same.', ['He does not like cookies.', 'The cookie is hot.'], 'It says, "One part is big, and one part is small."'],
      ['What does Lena do to fix it?', 'She eats a little of the big part.', ['She gets a new cookie.', 'She gives Max both parts.'], 'Lena "cuts a little from the big part and eats it."'] ] },
    tell: [
      { q: 'What food can you make? Tell the steps.', starter: 'I can make', words: ['first', 'next', 'last', 'mix'], model: 'I can make a sandwich. First, I get two pieces of bread. Next, I put cheese on it. Last, I eat it!' },
      { q: 'You have six grapes and one friend. How can you share?', starter: 'We can share', words: ['half', 'each', 'the same'], model: 'We can share the grapes. I get three and my friend gets three. It is the same for each of us.' } ],
    write: { prompt: 'Draw a food you like. Write how to make it.', starter: 'To make', words: ['first', 'mix', 'then', 'bake'], check: ['I drew the food.', 'I wrote two or more steps.'], example: 'To make a cake, first mix eggs and milk. Then bake it in the oven.' },
    order: ['Mix the eggs and the milk first.', 'You get half and I get half.'],
  },
  music: {
    talk: { text: 'Sit in a circle, please. Everyone gets an instrument. When I hold up my hand, play your drum. When I put my hand down, stop and be quiet. First we will play slowly, and then we will play fast. Are you ready?', q: [
      ['What does each child get?', 'An instrument', ['A chair', 'A book'], 'You hear, "Everyone gets an instrument."'],
      ['When should the children stop?', 'When the teacher’s hand is down', ['When the bell rings', 'When they are tired'], 'You hear, "When I put my hand down, stop and be quiet."'],
      ['How will they play at the end?', 'Fast', ['Slowly', 'Sadly'], 'You hear, "First we will play slowly, and then we will play fast."'] ] },
    read: { title: 'Grandpa’s Guitar', text: 'Grandpa has an old guitar. At night, he plays it for us. My brother hits a pot with a spoon to keep the beat. I clap my hands and sing. The dog sings, too! "We are the best band in town," says Grandpa.', q: [
      ['When does Grandpa play?', 'At night', ['In the morning', 'At school'], 'It says, "At night, he plays it for us."'],
      ['What does the brother use for a drum?', 'A pot', ['A box', 'A guitar'], 'It says, "My brother hits a pot with a spoon."'],
      ['How does the family feel?', 'They are having fun.', ['They are sleepy.', 'They are mad at the dog.'], 'They all play and sing. Grandpa says, "We are the best band in town."'] ] },
    tell: [
      { q: 'What music do you like? What do you do when you hear it?', starter: 'I like music that is', words: ['fast', 'quiet', 'clap', 'dance', 'when'], model: 'I like music that is fast. When I hear it, I dance and clap my hands.' },
      { q: 'You can play any instrument. Which one do you pick? Tell why.', starter: 'I pick the', words: ['drum', 'guitar', 'because'], model: 'I pick the drum because it is loud and I can make a beat.' } ],
    write: { prompt: 'Draw you and your family or friends with music. Write what each person does.', starter: 'I play the', words: ['drum', 'sings', 'claps', 'and'], check: ['I drew two or more people.', 'I wrote what they do.'], example: 'I play the drum. My mom sings and my brother claps his hands.' },
    order: ['He plays the drum and I sing.', 'We clap our hands to the beat.'],
  },
};
