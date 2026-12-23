// ZERO TO HERO JUNIORS
// Interactive Fractions Test 01

const questions = [
    {
        "question": "What is the numerator in 3/8?",
        "options": [
            "8",
            "3",
            "5",
            "11"
        ],
        "answer": 1,
        "explanation": "The numerator is the top number. It tells us how many equal parts are counted."
    },
    {
        "question": "A shape is divided into 12 equal parts. Five are shaded. What fraction is shaded?",
        "options": [
            "7/12",
            "5/7",
            "12/5",
            "5/12"
        ],
        "answer": 3,
        "explanation": "Five of the 12 equal parts are shaded, so the fraction is 5/12."
    },
    {
        "question": "Which fraction is equivalent to 2/3?",
        "options": [
            "8/12",
            "4/9",
            "6/12",
            "3/4"
        ],
        "answer": 0,
        "explanation": "Multiply both numerator and denominator by 4: 2/3 = 8/12."
    },
    {
        "question": "Complete the equivalent fraction: 3/5 = ?/20.",
        "options": [
            "6",
            "9",
            "12",
            "15"
        ],
        "answer": 2,
        "explanation": "20 ÷ 5 = 4, so multiply 3 by 4 to get 12."
    },
    {
        "question": "Simplify 12/18 to its lowest terms.",
        "options": [
            "3/4",
            "2/3",
            "6/9",
            "4/5"
        ],
        "answer": 1,
        "explanation": "Divide both numbers by their highest common factor, 6: 12/18 = 2/3."
    },
    {
        "question": "Simplify 21/35 to its lowest terms.",
        "options": [
            "7/15",
            "2/5",
            "5/7",
            "3/5"
        ],
        "answer": 3,
        "explanation": "Divide both numbers by 7: 21 ÷ 7 = 3 and 35 ÷ 7 = 5."
    },
    {
        "question": "Which fraction is greatest?",
        "options": [
            "3/4",
            "2/3",
            "5/8",
            "7/12"
        ],
        "answer": 0,
        "explanation": "Using denominator 24, the fractions are 18/24, 16/24, 15/24 and 14/24. The greatest is 3/4."
    },
    {
        "question": "Which list is in order from smallest to largest?",
        "options": [
            "1/2, 1/4, 3/4",
            "3/4, 1/2, 1/4",
            "1/4, 1/2, 3/4",
            "1/4, 3/4, 1/2"
        ],
        "answer": 2,
        "explanation": "Write 1/2 as 2/4. Then 1/4 < 2/4 < 3/4."
    },
    {
        "question": "Convert 11/4 into a mixed number.",
        "options": [
            "1 3/4",
            "2 3/4",
            "3 1/4",
            "2 1/4"
        ],
        "answer": 1,
        "explanation": "11 ÷ 4 = 2 remainder 3, giving 2 3/4."
    },
    {
        "question": "Convert 3 2/5 into an improper fraction.",
        "options": [
            "13/5",
            "15/5",
            "11/5",
            "17/5"
        ],
        "answer": 3,
        "explanation": "Multiply 3 by 5 and add 2: (15 + 2)/5 = 17/5."
    },
    {
        "question": "Calculate 2/7 + 3/7.",
        "options": [
            "5/7",
            "5/14",
            "6/7",
            "1/7"
        ],
        "answer": 0,
        "explanation": "The denominators are equal, so add the numerators: (2 + 3)/7 = 5/7."
    },
    {
        "question": "Calculate 1/3 + 1/4.",
        "options": [
            "2/7",
            "1/7",
            "7/12",
            "5/12"
        ],
        "answer": 2,
        "explanation": "Use denominator 12: 4/12 + 3/12 = 7/12."
    },
    {
        "question": "Calculate 7/9 − 2/9.",
        "options": [
            "5/18",
            "5/9",
            "9/9",
            "2/9"
        ],
        "answer": 1,
        "explanation": "Keep the denominator and subtract the numerators: (7 − 2)/9 = 5/9."
    },
    {
        "question": "Calculate 5/6 − 1/4.",
        "options": [
            "4/2",
            "4/10",
            "2/3",
            "7/12"
        ],
        "answer": 3,
        "explanation": "Use denominator 12: 10/12 − 3/12 = 7/12."
    },
    {
        "question": "Calculate 2/3 × 3/5. Give your answer in lowest terms.",
        "options": [
            "2/5",
            "5/8",
            "6/8",
            "3/5"
        ],
        "answer": 0,
        "explanation": "Multiply the numerators and denominators: 6/15. Divide both by 3 to get 2/5."
    },
    {
        "question": "Calculate 3 × 2/7.",
        "options": [
            "5/7",
            "6/21",
            "6/7",
            "2/21"
        ],
        "answer": 2,
        "explanation": "Multiply the numerator by 3: (3 × 2)/7 = 6/7."
    },
    {
        "question": "What is 3/8 of 48?",
        "options": [
            "6",
            "18",
            "24",
            "16"
        ],
        "answer": 1,
        "explanation": "Divide 48 by 8 to get 6, then multiply by 3 to get 18."
    },
    {
        "question": "What is 5/6 of 72?",
        "options": [
            "12",
            "48",
            "54",
            "60"
        ],
        "answer": 3,
        "explanation": "72 ÷ 6 = 12, then 12 × 5 = 60."
    },
    {
        "question": "Ibrahim reads 2/5 of a book on Monday and 1/4 on Tuesday. What fraction remains unread?",
        "options": [
            "7/20",
            "13/20",
            "3/9",
            "9/20"
        ],
        "answer": 0,
        "explanation": "He reads 8/20 + 5/20 = 13/20. Subtract from 20/20 to get 7/20."
    },
    {
        "question": "Sophia has 36 stickers. She gives 1/3 of them to Amelia and 1/4 of the original total to Ibrahim. How many remain?",
        "options": [
            "12",
            "21",
            "15",
            "9"
        ],
        "answer": 2,
        "explanation": "36 ÷ 3 = 12 and 36 ÷ 4 = 9. She gives away 21, leaving 36 − 21 = 15."
    }
];

