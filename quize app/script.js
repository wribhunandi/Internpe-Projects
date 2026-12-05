const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            {"text": "London" , "correct": false},
            {"text": "Berlin" , "correct": false},
            {"text": "Paris" , "correct": true},
            {"text": "Madrid" , "correct": false}
        ]
    },
    {
        question: "What is the capital of Germany?",
        answers: [
            {"text": "London" , "correct": false},
            {"text": "Berlin" , "correct": true},
            {"text": "Paris" , "correct": false},
            {"text": "Madrid" , "correct": false}
        ]
    },
    {
        question: "What is the capital of Spain?",
        answers: [
            {"text": "London" , "correct": false},
            {"text": "Berlin" , "correct": false},
            {"text": "Paris" , "correct": false},
            {"text": "Madrid" , "correct": true}
        ]
    },
    {
        question: "What is the capital of Italy?",
        answers: [
            {"text": "London" , "correct": false},
            {"text": "Berlin" , "correct": false},
            {"text": "Paris" , "correct": false},
            {"text": "Rome" , "correct": true}
        ]
    },
    {
        question: "What is the capital of India?",
        answers: [
            {"text": "Kolkata" , "correct": false},
            {"text": "Bombay" , "correct": false},
            {"text": "New Delhi" , "correct": true},
            {"text": "Chennai" , "correct": false}
        ]
    },
    {
        question: "What is the capital of Japan?",
        answers: [
            {"text": "Tokyo" , "correct": true},
            {"text": "Osaka" , "correct": false},
            {"text": "Kyoto" , "correct": false},
            {"text": "Hokkaido" , "correct": false}
        ]
    },
    {
        question: "What is the capital of China?",
        answers: [
            {"text": "Beijing" , "correct": true},
            {"text": "Shanghai" , "correct": false},
            {"text": "Guangzhou" , "correct": false},
            {"text": "Shenzhen" , "correct": false}
        ]
    }

];
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer_button");
const nextButton = document.getElementById("next_btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerElement.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", (event) => selectAnswer(event, answer));
    });
}
function resetState() {
    nextButton.style.display = "none";
    while (answerElement.firstChild) {
        answerElement.removeChild(answerElement.firstChild);
    }
}
function selectAnswer(event, answer) {
    const selectedButton = event.currentTarget;
    const isCorrect = answer.correct;
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    }else{
        selectedButton.classList.add("incorrect");
    }
    Array.from(answerElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}
startQuiz();
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        resetState();
        questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
    }
}
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});