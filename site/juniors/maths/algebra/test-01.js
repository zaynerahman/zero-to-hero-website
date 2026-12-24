// ZERO TO HERO JUNIORS
// Interactive Algebra and Sequences Test 01

const questions = [
    {
        "question": "What does 4n mean?",
        "options": [
            "4 + n",
            "n − 4",
            "4 × n",
            "n ÷ 4"
        ],
        "answer": 2,
        "explanation": "A number written directly before a letter means multiplication: 4n = 4 × n."
    },
    {
        "question": "Which expression means 7 more than a number p?",
        "options": [
            "p + 7",
            "7p",
            "p − 7",
            "7 − p"
        ],
        "answer": 0,
        "explanation": "More than means addition. Add 7 to p."
    },
    {
        "question": "Find the missing number: □ + 18 = 43.",
        "options": [
            "61",
            "35",
            "24",
            "25"
        ],
        "answer": 3,
        "explanation": "Subtract 18 from 43: 43 − 18 = 25."
    },
    {
        "question": "Find the missing number: 6 × □ = 54.",
        "options": [
            "8",
            "9",
            "48",
            "10"
        ],
        "answer": 1,
        "explanation": "Use the inverse operation: 54 ÷ 6 = 9."
    },
    {
        "question": "Simplify 3a + 5a.",
        "options": [
            "15a",
            "8a",
            "8",
            "8a²"
        ],
        "answer": 1,
        "explanation": "Three lots of a plus five lots of a make eight lots of a."
    },
    {
        "question": "Which expression means twice a number t, then subtract 3?",
        "options": [
            "2(t + 3)",
            "t − 6",
            "2t + 3",
            "2t − 3"
        ],
        "answer": 3,
        "explanation": "Twice t is 2t. Subtract 3 afterwards."
    },
    {
        "question": "If x = 6, what is 4x + 2?",
        "options": [
            "26",
            "24",
            "32",
            "12"
        ],
        "answer": 0,
        "explanation": "Replace x with 6: 4 × 6 + 2 = 26."
    },
    {
        "question": "If a = 5 and b = 3, find 2a + b.",
        "options": [
            "16",
            "11",
            "13",
            "10"
        ],
        "answer": 2,
        "explanation": "Substitute both values: 2 × 5 + 3 = 13."
    },
    {
        "question": "The scale balances. Both x boxes have the same mass. Find x.",
        "options": [
            "14",
            "12",
            "28",
            "7"
        ],
        "answer": 3,
        "explanation": "Two equal boxes balance 14 units. Divide 14 by 2 to get 7.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" role=\"img\" aria-label=\"Balanced scale: two boxes labelled x on the left, 14 on the right\"><g font-family=\"Arial\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\"><path d=\"M160 70 L135 120 H185 Z\" fill=\"#94a3b8\"/><path d=\"M45 70 H275 M65 70 V95 M255 70 V95 M25 95 H105 M215 95 H295\" stroke=\"#334155\" stroke-width=\"3\" fill=\"none\"/><rect x=\"30\" y=\"60\" width=\"30\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\"/><rect x=\"65\" y=\"60\" width=\"30\" height=\"34\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"45\" y=\"82\">x</text><text x=\"80\" y=\"82\">x</text><rect x=\"230\" y=\"60\" width=\"50\" height=\"34\" fill=\"#fef3c7\" stroke=\"#334155\"/><text x=\"255\" y=\"82\">14</text></g></svg>"
    },
    {
        "question": "Solve 3y + 4 = 25.",
        "options": [
            "7",
            "9",
            "8",
            "21"
        ],
        "answer": 0,
        "explanation": "Subtract 4 from both sides: 3y = 21. Divide by 3: y = 7."
    },
    {
        "question": "Find the next number in this sequence.",
        "options": [
            "28",
            "29",
            "30",
            "34"
        ],
        "answer": 1,
        "explanation": "Each term increases by 6: 23 + 6 = 29.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" role=\"img\" aria-label=\"Sequence: 5, 11, 17, 23, ?\"><g font-family=\"Arial\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\"><rect x=\"8\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"34\" y=\"75\">5</text><rect x=\"71\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"97\" y=\"75\">11</text><rect x=\"134\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"160\" y=\"75\">17</text><rect x=\"197\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"223\" y=\"75\">23</text><rect x=\"260\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"286\" y=\"75\">?</text></g></svg>"
    },
    {
        "question": "Find the missing term in this decreasing sequence.",
        "options": [
            "32",
            "35",
            "34",
            "38"
        ],
        "answer": 2,
        "explanation": "Subtract 8 each time: 42 − 8 = 34.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" role=\"img\" aria-label=\"Sequence: 50, 42, ?, 26, 18\"><g font-family=\"Arial\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\"><rect x=\"8\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"34\" y=\"75\">50</text><rect x=\"71\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"97\" y=\"75\">42</text><rect x=\"134\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"160\" y=\"75\">?</text><rect x=\"197\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"223\" y=\"75\">26</text><rect x=\"260\" y=\"45\" width=\"52\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"286\" y=\"75\">18</text></g></svg>"
    },
    {
        "question": "Which rule generates 3, 7, 11, 15, ...?",
        "options": [
            "Start at 3 and add 4",
            "Start at 3 and add 3",
            "Start at 3 and double",
            "Start at 3 and add 5"
        ],
        "answer": 0,
        "explanation": "The difference between consecutive terms is always 4."
    },
    {
        "question": "A sequence alternates between adding 5 and subtracting 2. What comes next after 4, 9, 7, 12, 10?",
        "options": [
            "8",
            "13",
            "17",
            "15"
        ],
        "answer": 3,
        "explanation": "The last step subtracted 2, so the next step adds 5: 10 + 5 = 15."
    },
    {
        "question": "What is the next square number after 1, 4, 9, 16, 25?",
        "options": [
            "30",
            "35",
            "36",
            "49"
        ],
        "answer": 2,
        "explanation": "These are 1² through 5². The next is 6 × 6 = 36."
    },
    {
        "question": "In the Fibonacci sequence 1, 1, 2, 3, 5, 8, what comes next?",
        "options": [
            "11",
            "13",
            "16",
            "12"
        ],
        "answer": 1,
        "explanation": "Add the previous two terms: 5 + 8 = 13."
    },
    {
        "question": "What is the output of this function machine?",
        "options": [
            "23",
            "27",
            "21",
            "15"
        ],
        "answer": 0,
        "explanation": "Multiply 7 by 3, then add 2: 21 + 2 = 23.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" role=\"img\" aria-label=\"Function machine: 7, × 3, + 2, ?\"><g font-family=\"Arial\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\"><rect x=\"8\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"40\" y=\"75\">7</text><path d=\"M72 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"87\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"119\" y=\"75\">× 3</text><path d=\"M151 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"166\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"198\" y=\"75\">+ 2</text><path d=\"M230 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"245\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"277\" y=\"75\">?</text></g></svg>"
    },
    {
        "question": "What input produces the output shown?",
        "options": [
            "6",
            "10",
            "8",
            "12"
        ],
        "answer": 2,
        "explanation": "Work backwards: 29 − 5 = 24, then 24 ÷ 3 = 8.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 140\" role=\"img\" aria-label=\"Function machine: ?, × 3, + 5, 29\"><g font-family=\"Arial\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\"><rect x=\"8\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"40\" y=\"75\">?</text><path d=\"M72 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"87\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"119\" y=\"75\">× 3</text><path d=\"M151 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"166\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"198\" y=\"75\">+ 5</text><path d=\"M230 69 h15 l-5 -4 m5 4 l-5 4\" fill=\"none\" stroke=\"#334155\"/><rect x=\"245\" y=\"45\" width=\"64\" height=\"48\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#334155\"/><text x=\"277\" y=\"75\">29</text></g></svg>"
    },
    {
        "question": "Three identical notebooks and a £2 pen cost £14 altogether. How much is one notebook?",
        "options": [
            "£3",
            "£4",
            "£5",
            "£6"
        ],
        "answer": 1,
        "explanation": "Subtract £2 for the pen: £12. Divide by 3 notebooks: £4 each."
    },
    {
        "question": "A pattern has 5 tiles in row 1, 9 in row 2 and 13 in row 3. If it grows by 4 tiles per row, how many tiles are in row 10?",
        "options": [
            "40",
            "45",
            "37",
            "41"
        ],
        "answer": 3,
        "explanation": "There are 9 increases from row 1 to row 10. 5 + 9 × 4 = 41."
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

    const diagram = get("question-diagram");
    diagram.innerHTML = item.diagram || "";
    diagram.hidden = !item.diagram;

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
        message = "Outstanding work! You have demonstrated excellent algebra and sequence skills.";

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

            ${item.diagram ? `<div class="geometry-diagram">${item.diagram}</div>` : ""}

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