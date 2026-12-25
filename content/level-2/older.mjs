// The version of Level 2 for grades 6 to 12: the same ten themes, with words, sentences and stories
// about teenage life. Kindergarten to 5th grade use content.mjs as it is.
// Entries look like those in content.mjs. A picture name alone takes that entry from content.mjs, and
// a part that is not here (phrases, story, link, contrast, act) is the same in both versions.
export const older = {
  day: {
    words: ['wakeup', ['take a shower', 'ducharse', 'shower'], 'getdressed', 'eatbreakfast', ['catch the bus', 'tomar el autobús', 'catchbus'], 'homework', ['cook dinner', 'cocinar la cena', 'cookdinner'], ['go to work', 'ir al trabajo', 'gotowork']],
    phrases: ['wakeseven', ['I take a shower before breakfast.', 'Me ducho antes del desayuno.', 'showerbefore', 'shower', ['bus', 'homework']], ['I go to work after school.', 'Voy al trabajo después de la escuela.', 'workafter', 'work', ['bed', 'breakfast']], 'homeworkbefore'],
    story: { title: 'Luis has a job', es: 'Luis tiene un trabajo', pages: [['First, Luis goes to school.', 'Primero, Luis va a la escuela.', 'luis1', 'school', ['bed', 'dinner']], ['After school, he works at a store.', 'Después de la escuela, trabaja en una tienda.', 'luis2', 'works', ['sleeps', 'eats']], ['Then he cooks dinner with his sister.', 'Luego cocina la cena con su hermana.', 'luis3', 'cooks', ['wakes', 'reads']], ["Last, he does his homework at nine o'clock.", 'Por último, hace la tarea a las nueve.', 'luis4', 'homework', ['breakfast', 'shower']]],
      questions: [['luis2', 'When does Luis work?', '¿Cuándo trabaja Luis?', 'after school', ['before school', 'in the morning']], ['luis3', 'Who cooks with Luis?', '¿Quién cocina con Luis?', 'his sister', ['his teacher', 'his friend']], ['luis4', 'What does Luis do last?', '¿Qué hace Luis por último?', 'He does his homework.', ['He cooks dinner.', 'He goes to school.']]] },
    link: ['I go to school, and then I go to work.', 'Voy a la escuela y luego voy al trabajo.', 'schoolthenwork', 'then', ['who', 'under']],
    act: ['First, open your book. Then write your name.', 'Primero, abre el libro. Luego escribe tu nombre.', 'actopenwrite'],
  },
  classes: {
    words: ['math', 'science', 'history', 'artclass', ['English', 'inglés', 'english'], 'music', 'pe', 'lunch'],
    phrases: ['firstmath', 'maphistory', 'artafterlunch', ['I need help in English class.', 'Necesito ayuda en la clase de inglés.', 'needenglish', 'help', ['lunch', 'two']]],
    story: { title: 'Where is my class?', es: '¿Dónde está mi clase?', pages: [['Rosa has a new schedule.', 'Rosa tiene un horario nuevo.', 'rosa1', 'new', ['hungry', 'two']], ['Her first class is science in room 12.', 'Su primera clase es ciencias en el salón 12.', 'rosa2', 'science', ['lunch', 'music']], ['She cannot find the room.', 'No encuentra el salón.', 'rosa3', 'find', ['eat', 'write']], ['A student helps her. Now she is in class.', 'Un estudiante la ayuda. Ahora está en clase.', 'rosa4', 'helps', ['kicks', 'reads']]],
      questions: [['rosa2', 'What is her first class?', '¿Cuál es su primera clase?', 'science', ['math', 'art']], ['rosa3', 'What is the problem?', '¿Cuál es el problema?', 'She cannot find the room.', ['She has no lunch.', 'She has no book.']], ['rosa4', 'Who helps Rosa?', '¿Quién ayuda a Rosa?', 'a student', ['her mother', 'the nurse']]] },
  },
  feelings: {
    words: ['hungry', 'thirsty', 'angry', 'worried', 'surprised', 'bored', 'excited', ['proud', 'orgulloso u orgullosa', 'proud']],
    phrases: ['needwater', 'worriedtest', ['She is excited about the game.', 'Ella está emocionada por el partido.', 'excitedgame', 'excited', ['thirsty', 'bored']], ['He is proud of his work.', 'Él está orgulloso de su trabajo.', 'proudwork', 'proud', ['hungry', 'angry']]],
    story: { title: 'The big test', es: 'El examen importante', pages: [['Kim is worried about her math test.', 'Kim está preocupada por su examen de matemáticas.', 'kim1', 'worried', ['hungry', 'thirsty']], ['She studies with a friend every day.', 'Estudia con un amigo todos los días.', 'kim2', 'friend', ['bus', 'chair']], ['She takes the test at school.', 'Hace el examen en la escuela.', 'kim3', 'test', ['bus', 'coat']], ['She gets an A! Now she is proud.', '¡Saca una A! Ahora está orgullosa.', 'kim4', 'proud', ['worried', 'angry']]],
      questions: [['kim1', 'Why is Kim worried?', '¿Por qué está preocupada Kim?', 'She has a math test.', ['She is hungry.', 'She is sick.']], ['kim2', 'Who does she study with?', '¿Con quién estudia?', 'a friend', ['her mother', 'her teacher']], ['kim4', 'How does Kim feel now?', '¿Cómo se siente Kim ahora?', 'proud', ['bored', 'worried']]] },
    link: ['I am tired because I work at night.', 'Estoy cansado porque trabajo de noche.', 'tiredwork', 'because', ['under', 'with']],
    contrast: [['She is happy about the test.', 'Ella está feliz por el examen.', 'shehappytest', 'happy', ['hungry', 'thirsty']], ['She is sad about the test.', 'Ella está triste por el examen.', 'shesadtest', 'test', ['lunch', 'bus']], ['He is sad about the test.', 'Él está triste por el examen.', 'hesadtest', 'sad', ['thirsty', 'hungry']]],
    act: ['First, look at the board. Then look at your teacher.', 'Primero, mira el pizarrón. Luego mira a tu maestro o maestra.', 'actboardteacher'],
  },
  move: {
    words: ['run', 'jump', 'kick', 'throw', 'swim', 'dance', 'climb', ['lift', 'levantar', 'lift']],
    phrases: ['runbus', 'throwtome', 'dancemusic', ['She can lift a heavy box.', 'Ella puede levantar una caja pesada.', 'liftbox', 'lift', ['swim', 'climb']]],
  },
  clothes: {
    words: ['shirt', 'pants', 'shoes', 'hat', 'coat', 'socks', 'gloves', 'umbrella'],
    story: { title: 'Clothes for work', es: 'Ropa para el trabajo', pages: [['Omar has a new job at a store.', 'Omar tiene un trabajo nuevo en una tienda.', 'omar1', 'job', ['coat', 'dog']], ['He needs black pants and black shoes.', 'Necesita pantalones negros y zapatos negros.', 'omar2', 'pants', ['gloves', 'books']], ['He buys a white shirt.', 'Compra una camisa blanca.', 'omar3', 'shirt', ['umbrella', 'hat']], ['Now he is ready for work.', 'Ahora está listo para el trabajo.', 'omar4', 'work', ['bed', 'lunch']]],
      questions: [['omar1', 'Why does Omar need new clothes?', '¿Por qué necesita Omar ropa nueva?', 'He has a new job.', ['It is cold.', 'He has a test.']], ['omar2', 'What color are the pants?', '¿De qué color son los pantalones?', 'black', ['white', 'blue']], ['omar3', 'What does Omar buy?', '¿Qué compra Omar?', 'a shirt', ['a coat', 'a hat']]] },
  },
  home: {
    words: ['kitchen', 'bedroom', 'bed', 'table', 'on', 'under', 'nextto', 'behind'],
    story: { title: 'Where is my phone?', es: '¿Dónde está mi teléfono?', pages: [['Rosa cannot find her phone.', 'Rosa no encuentra su teléfono.', 'phone1', 'phone', ['bed', 'kitchen']], ['She looks under the bed.', 'Mira debajo de la cama.', 'phone2', 'under', ['who', 'and']], ['Then she looks in the kitchen.', 'Luego mira en la cocina.', 'phone3', 'kitchen', ['bed', 'bus']], ['The phone is in her coat!', '¡El teléfono está en su abrigo!', 'phone4', 'coat', ['bed', 'kitchen']]],
      questions: [['phone1', 'What does Rosa want to find?', '¿Qué quiere encontrar Rosa?', 'her phone', ['her book', 'her shoes']], ['phone2', 'Where does she look first?', '¿Dónde mira primero?', 'under the bed', ['in the kitchen', 'at school']], ['phone4', 'Where is the phone?', '¿Dónde está el teléfono?', 'in her coat', ['under the bed', 'on the table']]] },
  },
  town: {
    words: ['doctor', 'firefighter', 'police', 'mechanic', 'cook', 'busdriver', 'builder', ['cashier', 'cajera o cajero', 'cashier']],
    phrases: ['doctorhelps', 'mechanicfixes', 'drivertakes', ['A builder makes houses.', 'Una constructora hace casas.', 'buildermakes', 'houses', ['cars', 'food']]],
    story: { title: 'The car stopped', es: 'El carro se paró', pages: [["Omar's car stopped on the road.", 'El carro de Omar se paró en el camino.', 'car1', 'stopped', ['climbed', 'jumped']], ['He called a mechanic.', 'Llamó a una mecánica.', 'car2', 'mechanic', ['doctor', 'cook']], ['The mechanic fixed the car in one hour.', 'La mecánica arregló el carro en una hora.', 'car3', 'fixed', ['cooked', 'kicked']], ['Omar was happy. He went home.', 'Omar estaba feliz. Se fue a casa.', 'car4', 'happy', ['angry', 'sick']]],
      questions: [['car1', 'What was the problem?', '¿Cuál fue el problema?', 'The car stopped.', ['Omar was sick.', 'It was cold.']], ['car2', 'Who did Omar call?', '¿A quién llamó Omar?', 'a mechanic', ['a doctor', 'a cook']], ['car3', 'When was the car ready?', '¿Cuándo estuvo listo el carro?', 'in one hour', ['in five hours', 'in two days']]] },
    contrast: [['The mechanic has a red car.', 'La mecánica tiene un carro rojo.', 'mechanicred', 'red', ['sick', 'two']], ['The mechanic has a blue car.', 'La mecánica tiene un carro azul.', 'mechanicblue', 'car', ['house', 'fish']], ['The doctor has a blue car.', 'La doctora tiene un carro azul.', 'doctorblue', 'doctor', ['kitchen', 'bed']]],
  },
  animals: {
    words: ['fish', 'bird', 'turtle', 'alligator', ['snake', 'serpiente', 'snake'], ['deer', 'venado', 'deer'], ['bear', 'oso', 'bear'], ['bee', 'abeja', 'bee']],
    phrases: ['birdfly', 'fishwater', ['A bee makes honey.', 'Una abeja hace miel.', 'beehoney', 'makes', ['reads', 'kicks']], ['A bear sleeps in the winter.', 'Un oso duerme en el invierno.', 'bearwinter', 'sleeps', ['sings', 'writes']]],
    story: { title: 'Why we need bees', es: 'Por qué necesitamos a las abejas', pages: [['A bee flies to a flower.', 'Una abeja vuela a una flor.', 'bee1', 'flower', ['school', 'bed']], ['It drinks from the flower.', 'Bebe de la flor.', 'bee2', 'drinks', ['reads', 'jumps']], ['Then it flies to more flowers.', 'Luego vuela a más flores.', 'bee3', 'flies', ['swims', 'sits']], ['Now the plants can make fruit.', 'Ahora las plantas pueden dar fruta.', 'bee4', 'fruit', ['music', 'homework']]],
      questions: [['bee1', 'Where does the bee fly first?', '¿A dónde vuela primero la abeja?', 'to a flower', ['to a house', 'to the water']], ['bee2', 'What does the bee do at the flower?', '¿Qué hace la abeja en la flor?', 'It drinks.', ['It sleeps.', 'It sings.']], ['bee4', 'What can the plants make now?', '¿Qué pueden dar ahora las plantas?', 'fruit', ['bees', 'water']]] },
    contrast: [['The bear is bigger than the snake.', 'El oso es más grande que la serpiente.', 'bearsnake', 'bear', ['water', 'flower']], ['The bear is bigger than the deer.', 'El oso es más grande que el venado.', 'beardeer', 'bigger', ['three', 'behind']], ['The deer is bigger than the snake.', 'El venado es más grande que la serpiente.', 'deersnake', 'deer', ['tree', 'cloud']]],
    act: ['First, stand up. Then raise your hand.', 'Primero, ponte de pie. Luego levanta la mano.', 'actstandraise'],
  },
  plants: {
    words: ['seed', 'soil', 'roots', 'stem', 'leaf', 'fruit', 'sunlight', 'grow'],
    story: { title: 'The plant test', es: 'La prueba de las plantas', pages: [['Mei had two little plants.', 'Mei tenía dos plantitas.', 'exp1', 'two', ['hungry', 'under']], ['She put one plant in the sun.', 'Puso una planta al sol.', 'exp2', 'sun', ['bed', 'bus']], ['She put one plant in a dark room.', 'Puso una planta en un cuarto oscuro.', 'exp3', 'dark', ['hungry', 'first']], ['The plant in the sun grew big.', 'La planta al sol creció mucho.', 'exp4', 'big', ['sick', 'dark']]],
      questions: [['exp1', 'How many plants did Mei have?', '¿Cuántas plantas tenía Mei?', 'two', ['one', 'five']], ['exp4', 'Which plant grew big?', '¿Qué planta creció mucho?', 'the plant in the sun', ['the plant in the dark', 'the plant at school']], ['exp3', 'Where was this plant?', '¿Dónde estaba esta planta?', 'in a dark room', ['in the sun', 'under a tree']]] },
    act: ['First, open your book. Then read.', 'Primero, abre el libro. Luego lee.', 'actopenread'],
  },
  store: {
    words: ['store', 'dollar', 'coins', 'buy', 'eggs', 'cheese', 'carrots', 'tomato'],
    story: { title: 'Ten dollars', es: 'Diez dólares', pages: [['Luis had ten dollars.', 'Luis tenía diez dólares.', 'ten1', 'ten', ['hungry', 'behind']], ['He bought lunch at the store.', 'Compró el almuerzo en la tienda.', 'ten2', 'bought', ['kicked', 'climbed']], ['Lunch cost six dollars.', 'El almuerzo costó seis dólares.', 'ten3', 'six', ['cold', 'under']], ['Now he has four dollars.', 'Ahora tiene cuatro dólares.', 'ten4', 'four', ['behind', 'thirsty']]],
      questions: [['ten1', 'How much money did Luis have first?', '¿Cuánto dinero tenía Luis primero?', 'ten dollars', ['six dollars', 'two dollars']], ['ten3', 'How much was the lunch?', '¿Cuánto costó el almuerzo?', 'six dollars', ['ten dollars', 'one dollar']], ['ten4', 'How much money does he have now?', '¿Cuánto dinero tiene ahora?', 'four dollars', ['nine dollars', 'ten dollars']]] },
  },
};
