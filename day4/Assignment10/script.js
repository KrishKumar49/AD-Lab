const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 2
    },
    {
        question: "Which planet is known as the Red Planet?",  
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        answer: 3
    }
];
let currentQuestionIndex = 0;
let score = 0;
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    quizContainer.innerHTML = `
        <h2>${currentQuestion.question}</h2>
        <ul>
            ${currentQuestion.options.map((option, index) => `
                <li><button onclick="selectOption(${index})">${option}</button></li>
            `).join('')}
        </ul>
    `;
}
function selectOption(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedIndex === currentQuestion.answer) {
        score++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    }
    else {
        showResult();
    }
}
function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.innerHTML = `<h2>Your Score: ${score} / ${questions.length}</h2>`;
}   
loadQuestion();


