const flashcard = document.getElementById('flashcard');
const questionText = document.getElementById('question-text');
const answerText = document.getElementById('answer-text');
const progressText = document.getElementById('progress-text');
const scoreText = document.getElementById('score-text');
const incorrectText = document.getElementById('incorrect-text');
const historyList = document.getElementById('history-list');
const incorrectList = document.getElementById('incorrect-list');
const cardForm = document.getElementById('card-form');
const newQuestion = document.getElementById('new-question');
const newAnswer = document.getElementById('new-answer');

const wrongBtn = document.getElementById('wrong-btn');
const rightBtn = document.getElementById('right-btn');
const playZone = document.getElementById('play-zone');
const completionScreen = document.getElementById('completion-screen');
const restartBtn = document.getElementById('restart-btn');
const finalCorrect = document.getElementById('final-correct');
const finalIncorrect = document.getElementById('final-incorrect');

// Active Deck state storage
let deck = JSON.parse(localStorage.getItem('smart_deck')) || [
    { id: 1, question: "What does HTML stand for?", answer: "HyperText Markup Language" },
    { id: 2, question: "Which CSS property changes text color?", answer: "color" },
    { id: 3, question: "What handles webpage interactivity?", answer: "JavaScript" }
];

// State arrays to keep tabs on grading performance metrics
let incorrectFlagBox = [];
let currentIndex = 0;
let correctCount = 0;
let incorrectCount = 0;

function updateCard() {
    flashcard.classList.remove('flipped');
    
    // Safety check if active database state deck loop runs empty
    if (deck.length === 0) {
        questionText.innerText = "No cards inside your deck! Create a few below.";
        answerText.innerText = "No cards inside your deck!";
        progressText.innerText = "0 / 0";
        return;
    }

    setTimeout(() => {
        questionText.innerText = deck[currentIndex].question;
        answerText.innerText = deck[currentIndex].answer;
        progressText.innerText = `${currentIndex + 1} / ${deck.length}`;
        scoreText.innerText = correctCount;
        incorrectText.innerText = incorrectCount;
    }, 150);
}

function renderLists() {
    // 1. Clear and Populate Total Main Manager Board List
    historyList.innerHTML = '';
    deck.forEach((card) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>Q:</strong> ${card.question}</span>
            <button class="delete-btn" onclick="deleteCard(${card.id})">&times;</button>
        `;
        historyList.appendChild(li);
    });

    // 2. Clear and Populate Incorrect Review List Box Panel
    incorrectList.innerHTML = '';
    incorrectFlagBox.forEach((card) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>❓ ${card.question} ➜ <strong>${card.answer}</strong></span>`;
        incorrectList.appendChild(li);
    });
}

// Click to trigger rotational flip action mechanics
flashcard.addEventListener('click', () => {
    if (deck.length > 0) flashcard.classList.toggle('flipped');
});

// Score handling triggers
rightBtn.addEventListener('click', () => {
    if (deck.length === 0) return;
    correctCount++;
    advanceSessionProgress();
});

wrongBtn.addEventListener('click', () => {
    if (deck.length === 0) return;
    incorrectCount++;
    
    // Add current active card metadata details to the incorrect box
    const currentCard = deck[currentIndex];
    if (!incorrectFlagBox.some(c => c.id === currentCard.id)) {
        incorrectFlagBox.push(currentCard);
    }
    
    advanceSessionProgress();
});

function advanceSessionProgress() {
    currentIndex++;
    
    // Check if user went through all active deck cards inside array loops
    if (currentIndex >= deck.length) {
        showCompletionScreen();
    } else {
        updateCard();
        renderLists();
    }
}

function showCompletionScreen() {
    // Hide active play workspace components
    playZone.classList.add('hidden');
    
    // Bind statistical score properties to celebration card panels
    finalCorrect.innerText = correctCount;
    finalIncorrect.innerText = incorrectCount;
    
    // Unveil celebration menu cards pane container framework layout
    completionScreen.classList.remove('hidden');
    renderLists();
}

restartBtn.addEventListener('click', () => {
    // Reset state parameters back down to default entry tracking metrics
    currentIndex = 0;
    correctCount = 0;
    incorrectCount = 0;
    incorrectFlagBox = []; // Clear the incorrect review box for the new round
    
    completionScreen.classList.add('hidden');
    playZone.classList.remove('hidden');
    
    updateCard();
    renderLists();
});

// Form Submission interceptor hook mechanics
cardForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newCard = {
        id: Date.now(),
        question: newQuestion.value,
        answer: newAnswer.value
    };

    deck.push(newCard);
    localStorage.setItem('smart_deck', JSON.stringify(deck));
    
    newQuestion.value = '';
    newAnswer.value = '';
    
    // Force immediate view reset layout checks if deck transition boundary was empty
    if(deck.length === 1) {
        currentIndex = 0;
        correctCount = 0;
        incorrectCount = 0;
    }
    
    updateCard();
    renderLists();
});

// Row delete window item array handler functions
window.deleteCard = function(id) {
    deck = deck.filter(card => card.id !== id);
    incorrectFlagBox = incorrectFlagBox.filter(card => card.id !== id);
    localStorage.setItem('smart_deck', JSON.stringify(deck));
    
    if (currentIndex >= deck.length && deck.length > 0) {
        currentIndex = deck.length - 1;
    }
    
    updateCard();
    renderLists();
};

// Start App Lifecycle loops
updateCard();
renderLists();
