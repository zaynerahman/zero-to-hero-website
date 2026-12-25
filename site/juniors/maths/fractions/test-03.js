// ZERO TO HERO JUNIORS
// Interactive Percentages Test 03

const questions = [
    {
        "question": "What does 35% mean?",
        "options": [
            "35 out of 10",
            "35 out of 100",
            "35 out of 1000",
            "65 out of 100"
        ],
        "answer": 1,
        "explanation": "Percentage means out of 100. Therefore, 35% means 35 out of 100."
    },
    {
        "question": "A grid contains 100 equal squares. If 27 squares are shaded, what percentage is unshaded?",
        "options": [
            "27%",
            "63%",
            "83%",
            "73%"
        ],
        "answer": 3,
        "explanation": "100 − 27 = 73. Therefore, 73% of the squares are unshaded."
    },
    {
        "question": "Convert 3/8 into a percentage.",
        "options": [
            "37.5%",
            "38%",
            "30.8%",
            "62.5%"
        ],
        "answer": 0,
        "explanation": "3 ÷ 8 = 0.375. Multiply by 100 to obtain 37.5%."
    },
    {
        "question": "Convert 0.625 into a percentage.",
        "options": [
            "6.25%",
            "625%",
            "62.5%",
            "0.625%"
        ],
        "answer": 2,
        "explanation": "Multiply the decimal by 100: 0.625 × 100 = 62.5%."
    },
    {
        "question": "Which of these represents the greatest value?",
        "options": [
            "0.65",
            "3/5",
            "68%",
            "0.608"
        ],
        "answer": 2,
        "explanation": "Convert each value into a percentage: 65%, 60%, 68% and 60.8%. The greatest is 68%."
    },
    {
        "question": "Which list is arranged from smallest to largest?",
        "options": [
            "25%, 40%, 65%, 80%",
            "40%, 25%, 65%, 80%",
            "25%, 65%, 40%, 80%",
            "80%, 65%, 40%, 25%"
        ],
        "answer": 0,
        "explanation": "Compare the percentage values directly: 25 is less than 40, which is less than 65, which is less than 80."
    },
    {
        "question": "What is 15% of 240?",
        "options": [
            "24",
            "30",
            "48",
            "36"
        ],
        "answer": 3,
        "explanation": "10% of 240 is 24 and 5% is 12. Add them together: 24 + 12 = 36."
    },
    {
        "question": "What is 35% of £180?",
        "options": [
            "£54",
            "£63",
            "£72",
            "£45"
        ],
        "answer": 1,
        "explanation": "30% of £180 is £54 and 5% is £9. Therefore, 35% is £63."
    },
    {
        "question": "Sophia answers 18 out of 24 questions correctly. What percentage does she score?",
        "options": [
            "70%",
            "72%",
            "80%",
            "75%"
        ],
        "answer": 3,
        "explanation": "18 ÷ 24 = 0.75. Multiply by 100 to obtain 75%."
    },
    {
        "question": "A class contains 40 pupils. Twelve pupils walk to school. What percentage walks to school?",
        "options": [
            "25%",
            "35%",
            "30%",
            "40%"
        ],
        "answer": 2,
        "explanation": "12 ÷ 40 = 0.3. Multiply by 100 to obtain 30%."
    },
    {
        "question": "Increase £80 by 15%.",
        "options": [
            "£92",
            "£95",
            "£88",
            "£12"
        ],
        "answer": 0,
        "explanation": "15% of £80 is £12. Add the increase to the original amount: £80 + £12 = £92."
    },
    {
        "question": "A school library contains 350 books. The number increases by 20%. How many books are there now?",
        "options": [
            "370",
            "420",
            "400",
            "70"
        ],
        "answer": 1,
        "explanation": "20% of 350 is 70. Add 70 to 350 to obtain 420 books."
    },
    {
        "question": "A jacket originally costs £120. It is reduced by 25%. What is its sale price?",
        "options": [
            "£90",
            "£95",
            "£100",
            "£30"
        ],
        "answer": 0,
        "explanation": "25% of £120 is £30. Subtract the discount: £120 − £30 = £90."
    },
    {
        "question": "A water tank contains 250 litres. Its contents decrease by 18%. How much water remains?",
        "options": [
            "232 litres",
            "225 litres",
            "195 litres",
            "205 litres"
        ],
        "answer": 3,
        "explanation": "18% of 250 is 45 litres. Subtract 45 from 250 to obtain 205 litres."
    },
    {
        "question": "The price of a bicycle increases from £200 to £250. What is the percentage increase?",
        "options": [
            "20%",
            "25%",
            "50%",
            "30%"
        ],
        "answer": 1,
        "explanation": "The increase is £50. Divide by the original price and multiply by 100: 50 ÷ 200 × 100 = 25%."
    },
    {
        "question": "A shop reduces the price of a television from £500 to £425. What is the percentage decrease?",
        "options": [
            "10%",
            "17.5%",
            "15%",
            "25%"
        ],
        "answer": 2,
        "explanation": "The decrease is £75. Calculate 75 ÷ 500 × 100 = 15%."
    },
    {
        "question": "After a 20% discount, a pair of trainers costs £64. What was the original price?",
        "options": [
            "£76.80",
            "£84",
            "£72",
            "£80"
        ],
        "answer": 3,
        "explanation": "£64 represents 80% of the original price. Find 1% by dividing 64 by 80, then multiply by 100 to obtain £80."
    },
    {
        "question": "After a 25% increase, a bicycle costs £150. What was its original price?",
        "options": [
            "£120",
            "£112.50",
            "£125",
            "£130"
        ],
        "answer": 0,
        "explanation": "£150 represents 125% of the original price. Divide 150 by 125 and multiply by 100 to obtain £120."
    },
    {
        "question": "Amelia has £80. She spends 25% on books and then spends 10% of her remaining money on stationery. How much money does she have left?",
        "options": [
            "£52",
            "£56",
            "£54",
            "£60"
        ],
        "answer": 2,
        "explanation": "25% of £80 is £20, leaving £60. Then 10% of £60 is £6. She has £60 − £6 = £54 remaining."
    },
    {
        "question": "A laptop costs £400. Its price increases by 10% and is then reduced by 10% of the new price. What is its final price?",
        "options": [
            "£400",
            "£396",
            "£404",
            "£390"
        ],
        "answer": 1,
        "explanation": "Increase £400 by 10% to obtain £440. Then subtract 10% of £440, which is £44. The final price is £396."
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
        message = "Outstanding work! You have demonstrated excellent percentage skills.";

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