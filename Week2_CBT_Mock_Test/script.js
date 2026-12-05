
const questions = [
    {
        question: "What does GMP stand for?",
        options: [
            "Good Manufacturing Practice",
            "General Medical Practice",
            "Global Manufacturing Process",
            "Good Marketing Practice"
        ],
        answer: 0
    },
    {
        question: "Which department is responsible for quality testing?",
        options: [
            "Human Resources",
            "Quality Control",
            "Marketing",
            "Finance"
        ],
        answer: 1
    },
    {
        question: "What does QA stand for?",
        options: [
            "Quality Analysis",
            "Quality Assurance",
            "Quick Assessment",
            "Quality Application"
        ],
        answer: 1
    },
    {
        question: "Which organization regulates medicines in India?",
        options: [
            "WHO",
            "UNICEF",
            "CDSCO",
            "UNESCO"
        ],
        answer: 2
    },
    {
        question: "What is the full form of SOP?",
        options: [
            "Standard Operating Procedure",
            "System Operating Process",
            "Safety Order Practice",
            "Standard Organization Plan"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeLeft = 600;
let examSubmitted = false;
let timerInterval;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const numberElement = document.getElementById("question-number");
const timerElement = document.getElementById("timer");
const scoreElement = document.getElementById("score");
const resultElement = document.getElementById("result");

function showQuestion() {
    const q = questions[currentQuestion];

    numberElement.textContent =
        (currentQuestion + 1) + " / " + questions.length;

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";

    q.options.forEach(function(option, index) {
        const label = document.createElement("label");
        label.className = "option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;
        radio.checked = userAnswers[currentQuestion] === index;
        radio.disabled = examSubmitted;

        radio.addEventListener("change", function() {
            userAnswers[currentQuestion] = index;
            updateScore();
        });

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));
        optionsElement.appendChild(label);
    });

    document.getElementById("previous-btn").disabled =
        currentQuestion === 0 || examSubmitted;

    document.getElementById("next-btn").disabled =
        currentQuestion === questions.length - 1 || examSubmitted;

    document.getElementById("submit-btn").disabled = examSubmitted;
}

function updateScore() {
    const score = userAnswers.reduce(function(total, answer, index) {
        return total + (answer === questions[index].answer ? 1 : 0);
    }, 0);

    scoreElement.textContent = score;
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerElement.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeLeft <= 0) {
        submitTest(true);
        return;
    }

    timeLeft--;
}

function submitTest(autoSubmit = false) {
    if (examSubmitted) return;

    if (!autoSubmit && !confirm("Are you sure you want to submit the test?")) {
        return;
    }

    examSubmitted = true;
    clearInterval(timerInterval);

    updateScore();

    const score = Number(scoreElement.textContent);
    const percentage = (score / questions.length) * 100;

    resultElement.innerHTML =
        "Test Completed!<br>" +
        "Your Score: " + score + " / " + questions.length +
        "<br>Percentage: " + percentage + "%";

    showQuestion();
    const reviewElement = document.getElementById("review");

reviewElement.innerHTML = "<h3>Answer Review</h3>";

questions.forEach(function(q, index) {
    const isCorrect = userAnswers[index] === q.answer;

    reviewElement.innerHTML += `
        <div class="review-item">
            <p><strong>Q${index + 1}: ${q.question}</strong></p>
            <p>Your Answer: ${
                userAnswers[index] === null
                ? "Not answered"
                : q.options[userAnswers[index]]
            }</p>
            <p>Correct Answer: ${q.options[q.answer]}</p>
            <p>${isCorrect ? "Correct" : "Incorrect"}</p>
        </div>
    `;
});
}

document.getElementById("next-btn")
    .addEventListener("click", nextQuestion);

document.getElementById("previous-btn")
    .addEventListener("click", previousQuestion);

document.getElementById("submit-btn")
    .addEventListener("click", function() {
        submitTest(false);
    });

showQuestion();
updateTimer();

timerInterval = setInterval(updateTimer, 1000);