// TEST VARIABLES

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeRemaining = 25 * 60;
let timerInterval = null;
let deadline = null;
let timedMode = true;
let testFinished = false;

const get = id => document.getElementById(id);

// START BUTTONS

get("start-test").disabled = false;
get("start-untimed-test").disabled = false;

get("start-test").addEventListener("click", () => startTest(true));

get("start-untimed-test").addEventListener("click", () => startTest(false));

// START TEST

function startTest(useTimer) {

    clearInterval(timerInterval);

    timedMode = useTimer;
    currentQuestion = 0;
    userAnswers = Array(questions.length).fill(null);
    timeRemaining = 25 * 60;
    testFinished = false;

    get("test-start").hidden = true;
    get("test-results").hidden = true;
    get("test-review").hidden = true;
    get("test-area").hidden = false;

    renderQuestion();
    updateProgress();

    if (timedMode) {
        deadline = Date.now() + 25 * 60 * 1000;
        updateTimer();
        timerInterval = setInterval(updateTimer, 1000);
    } else {
        get("test-timer").textContent = "Untimed";
    }

    get("test-area").scrollIntoView({
        behavior: "smooth"
    });
}

// COUNTDOWN TIMER

function updateTimer() {

    timeRemaining = Math.max(
        0,
        Math.ceil((deadline - Date.now()) / 1000)
    );

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    get("test-timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    if (timeRemaining <= 0) {
        finishTest();
    }
}

// DISPLAY QUESTION

function renderQuestion() {

    const item = questions[currentQuestion];

    get("question-counter").textContent =
        `${currentQuestion + 1} of ${questions.length}`;

    get("question-label").textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

    get("question-text").textContent = item.question;

    const container = get("answer-options");

    container.innerHTML = "";

    item.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        const selected = userAnswers[currentQuestion] === index;

        button.setAttribute("aria-pressed", selected);

        if (selected) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            userAnswers[currentQuestion] = index;

            renderQuestion();
            updateProgress();

            get("answer-options").children[index].focus();

        });

        container.appendChild(button);

    });

    get("previous-question").disabled =
        currentQuestion === 0;

    get("next-question").disabled =
        currentQuestion === questions.length - 1;

    renderNavigator();
}

// PREVIOUS QUESTION

get("previous-question").addEventListener("click", () => {

    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }

});

// NEXT QUESTION

get("next-question").addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    }

});

// QUESTION NAVIGATOR

