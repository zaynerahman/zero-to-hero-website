// ZERO TO HERO JUNIORS
// Interactive Decimals Test 02

const questions = [
    {
        "question": "What is the value of the digit 6 in 4.268?",
        "options": [
            "0.6",
            "0.006",
            "0.06",
            "6"
        ],
        "answer": 2,
        "explanation": "The digit 6 is in the hundredths column, so its value is 0.06."
    },
    {
        "question": "Which number contains 5 ones, 3 tenths and 7 thousandths?",
        "options": [
            "5.307",
            "5.37",
            "5.037",
            "5.703"
        ],
        "answer": 0,
        "explanation": "5 + 0.3 + 0.007 = 5.307. A zero is needed in the hundredths column."
    },
    {
        "question": "Which decimal is greatest?",
        "options": [
            "0.809",
            "0.89",
            "0.819",
            "0.9"
        ],
        "answer": 3,
        "explanation": "Write each number to three decimal places: 0.809, 0.890, 0.819 and 0.900. The greatest is 0.900."
    },
    {
        "question": "Which list is arranged from smallest to largest?",
        "options": [
            "0.42, 0.402, 0.4, 0.45",
            "0.4, 0.402, 0.42, 0.45",
            "0.402, 0.4, 0.45, 0.42",
            "0.45, 0.42, 0.402, 0.4"
        ],
        "answer": 1,
        "explanation": "Compare 0.400, 0.402, 0.420 and 0.450 using their place values."
    },
    {
        "question": "Round 7.846 to one decimal place.",
        "options": [
            "7.8",
            "7.9",
            "7.84",
            "8.0"
        ],
        "answer": 0,
        "explanation": "The hundredths digit is 4. It is less than 5, so the tenths digit remains 8."
    },
    {
        "question": "Round 3.997 to two decimal places.",
        "options": [
            "3.99",
            "3.90",
            "3.98",
            "4.00"
        ],
        "answer": 3,
        "explanation": "The thousandths digit is 7, so round up. Carrying through the hundredths and tenths columns gives 4.00."
    },
    {
        "question": "Calculate 0.478 × 100.",
        "options": [
            "4.78",
            "47.8",
            "478",
            "0.00478"
        ],
        "answer": 1,
        "explanation": "Multiplying by 100 makes every digit worth 100 times as much. The answer is 47.8."
    },
    {
        "question": "Calculate 56.3 ÷ 1000.",
        "options": [
            "5.63",
            "0.563",
            "0.0563",
            "0.00563"
        ],
        "answer": 2,
        "explanation": "Dividing by 1000 makes every digit worth one thousandth of its original value."
    },
    {
        "question": "Calculate 6.48 + 3.75.",
        "options": [
            "9.23",
            "10.13",
            "9.123",
            "10.23"
        ],
        "answer": 3,
        "explanation": "Line up the decimal points and add: 6.48 + 3.75 = 10.23."
    },
    {
        "question": "Calculate 12.6 + 0.875.",
        "options": [
            "13.475",
            "12.975",
            "13.375",
            "12.1475"
        ],
        "answer": 0,
        "explanation": "Write 12.6 as 12.600. Then add 0.875 to obtain 13.475."
    },
    {
        "question": "Calculate 15.2 − 7.85.",
        "options": [
            "8.35",
            "7.45",
            "7.35",
            "8.45"
        ],
        "answer": 2,
        "explanation": "Write 15.2 as 15.20. Subtract 7.85 to obtain 7.35."
    },
    {
        "question": "Calculate 10 − 3.476.",
        "options": [
            "7.524",
            "6.524",
            "6.624",
            "7.476"
        ],
        "answer": 1,
        "explanation": "Write 10 as 10.000. Subtract 3.476 to obtain 6.524."
    },
    {
        "question": "Calculate 4.25 × 6.",
        "options": [
            "24.5",
            "25.05",
            "26.5",
            "25.5"
        ],
        "answer": 3,
        "explanation": "4 × 6 = 24 and 0.25 × 6 = 1.5. Add them together to get 25.5."
    },
    {
        "question": "Calculate 1.8 × 2.5.",
        "options": [
            "4.5",
            "45",
            "0.45",
            "3.5"
        ],
        "answer": 0,
        "explanation": "18 × 25 = 450. There are two decimal places in total, so the answer is 4.50."
    },
    {
        "question": "Calculate 18.72 ÷ 6.",
        "options": [
            "3.02",
            "3.12",
            "3.22",
            "31.2"
        ],
        "answer": 1,
        "explanation": "18 ÷ 6 = 3 and 0.72 ÷ 6 = 0.12. Add them together to obtain 3.12."
    },
    {
        "question": "Calculate 9.45 ÷ 0.5.",
        "options": [
            "4.725",
            "9.95",
            "18.9",
            "1.89"
        ],
        "answer": 2,
        "explanation": "Dividing by 0.5 is the same as multiplying by 2. Therefore, 9.45 × 2 = 18.9."
    },
    {
        "question": "Convert 0.45 into a fraction in its simplest form.",
        "options": [
            "4/5",
            "9/20",
            "5/9",
            "4/10"
        ],
        "answer": 1,
        "explanation": "0.45 = 45/100. Divide both numbers by 5 to obtain 9/20."
    },
    {
        "question": "Convert 0.072 into a percentage.",
        "options": [
            "72%",
            "0.72%",
            "0.072%",
            "7.2%"
        ],
        "answer": 3,
        "explanation": "Multiply the decimal by 100: 0.072 × 100 = 7.2%."
    },
    {
        "question": "Amelia buys four books costing £3.65 each. She pays with a £20 note. How much change does she receive?",
        "options": [
            "£5.40",
            "£6.40",
            "£14.60",
            "£4.60"
        ],
        "answer": 0,
        "explanation": "Four books cost 4 × £3.65 = £14.60. Subtract this from £20 to get £5.40."
    },
    {
        "question": "Ibrahim has 12.5 metres of rope. He uses 2.3 metres and cuts the remainder into six equal pieces. How long is each piece?",
        "options": [
            "1.5 metres",
            "2.1 metres",
            "1.7 metres",
            "1.9 metres"
        ],
        "answer": 2,
        "explanation": "12.5 − 2.3 = 10.2 metres remaining. Divide 10.2 by 6 to obtain 1.7 metres."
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
        message = "Outstanding work! You have demonstrated excellent decimal skills.";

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