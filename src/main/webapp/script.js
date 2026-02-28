const quizData = [
    {
        question: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheet", "Creative Style System", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which HTML tag is used for JavaScript?",
        options: ["<js>", "<javascript>", "<script>", "<code>"],
        answer: "<script>"
    }
];

let currentQuestion = 0;
let score = 0;
let time = 30;
let timer;

function loadQuestion() {
    clearInterval(timer);
    time = 30;
    document.getElementById("timer").textContent = "Time: 30s";

    const q = quizData[currentQuestion];
    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        optionsDiv.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").textContent = `Time: ${time}s`;

        if (time === 0) {
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }
    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    document.querySelector(".quiz-container").innerHTML = "";
    document.getElementById("score").textContent =
        `🎉 Quiz Finished! Your Score: ${score}/${quizData.length}`;
}

loadQuestion();
