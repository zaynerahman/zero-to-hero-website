// ZERO TO HERO JUNIORS
// Interactive Mathematical Problem Solving Test 01

const questions = [
    {
        "question": "Amelia has 18 stickers, buys 7 more and owns 3 pencils. How many stickers does she now have?",
        "options": [
            "28",
            "21",
            "25",
            "11"
        ],
        "answer": 2,
        "explanation": "The pencils are irrelevant. Add 18 + 7 = 25."
    },
    {
        "question": "A coach has 48 seats and 35 passengers. What must you calculate to find the empty seats?",
        "options": [
            "48 − 35",
            "48 + 35",
            "48 × 35",
            "35 ÷ 48"
        ],
        "answer": 0,
        "explanation": "Subtract occupied seats from total seats."
    },
    {
        "question": "Six boxes each contain 14 apples. Which calculation finds the total?",
        "options": [
            "14 + 6",
            "14 − 6",
            "14 ÷ 6",
            "6 × 14"
        ],
        "answer": 3,
        "explanation": "There are six equal groups of 14, so multiply."
    },
    {
        "question": "72 pencils are shared equally among 8 pupils. How many does each receive?",
        "options": [
            "8",
            "9",
            "10",
            "64"
        ],
        "answer": 1,
        "explanation": "Divide 72 by 8 to get 9."
    },
    {
        "question": "Ibrahim collects 24 cards on Monday and twice as many on Tuesday. He gives away 15. How many remain?",
        "options": [
            "33",
            "57",
            "72",
            "63"
        ],
        "answer": 1,
        "explanation": "Tuesday: 24 × 2 = 48. Total 72. Subtract 15 to get 57."
    },
    {
        "question": "A hall has 7 rows of 12 chairs. Nine chairs are removed. How many remain?",
        "options": [
            "84",
            "63",
            "93",
            "75"
        ],
        "answer": 3,
        "explanation": "7 × 12 = 84; 84 − 9 = 75."
    },
    {
        "question": "Sophia buys two notebooks and one pen using the price table. What is her change from £10?",
        "options": [
            "£4.40",
            "£5.60",
            "£6.80",
            "£4.80"
        ],
        "answer": 0,
        "explanation": "2 × £2.40 + £0.80 = £5.60. Change = £4.40.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Item, Price; Notebook, £2.40; Pen, £0.80\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><rect x=\"20.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"32\" text-anchor=\"middle\">Item</text><rect x=\"180.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"32\" text-anchor=\"middle\">Price</text><rect x=\"20.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"62\" text-anchor=\"middle\">Notebook</text><rect x=\"180.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"62\" text-anchor=\"middle\">£2.40</text><rect x=\"20.0\" y=\"72\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"92\" text-anchor=\"middle\">Pen</text><rect x=\"180.0\" y=\"72\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"92\" text-anchor=\"middle\">£0.80</text></g></svg>"
    },
    {
        "question": "A £40 bag is reduced by 25%. What is its sale price?",
        "options": [
            "£10",
            "£25",
            "£30",
            "£35"
        ],
        "answer": 2,
        "explanation": "25% is one quarter. £40 ÷ 4 = £10 discount. £40 − £10 = £30."
    },
    {
        "question": "A train leaves at 09:45 and arrives at 11:10. How long is the journey?",
        "options": [
            "1 hour 15 minutes",
            "1 hour 35 minutes",
            "2 hours 25 minutes",
            "1 hour 25 minutes"
        ],
        "answer": 3,
        "explanation": "09:45 to 10:45 is one hour; another 25 minutes reaches 11:10.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Departure, Arrival; 09:45, 11:10\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><rect x=\"20.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"32\" text-anchor=\"middle\">Departure</text><rect x=\"180.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"32\" text-anchor=\"middle\">Arrival</text><rect x=\"20.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"62\" text-anchor=\"middle\">09:45</text><rect x=\"180.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"62\" text-anchor=\"middle\">11:10</text></g></svg>"
    },
    {
        "question": "A cyclist travels at a constant 12 km per hour for 2 hours 30 minutes. How far does she travel?",
        "options": [
            "30 km",
            "24 km",
            "26 km",
            "36 km"
        ],
        "answer": 0,
        "explanation": "Two hours gives 24 km and half an hour gives 6 km. Total 30 km."
    },
    {
        "question": "Ibrahim and Sophia share 45 stickers in the ratio 2:3. How many does Sophia receive?",
        "options": [
            "18",
            "27",
            "15",
            "30"
        ],
        "answer": 1,
        "explanation": "Five parts altogether. 45 ÷ 5 = 9; Sophia receives 3 × 9 = 27.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Five equal parts: two blue parts for Ibrahim and three yellow parts for Sophia; total 45\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><text x=\"180\" y=\"25\" text-anchor=\"middle\">45 stickers altogether</text><rect x=\"30\" y=\"45\" width=\"60\" height=\"40\" fill=\"#93c5fd\" stroke=\"#334155\"/><rect x=\"90\" y=\"45\" width=\"60\" height=\"40\" fill=\"#93c5fd\" stroke=\"#334155\"/><rect x=\"150\" y=\"45\" width=\"60\" height=\"40\" fill=\"#fde68a\" stroke=\"#334155\"/><rect x=\"210\" y=\"45\" width=\"60\" height=\"40\" fill=\"#fde68a\" stroke=\"#334155\"/><rect x=\"270\" y=\"45\" width=\"60\" height=\"40\" fill=\"#fde68a\" stroke=\"#334155\"/><text x=\"90\" y=\"108\" text-anchor=\"middle\">Ibrahim</text><text x=\"240\" y=\"108\" text-anchor=\"middle\">Sophia</text></g></svg>"
    },
    {
        "question": "A club has 60 members. One third are children. Half of the children wear glasses. How many children wear glasses?",
        "options": [
            "20",
            "30",
            "10",
            "15"
        ],
        "answer": 2,
        "explanation": "60 ÷ 3 = 20 children. 20 ÷ 2 = 10."
    },
    {
        "question": "Amelia finishes a race before Sophia. Ibrahim finishes after Sophia. Who finishes second?",
        "options": [
            "Sophia",
            "Amelia",
            "Ibrahim",
            "Cannot tell"
        ],
        "answer": 0,
        "explanation": "The order must be Amelia, Sophia, Ibrahim."
    },
    {
        "question": "I am a two-digit number greater than 40 and less than 60. I am a multiple of both 5 and 9. What am I?",
        "options": [
            "50",
            "54",
            "55",
            "45"
        ],
        "answer": 3,
        "explanation": "45 is divisible by both 5 and 9 and lies between 40 and 60."
    },
    {
        "question": "There are 3 shirts and 2 pairs of trousers. How many different outfits can be made using one of each?",
        "options": [
            "5",
            "8",
            "6",
            "9"
        ],
        "answer": 2,
        "explanation": "Each of the three shirts can pair with either of two trousers: 3 × 2 = 6.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Shirts, Trousers; Red, Black; Blue, Grey; Green, —\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><rect x=\"20.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"32\" text-anchor=\"middle\">Shirts</text><rect x=\"180.0\" y=\"12\" width=\"160.0\" height=\"30\" fill=\"#dbeafe\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"32\" text-anchor=\"middle\">Trousers</text><rect x=\"20.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"62\" text-anchor=\"middle\">Red</text><rect x=\"180.0\" y=\"42\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"62\" text-anchor=\"middle\">Black</text><rect x=\"20.0\" y=\"72\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"92\" text-anchor=\"middle\">Blue</text><rect x=\"180.0\" y=\"72\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"92\" text-anchor=\"middle\">Grey</text><rect x=\"20.0\" y=\"102\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"100.0\" y=\"122\" text-anchor=\"middle\">Green</text><rect x=\"180.0\" y=\"102\" width=\"160.0\" height=\"30\" fill=\"#ffffff\" stroke=\"#64748b\"/><text x=\"260.0\" y=\"122\" text-anchor=\"middle\">—</text></g></svg>"
    },
    {
        "question": "Two different whole numbers from 1 to 6 add to 7. How many pairs are possible if order does not matter?",
        "options": [
            "2",
            "3",
            "6",
            "4"
        ],
        "answer": 1,
        "explanation": "List the pairs systematically: 1 and 6, 2 and 5, 3 and 4."
    },
    {
        "question": "Estimate 198 × 31 by rounding each number to the nearest ten.",
        "options": [
            "600",
            "5,000",
            "8,000",
            "6,000"
        ],
        "answer": 3,
        "explanation": "198 rounds to 200 and 31 to 30. 200 × 30 = 6,000."
    },
    {
        "question": "A pupil calculates 84 ÷ 7 = 13. Which multiplication checks whether the answer is correct?",
        "options": [
            "84 × 7",
            "13 × 84",
            "13 × 7",
            "84 − 13"
        ],
        "answer": 2,
        "explanation": "Use the inverse operation: 13 × 7 = 91, not 84. The correct quotient is 12."
    },
    {
        "question": "A school trip has 53 pupils and 4 adults. Each minibus holds 12 passengers. How many minibuses are needed?",
        "options": [
            "4",
            "5",
            "6",
            "7"
        ],
        "answer": 1,
        "explanation": "53 + 4 = 57. Four minibuses hold 48; five hold 60, so five are needed."
    },
    {
        "question": "A rectangular garden is 12 m long and 8 m wide. A 2 m gate needs no fencing. Fencing costs £3 per metre. What is the total cost?",
        "options": [
            "£114",
            "£120",
            "£108",
            "£96"
        ],
        "answer": 0,
        "explanation": "Perimeter = 2 × (12 + 8) = 40 m. Subtract 2 m for the gate: 38 m. 38 × £3 = £114.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 150\" role=\"img\" aria-label=\"Rectangle 12 metres long and 8 metres wide, with a 2 metre gate in the bottom edge\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\"><path d=\"M75 115V25H285V115H180 M145 115H75\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/><path d=\"M145 115H180\" stroke=\"#2563eb\" stroke-dasharray=\"4 3\" stroke-width=\"2\"/><text x=\"180\" y=\"18\" text-anchor=\"middle\">12 m</text><text x=\"62\" y=\"73\" text-anchor=\"end\">8 m</text><text x=\"162\" y=\"138\" text-anchor=\"middle\">2 m gate</text></g></svg>"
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
        message = "Outstanding work! You have demonstrated excellent mathematical problem-solving skills.";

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