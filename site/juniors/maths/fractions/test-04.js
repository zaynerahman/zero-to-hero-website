// ZERO TO HERO JUNIORS
// Interactive Fractions, Decimals & Percentages Test 04

const questions = [
    {
        "question": "Calculate 3/4 + 5/8. Give your answer as a mixed number.",
        "options": [
            "1 1/8",
            "1 1/4",
            "1 3/8",
            "1 5/8"
        ],
        "answer": 2,
        "explanation": "Convert 3/4 to 6/8. Add 6/8 + 5/8 = 11/8, which is 1 3/8."
    },
    {
        "question": "Calculate 2 1/3 − 5/6.",
        "options": [
            "1 1/2",
            "1 1/3",
            "1 2/3",
            "1 5/6"
        ],
        "answer": 0,
        "explanation": "Convert both values to sixths: 14/6 − 5/6 = 9/6 = 1 1/2."
    },
    {
        "question": "Calculate 4/5 × 15/16. Give your answer in its simplest form.",
        "options": [
            "2/3",
            "4/5",
            "5/8",
            "3/4"
        ],
        "answer": 3,
        "explanation": "Multiply the numerators and denominators: 60/80. Simplify by dividing both by 20 to obtain 3/4."
    },
    {
        "question": "Calculate 3/4 ÷ 1/8.",
        "options": [
            "3",
            "6",
            "8",
            "12"
        ],
        "answer": 1,
        "explanation": "Dividing by 1/8 is equivalent to multiplying by 8. Therefore, 3/4 × 8 = 6."
    },
    {
        "question": "Calculate 8.75 + 3.486.",
        "options": [
            "12.136",
            "12.336",
            "12.236",
            "11.236"
        ],
        "answer": 2,
        "explanation": "Write 8.75 as 8.750. Add 3.486 to obtain 12.236."
    },
    {
        "question": "Calculate 20.4 − 8.765.",
        "options": [
            "11.735",
            "12.635",
            "12.365",
            "11.635"
        ],
        "answer": 3,
        "explanation": "Write 20.4 as 20.400. Subtract 8.765 to obtain 11.635."
    },
    {
        "question": "Calculate 2.75 × 1.6.",
        "options": [
            "4.4",
            "44",
            "3.85",
            "4.8"
        ],
        "answer": 0,
        "explanation": "275 × 16 = 4400. There are three decimal places in total, giving 4.400 or 4.4."
    },
    {
        "question": "Calculate 14.4 ÷ 0.6.",
        "options": [
            "2.4",
            "24",
            "8.64",
            "240"
        ],
        "answer": 1,
        "explanation": "Multiply both numbers by 10 to obtain 144 ÷ 6 = 24."
    },
    {
        "question": "What is 17.5% of 240?",
        "options": [
            "36",
            "40",
            "48",
            "42"
        ],
        "answer": 3,
        "explanation": "10% is 24, 5% is 12 and 2.5% is 6. Add these together: 24 + 12 + 6 = 42."
    },
    {
        "question": "Increase £160 by 12.5%.",
        "options": [
            "£172.50",
            "£176",
            "£180",
            "£182.50"
        ],
        "answer": 2,
        "explanation": "12.5% is equivalent to 1/8. Divide £160 by 8 to get £20. Add £20 to obtain £180."
    },
    {
        "question": "A television costing £480 is reduced by 35%. What is its sale price?",
        "options": [
            "£312",
            "£336",
            "£168",
            "£345"
        ],
        "answer": 0,
        "explanation": "35% of £480 is £168. Subtract £168 from £480 to obtain £312."
    },
    {
        "question": "After a 15% discount, a coat costs £102. What was its original price?",
        "options": [
            "£117",
            "£120",
            "£115",
            "£125"
        ],
        "answer": 1,
        "explanation": "£102 represents 85% of the original price. Divide 102 by 85 and multiply by 100 to obtain £120."
    },
    {
        "question": "Which value is equivalent to 7/16?",
        "options": [
            "0.4375",
            "0.475",
            "0.375",
            "0.4575"
        ],
        "answer": 0,
        "explanation": "Divide 7 by 16 to obtain 0.4375, which is also equivalent to 43.75%."
    },
    {
        "question": "Which of these values is greatest?",
        "options": [
            "5/8",
            "0.635",
            "63%",
            "2/3"
        ],
        "answer": 3,
        "explanation": "Convert to percentages: 62.5%, 63.5%, 63% and approximately 66.67%. Therefore, 2/3 is greatest."
    },
    {
        "question": "Which list is arranged from smallest to largest?",
        "options": [
            "0.48, 45%, 1/2, 0.52",
            "45%, 0.48, 1/2, 0.52",
            "1/2, 45%, 0.48, 0.52",
            "45%, 1/2, 0.48, 0.52"
        ],
        "answer": 1,
        "explanation": "Convert all values into decimals: 0.45, 0.48, 0.50 and 0.52."
    },
    {
        "question": "Convert 1.375 into a mixed number in its simplest form.",
        "options": [
            "1 3/4",
            "1 5/8",
            "1 3/8",
            "1 1/4"
        ],
        "answer": 2,
        "explanation": "1.375 = 1 + 375/1000. Simplify 375/1000 by dividing both numbers by 125 to obtain 3/8."
    },
    {
        "question": "Ibrahim has £120. He spends 1/4 of his money on books and then spends 20% of the remaining money on games. How much does he have left?",
        "options": [
            "£72",
            "£66",
            "£78",
            "£90"
        ],
        "answer": 0,
        "explanation": "1/4 of £120 is £30, leaving £90. Then 20% of £90 is £18. Subtract £18 to obtain £72."
    },
    {
        "question": "A water tank contains 80 litres. Sophia uses 3/8 of the water and then adds 12.5 litres. How much water is now in the tank?",
        "options": [
            "50 litres",
            "57.5 litres",
            "67.5 litres",
            "62.5 litres"
        ],
        "answer": 3,
        "explanation": "3/8 of 80 is 30 litres. Subtract 30 from 80, leaving 50 litres. Add 12.5 to obtain 62.5 litres."
    },
    {
        "question": "Amelia scores 36 out of 45 in one test and 42 out of 50 in another. By how many percentage points is her second score higher?",
        "options": [
            "6 percentage points",
            "4 percentage points",
            "8 percentage points",
            "5 percentage points"
        ],
        "answer": 1,
        "explanation": "36/45 = 80% and 42/50 = 84%. The difference is 84 − 80 = 4 percentage points."
    },
    {
        "question": "A bicycle costs £320. Its price is reduced by 25% and then increased by 10% of the reduced price. What is the final price?",
        "options": [
            "£272",
            "£248",
            "£264",
            "£288"
        ],
        "answer": 2,
        "explanation": "25% of £320 is £80, giving a reduced price of £240. Increase £240 by 10%, which is £24. The final price is £264."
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
        message = "Outstanding work! You have demonstrated excellent fractions, decimals and percentages skills.";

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