const questions = [
    {
        question: "Which language is used to create web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which language is used for website styling?",
        options: ["CSS", "SQL", "Python", "C"],
        answer: "CSS"
    },
    {
        question: "What does JS stand for?",
        options: ["Java System", "JavaScript", "Just Script", "Java Software"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["<!-- -->", "//", "**", "##"],
        answer: "//"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const timerElement = document.getElementById("timer");
const questionNumber = document.getElementById("questionNumber");
const progress = document.getElementById("progress");
const result = document.getElementById("result");

function loadQuestion() {
    clearInterval(timerInterval);

    timeLeft = 30;
    selectedAnswer = null;
    timerElement.textContent = "Time: 30s";
    nextBtn.disabled = true;
    nextBtn.textContent = "Next Question";

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionElement.textContent = q.question;
    optionsElement.textContent = "";

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });

    startTimer();
}

function selectAnswer(button, answer) {
    if (selectedAnswer !== null) return;

    selectedAnswer = answer;

    document.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
    });

    button.classList.add("selected");
    nextBtn.disabled = false;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            nextBtn.disabled = false;
            nextBtn.textContent =
                currentQuestion === questions.length - 1
                ? "See Result"
                : "Next Question";

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.disabled = true;
            });
        }
    }, 1000);
}

nextBtn.addEventListener("click", () => {
    clearInterval(timerInterval);

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.hidden = true;
    optionsElement.hidden = true;
    nextBtn.hidden = true;
    timerElement.hidden = true;
    questionNumber.hidden = true;
    progress.style.width = "100%";

    result.hidden = false;

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;
}

document.getElementById("restartBtn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    questionElement.hidden = false;
    optionsElement.hidden = false;
    nextBtn.hidden = false;
    timerElement.hidden = false;
    questionNumber.hidden = false;
    result.hidden = true;

    loadQuestion();
});

loadQuestion();