function renderNavigator() {

    const navigator = get("question-navigator");

    navigator.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "question-number-button";

        button.textContent = index + 1;

        button.setAttribute(
            "aria-label",
            `Question ${index + 1}, ${
                userAnswers[index] !== null
                ? "answered"
                : "unanswered"
            }`
        );

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
            button.setAttribute("aria-current", "step");
        }

        button.addEventListener("click", () => {

            currentQuestion = index;

            renderQuestion();

            get("question-text").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

        navigator.appendChild(button);

    });

}

// UPDATE PROGRESS

function updateProgress() {

    const answered = userAnswers.filter(
        answer => answer !== null
    ).length;

    get("answered-counter").textContent =
        `${answered} of ${questions.length}`;

    const percentage =
        (answered / questions.length) * 100;

    get("test-progress-fill").style.width =
        percentage + "%";

    document.querySelector(".test-progress-track")
        .setAttribute("aria-valuenow", answered);

}

// SUBMIT TEST

get("submit-test").addEventListener("click", () => {

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    if (unanswered > 0) {

        const confirmed = confirm(
            `You still have ${unanswered} unanswered question(s). Are you sure you want to finish?`
        );

        if (!confirmed) return;

    }

    finishTest();

});

// AUTOMATIC MARKING

function finishTest() {

    if (testFinished) return;

    testFinished = true;

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((item, index) => {

        if (userAnswers[index] === item.answer) {
            score++;
        }

    });

    const percentage =
        Math.round((score / questions.length) * 100);

    let title;
    let icon;
    let message;

    if (percentage >= 90) {

        title = "Legendary Maths Hero";
        icon = "🏆";
        message = "Outstanding work! You have demonstrated excellent fractions skills.";

    } else if (percentage >= 75) {

        title = "Super Maths Hero";
        icon = "🥇";
        message = "Fantastic achievement! Your mathematical superpowers are growing.";

    } else if (percentage >= 60) {

        title = "Rising Maths Hero";
        icon = "🥈";
        message = "Great progress! Review your answers and keep building your confidence.";

    } else if (percentage >= 40) {

        title = "Hero in Training";
        icon = "🥉";
        message = "Well done for completing the challenge. Keep practising and developing your skills.";

    } else {

        title = "Beginning Your Hero Journey";
        icon = "⭐";
        message = "Every hero starts somewhere. Review the solutions and try again when you feel ready.";

    }

    get("achievement-icon").textContent = icon;
    get("achievement-title").textContent = title;
    get("result-score").textContent =
        `${score} / ${questions.length}`;

    get("result-percentage").textContent =
        percentage + "%";

    get("result-message").textContent = message;

    get("test-area").hidden = true;
    get("test-results").hidden = false;

    buildReview();

    get("test-results").scrollIntoView({
        behavior: "smooth"
    });

}

// WORKED SOLUTIONS

function buildReview() {

    const container = get("review-content");

    container.innerHTML = "";

    questions.forEach((item, index) => {

        const correct =
            userAnswers[index] === item.answer;

        const card = document.createElement("div");

        card.className = correct
            ? "test-panel review-correct"
            : "test-panel review-incorrect";

        const selectedAnswer =
            userAnswers[index] === null
            ? "Not answered"
            : item.options[userAnswers[index]];

        card.innerHTML = `
            <h3>
                ${correct ? "✅" : "❌"}
                Question ${index + 1}
            </h3>

            <p><strong>${item.question}</strong></p>

            <p>Your answer: ${selectedAnswer}</p>

            <p>
                <strong>Correct answer:</strong>
                ${item.options[item.answer]}
            </p>

            <p>
                <strong>Worked solution:</strong>
                ${item.explanation}
            </p>
        `;

        container.appendChild(card);

    });

}

// REVIEW ANSWERS

get("review-answers").addEventListener("click", () => {

    get("test-review").hidden = false;

    get("test-review").scrollIntoView({
        behavior: "smooth"
    });

});

// RESTART TEST

get("restart-test").addEventListener("click", () => {

    clearInterval(timerInterval);

    get("test-results").hidden = true;
    get("test-review").hidden = true;
    get("test-area").hidden = true;
    get("test-start").hidden = false;

    get("test-start").scrollIntoView({
        behavior: "smooth"
    });

});