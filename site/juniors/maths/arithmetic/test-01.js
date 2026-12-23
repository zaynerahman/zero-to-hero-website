// ZERO TO HERO JUNIORS
// Interactive Numbers & Arithmetic Test 01

const questions = [
    {
        question: "What is the value of the digit 7 in 47,382?",
        options: ["70", "700", "7,000", "70,000"],
        answer: 2,
        explanation: "The digit 7 is in the thousands column, so its value is 7,000."
    },
    {
        question: "Round 6,748 to the nearest hundred.",
        options: ["6,700", "6,800", "6,750", "7,000"],
        answer: 0,
        explanation: "The tens digit is 4. Since 4 is less than 5, round down to 6,700."
    },
    {
        question: "Calculate 3,487 + 2,659.",
        options: ["6,046", "6,136", "6,246", "6,146"],
        answer: 3,
        explanation: "Adding 3,487 and 2,659 gives 6,146."
    },
    {
        question: "Calculate 8,000 − 3,746.",
        options: ["4,354", "4,254", "4,264", "5,254"],
        answer: 1,
        explanation: "Subtracting 3,746 from 8,000 gives 4,254."
    },
    {
        question: "What is 36 × 14?",
        options: ["484", "494", "504", "514"],
        answer: 2,
        explanation: "36 × 10 = 360 and 36 × 4 = 144. Adding them gives 504."
    },
    {
        question: "Calculate 864 ÷ 12.",
        options: ["72", "62", "82", "76"],
        answer: 0,
        explanation: "12 × 72 = 864, so 864 ÷ 12 = 72."
    },
    {
        question: "Which of these numbers is a prime number?",
        options: ["21", "27", "33", "29"],
        answer: 3,
        explanation: "29 has exactly two positive factors: 1 and 29."
    },
    {
        question: "Which number is a factor of 48?",
        options: ["7", "8", "9", "10"],
        answer: 1,
        explanation: "8 × 6 = 48, so 8 is a factor of 48."
    },
    {
        question: "What is the lowest common multiple of 6 and 8?",
        options: ["12", "18", "24", "48"],
        answer: 2,
        explanation: "The smallest positive number that is a multiple of both 6 and 8 is 24."
    },
    {
        question: "What is 13 squared?",
        options: ["169", "26", "139", "196"],
        answer: 0,
        explanation: "13 squared means 13 × 13, which equals 169."
    },
    {
        question: "Calculate 8 + 6 × 4.",
        options: ["56", "48", "38", "32"],
        answer: 3,
        explanation: "Using the order of operations, multiply first: 6 × 4 = 24. Then add 8 to get 32."
    },
    {
        question: "Calculate (18 − 6) ÷ 3.",
        options: ["6", "4", "12", "16"],
        answer: 1,
        explanation: "Calculate the brackets first: 18 − 6 = 12. Then 12 ÷ 3 = 4."
    },
    {
        question: "The temperature is −4°C. It rises by 9°C. What is the new temperature?",
        options: ["−13°C", "−5°C", "5°C", "13°C"],
        answer: 2,
        explanation: "Starting at −4 and moving 9 places upwards gives 5°C."
    },
    {
        question: "Find the next number: 7, 14, 28, 56, ...",
        options: ["112", "84", "98", "120"],
        answer: 0,
        explanation: "Each number is doubled. 56 × 2 = 112."
    },
    {
        question: "What is the highest common factor of 18 and 24?",
        options: ["2", "3", "12", "6"],
        answer: 3,
        explanation: "The common factors are 1, 2, 3 and 6. The highest is 6."
    },
    {
        question: "Ibrahim buys 4 books costing £3.75 each. How much does he spend?",
        options: ["£12.50", "£15.00", "£14.00", "£16.00"],
        answer: 1,
        explanation: "£3.75 × 4 = £15.00."
    },
    {
        question: "Sophia has 156 stickers and shares them equally between 12 friends. How many does each friend receive?",
        options: ["11", "12", "13", "14"],
        answer: 2,
        explanation: "156 ÷ 12 = 13 stickers per friend."
    },
    {
        question: "Amelia saves £8 each week for 9 weeks. She spends £27. How much remains?",
        options: ["£45", "£35", "£54", "£55"],
        answer: 0,
        explanation: "8 × 9 = £72. Subtract £27 to leave £45."
    },
    {
        question: "Nimbus eats 85 grams of food each day. How much food does he eat in 7 days?",
        options: ["575 g", "585 g", "605 g", "595 g"],
        answer: 3,
        explanation: "85 × 7 = 595 grams."
    },
    {
        question: "A school has 248 pupils. Each coach holds 40 pupils. What is the minimum number of coaches needed?",
        options: ["6", "7", "8", "9"],
        answer: 1,
        explanation: "Six coaches hold 240 pupils. Another coach is needed for the remaining 8 pupils, making 7 coaches."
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
        message = "Outstanding work! You have demonstrated excellent arithmetic skills.";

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