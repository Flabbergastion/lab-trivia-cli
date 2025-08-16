const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const questions = [
    { question: 'What is the capital of France?', options: ['London', 'Paris', 'Rome'], answer: 'Paris' },
    { question: 'Who painted the ceiling of the Sistine Chapel?', options: ['Michelangelo', 'Donatello', 'Leonardo', 'Raphael'], answer: 'Michelangelo'},
    { question: 'What is the hardest natural substance on Earth?', options: ['Adamantium', 'Granite', 'Vibranium', 'Diamond'], answer: 'Diamond'},
    { question: 'What is the national animal of Scotland?', options: ['Dragon', 'Unicorn', 'Minotaur', 'Stallion'], answer: 'Unicorn'},
    { question: 'What is the main ingredient in guacamole?', options: ['Avocado', 'Tomato', 'Chiles', 'Kale'], answer: 'Avocado'},
    { question: 'Which planet has over 145 known moons?', options: ['Neptune', 'Saturn', 'Pluto', 'Sun'], answer: 'Saturn'},
    { question: 'Which country is a Florentine steak from?', options: ['France', 'Spain', 'Italy', 'Belgium'], answer: 'Italy'},
    { question: 'A camera inspired the original logo of what social media platform?', options: ['Facebook', 'Instagram', 'Snapchat', 'WhatsApp'], answer: 'Instagram'},
    { question: 'The term “Grand Prix” was first used in a motor race in which country?', options: ['France', 'Spain', 'Italy', 'Belgium'], answer: 'France'},
    { question: 'Which member of the Scooby Doo gang typically wears a purple dress?', options: ['Velma', 'Daphne', 'Shaggy', 'ScoobyDoo'], answer: 'Daphne'},
    { question: 'What type of fish is Nemo?', options: ['Clownfish', 'Rainbow Trout', 'Orangefish', 'Spotted Lionfish'], answer: 'Clownfish'},
    { question: 'How many legs does a spider have?', options: ['Eight', 'Ten', 'Six', 'Twelve'], answer: 'Eight'},
    { question: 'Which city was the first modern Olympic Games held?', options: ['Rome', 'Sparta', 'Florence', 'Athens'], answer: 'Athens'},
    { question: 'What is the tennis term for a serve that the opponent cannot touch?', options: ['Slam', 'Ace', 'Advantage', 'Deuce'], answer: 'Ace'},
    { question: 'What is the largest carnivore native to the UK?', options: ['Polar Bear', 'The Badger', 'Elephant Seal', 'Gigantosaurus'], answer: 'The Badger'},        
    
    


    // ... more questions
];

let score = 0;
let currentQuestionIndex = 0;
let gameTimer;
let questionTimer;

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    console.log('Welcome to the Trivia Game!');
    gameTimer = setTimeout(endGame, 60000); // 1 minute game duration
    presentQuestion();
}

function presentQuestion() {
    if (currentQuestionIndex >= questions.length || gameTimer._destroyed) { // Check if game ended
        endGame();
        return;
    }

    const q = questions[currentQuestionIndex];
    console.log(`\nQuestion ${currentQuestionIndex + 1}: ${q.question}`);
    q.options.forEach((option, i) => console.log(`${i + 1}. ${option}`));

    questionTimer = setTimeout(() => {
        console.log('\nTime\'s up!');
        currentQuestionIndex++;
        presentQuestion();
    }, 10000); // 10 seconds per question

    rl.question('Your answer (number): ', (answer) => {
        clearTimeout(questionTimer);
        const userAnswer = q.options[parseInt(answer) - 1];

        if (userAnswer === q.answer) {
            console.log('Correct!');
            score++;
        } else {
            console.log(`Incorrect! The answer was: ${q.answer}`);
        }

        currentQuestionIndex++;
        presentQuestion();
    });
}

function endGame() {
    clearTimeout(gameTimer);
    clearTimeout(questionTimer); // Clear any pending question timer
    console.log('\nGame Over!');
    console.log(`Your final score: ${score} out of ${questions.length}`);
    rl.close();
}

startGame();