// ZERO TO HERO JUNIORS
// Interactive Measurement Test 01

const questions = [
    {
        "question": "Which unit is most suitable for measuring the distance between Birmingham and London?",
        "options": [
            "mm",
            "km",
            "g",
            "mL"
        ],
        "answer": 1,
        "explanation": "Distances between cities are usually measured in kilometres (km)."
    },
    {
        "question": "Which unit is most suitable for measuring the mass of an apple?",
        "options": [
            "litres",
            "metres",
            "degrees Celsius",
            "grams"
        ],
        "answer": 3,
        "explanation": "Grams measure the mass of small objects."
    },
    {
        "question": "How long is the object shown on the ruler?",
        "options": [
            "5.5 cm",
            "7.5 cm",
            "9.5 cm",
            "5 cm"
        ],
        "answer": 0,
        "explanation": "Subtract the starting reading from the ending reading: 7.5 − 2 = 5.5 cm.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Ruler marked in centimetres; object starts at 2 and ends at 7.5\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"2\"><rect x=\"20\" y=\"90\" width=\"280\" height=\"55\" fill=\"#fef3c7\"/><path d=\"M30 90 L30 115\" fill=\"none\" /><text x=\"30\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">0</text><path d=\"M56 90 L56 115\" fill=\"none\" /><text x=\"56\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">1</text><path d=\"M82 90 L82 115\" fill=\"none\" /><text x=\"82\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">2</text><path d=\"M108 90 L108 115\" fill=\"none\" /><text x=\"108\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">3</text><path d=\"M134 90 L134 115\" fill=\"none\" /><text x=\"134\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">4</text><path d=\"M160 90 L160 115\" fill=\"none\" /><text x=\"160\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">5</text><path d=\"M186 90 L186 115\" fill=\"none\" /><text x=\"186\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">6</text><path d=\"M212 90 L212 115\" fill=\"none\" /><text x=\"212\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">7</text><path d=\"M238 90 L238 115\" fill=\"none\" /><text x=\"238\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">8</text><path d=\"M264 90 L264 115\" fill=\"none\" /><text x=\"264\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">9</text><path d=\"M290 90 L290 115\" fill=\"none\" /><text x=\"290\" y=\"135\" text-anchor=\"middle\" stroke=\"none\">10</text><path d=\"M43 90 L43 103\" fill=\"none\" /><path d=\"M69 90 L69 103\" fill=\"none\" /><path d=\"M95 90 L95 103\" fill=\"none\" /><path d=\"M121 90 L121 103\" fill=\"none\" /><path d=\"M147 90 L147 103\" fill=\"none\" /><path d=\"M173 90 L173 103\" fill=\"none\" /><path d=\"M199 90 L199 103\" fill=\"none\" /><path d=\"M225 90 L225 103\" fill=\"none\" /><path d=\"M251 90 L251 103\" fill=\"none\" /><path d=\"M277 90 L277 103\" fill=\"none\" /><rect x=\"82\" y=\"60\" width=\"143\" height=\"22\" rx=\"3\" fill=\"#93c5fd\"/><path d=\"M82 82 L82 90\" fill=\"none\" /><path d=\"M225 82 L225 90\" fill=\"none\" /><text x=\"153\" y=\"48\" text-anchor=\"middle\" stroke=\"none\">Object</text><text x=\"160\" y=\"165\" text-anchor=\"middle\" stroke=\"none\">cm</text></g></svg>"
    },
    {
        "question": "Sophia walks 1.4 km and then 350 m. How far does she walk in metres?",
        "options": [
            "490 m",
            "1,435 m",
            "1,750 m",
            "1,050 m"
        ],
        "answer": 2,
        "explanation": "1.4 km = 1,400 m. Add 350 m to get 1,750 m."
    },
    {
        "question": "What mass does the pointer show?",
        "options": [
            "600 g",
            "500 g",
            "700 g",
            "60 g"
        ],
        "answer": 0,
        "explanation": "Each interval is 100 g. The pointer is six intervals from zero: 600 g.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Mass scale marked 0 to 1000 grams in steps of 100; pointer at sixth step\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"2\"><path d=\"M30 100 L290 100\" fill=\"none\" /><path d=\"M30 90 L30 110\" fill=\"none\" /><text x=\"30\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">0</text><path d=\"M56 90 L56 110\" fill=\"none\" /><path d=\"M82 90 L82 110\" fill=\"none\" /><text x=\"82\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">200</text><path d=\"M108 90 L108 110\" fill=\"none\" /><path d=\"M134 90 L134 110\" fill=\"none\" /><text x=\"134\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">400</text><path d=\"M160 90 L160 110\" fill=\"none\" /><path d=\"M186 90 L186 110\" fill=\"none\" /><text x=\"186\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">600</text><path d=\"M212 90 L212 110\" fill=\"none\" /><path d=\"M238 90 L238 110\" fill=\"none\" /><text x=\"238\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">800</text><path d=\"M264 90 L264 110\" fill=\"none\" /><path d=\"M290 90 L290 110\" fill=\"none\" /><text x=\"290\" y=\"130\" text-anchor=\"middle\" stroke=\"none\">1000</text><path d=\"M186 88 L178 65 H194 Z\" fill=\"#dc2626\"/><text x=\"160\" y=\"155\" text-anchor=\"middle\" stroke=\"none\">g</text></g></svg>"
    },
    {
        "question": "A bag contains 2 kg of rice. Ibrahim uses 750 g. How much remains?",
        "options": [
            "1,750 g",
            "1,350 g",
            "750 g",
            "1,250 g"
        ],
        "answer": 3,
        "explanation": "2 kg = 2,000 g. Subtract 750 g: 1,250 g."
    },
    {
        "question": "How much liquid is in the measuring container?",
        "options": [
            "600 mL",
            "700 mL",
            "750 mL",
            "800 mL"
        ],
        "answer": 1,
        "explanation": "Each marked interval represents 100 mL. The liquid reaches 700 mL.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Measuring jug scale from 0 to 1000 mL in 100 mL steps, liquid at seventh step above zero\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"2\"><rect x=\"100\" y=\"30\" width=\"65\" height=\"140\" rx=\"4\" fill=\"#fff\"/><rect x=\"102\" y=\"72.0\" width=\"61\" height=\"98.0\" fill=\"#93c5fd\" stroke=\"none\"/><path d=\"M165 170.0 L180 170.0\" fill=\"none\" /><text x=\"210\" y=\"175.0\" text-anchor=\"middle\" stroke=\"none\">0</text><path d=\"M165 156.0 L180 156.0\" fill=\"none\" /><text x=\"210\" y=\"161.0\" text-anchor=\"middle\" stroke=\"none\">100</text><path d=\"M165 142.0 L180 142.0\" fill=\"none\" /><text x=\"210\" y=\"147.0\" text-anchor=\"middle\" stroke=\"none\">200</text><path d=\"M165 128.0 L180 128.0\" fill=\"none\" /><text x=\"210\" y=\"133.0\" text-anchor=\"middle\" stroke=\"none\">300</text><path d=\"M165 114.0 L180 114.0\" fill=\"none\" /><text x=\"210\" y=\"119.0\" text-anchor=\"middle\" stroke=\"none\">400</text><path d=\"M165 100.0 L180 100.0\" fill=\"none\" /><text x=\"210\" y=\"105.0\" text-anchor=\"middle\" stroke=\"none\">500</text><path d=\"M165 86.0 L180 86.0\" fill=\"none\" /><text x=\"210\" y=\"91.0\" text-anchor=\"middle\" stroke=\"none\">600</text><path d=\"M165 72.0 L180 72.0\" fill=\"none\" /><text x=\"210\" y=\"77.0\" text-anchor=\"middle\" stroke=\"none\">700</text><path d=\"M165 58.0 L180 58.0\" fill=\"none\" /><text x=\"210\" y=\"63.0\" text-anchor=\"middle\" stroke=\"none\">800</text><path d=\"M165 44.0 L180 44.0\" fill=\"none\" /><text x=\"210\" y=\"49.0\" text-anchor=\"middle\" stroke=\"none\">900</text><path d=\"M165 30.0 L180 30.0\" fill=\"none\" /><text x=\"210\" y=\"35.0\" text-anchor=\"middle\" stroke=\"none\">1000</text><text x=\"210\" y=\"18\" text-anchor=\"middle\" stroke=\"none\">mL</text></g></svg>"
    },
    {
        "question": "How many 250 mL cups can be filled from 1.5 litres of juice?",
        "options": [
            "4",
            "5",
            "6",
            "8"
        ],
        "answer": 2,
        "explanation": "1.5 litres = 1,500 mL. Divide by 250 to get 6 cups."
    },
    {
        "question": "Convert 3.25 metres into centimetres.",
        "options": [
            "32.5 cm",
            "3,250 cm",
            "325 cm",
            "302.5 cm"
        ],
        "answer": 2,
        "explanation": "Multiply metres by 100: 3.25 × 100 = 325 cm."
    },
    {
        "question": "Convert 4,500 g into kilograms.",
        "options": [
            "4.5 kg",
            "45 kg",
            "0.45 kg",
            "450 kg"
        ],
        "answer": 0,
        "explanation": "Divide grams by 1,000: 4,500 ÷ 1,000 = 4.5 kg."
    },
    {
        "question": "What time is shown on the analogue clock?",
        "options": [
            "8:15",
            "3:08",
            "4:40",
            "3:40"
        ],
        "answer": 3,
        "explanation": "The minute hand points to 8, meaning 40 minutes. The hour hand is between 3 and 4.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Analogue clock; short hand between 3 and 4, long hand at 8\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"2\"><circle cx=\"160\" cy=\"100\" r=\"90\" fill=\"#fff\"/><text x=\"196.5\" y=\"41.78\" text-anchor=\"middle\" stroke=\"none\">1</text><text x=\"223.22\" y=\"68.5\" text-anchor=\"middle\" stroke=\"none\">2</text><text x=\"233.0\" y=\"105.0\" text-anchor=\"middle\" stroke=\"none\">3</text><text x=\"223.22\" y=\"141.5\" text-anchor=\"middle\" stroke=\"none\">4</text><text x=\"196.5\" y=\"168.22\" text-anchor=\"middle\" stroke=\"none\">5</text><text x=\"160.0\" y=\"178.0\" text-anchor=\"middle\" stroke=\"none\">6</text><text x=\"123.5\" y=\"168.22\" text-anchor=\"middle\" stroke=\"none\">7</text><text x=\"96.78\" y=\"141.5\" text-anchor=\"middle\" stroke=\"none\">8</text><text x=\"87.0\" y=\"105.0\" text-anchor=\"middle\" stroke=\"none\">9</text><text x=\"96.78\" y=\"68.5\" text-anchor=\"middle\" stroke=\"none\">10</text><text x=\"123.5\" y=\"41.78\" text-anchor=\"middle\" stroke=\"none\">11</text><text x=\"160.0\" y=\"32.0\" text-anchor=\"middle\" stroke=\"none\">12</text><path d=\"M160 100 L200.41 114.71\" fill=\"none\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M160 100 L105.44 131.5\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"100\" r=\"4\"/></g></svg>"
    },
    {
        "question": "What is 7:25 pm in 24-hour time?",
        "options": [
            "07:25",
            "19:25",
            "17:25",
            "21:25"
        ],
        "answer": 1,
        "explanation": "For this evening time, add 12 to the hour: 7 + 12 = 19."
    },
    {
        "question": "A train leaves at 09:48 and arrives at 11:13. How long is the journey?",
        "options": [
            "1 hour 25 minutes",
            "1 hour 35 minutes",
            "2 hours 25 minutes",
            "1 hour 15 minutes"
        ],
        "answer": 0,
        "explanation": "09:48 to 10:48 is one hour; 10:48 to 11:13 is 25 minutes."
    },
    {
        "question": "A film starts at 14:35 and lasts 1 hour 50 minutes. When does it finish?",
        "options": [
            "15:25",
            "16:15",
            "16:25",
            "16:35"
        ],
        "answer": 2,
        "explanation": "14:35 + 1 hour = 15:35. Add 50 minutes to reach 16:25."
    },
    {
        "question": "Amelia buys a notebook for £2.65 and a pen for £1.80. How much change does she receive from £5?",
        "options": [
            "45p",
            "55p",
            "65p",
            "75p"
        ],
        "answer": 1,
        "explanation": "Total cost = £4.45. £5 − £4.45 = £0.55, or 55p."
    },
    {
        "question": "Four tickets cost £3.75 each. How much do they cost altogether?",
        "options": [
            "£12",
            "£14",
            "£14.50",
            "£15"
        ],
        "answer": 3,
        "explanation": "Multiply £3.75 by 4 to get £15."
    },
    {
        "question": "What temperature is shown on the thermometer?",
        "options": [
            "3°C",
            "−5°C",
            "−3°C",
            "0°C"
        ],
        "answer": 2,
        "explanation": "The liquid is three one-degree intervals below zero, so the temperature is −3°C.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Thermometer scale from minus 10 to 20 degrees Celsius, liquid at third small tick below zero\"><g font-family=\"Arial\" font-size=\"14\" fill=\"#1e293b\" stroke=\"#334155\" stroke-width=\"2\"><rect x=\"125\" y=\"20\" width=\"22\" height=\"150\" rx=\"11\" fill=\"white\"/><rect x=\"132\" y=\"135\" width=\"8\" height=\"36\" fill=\"#dc2626\" stroke=\"none\"/><circle cx=\"136\" cy=\"175\" r=\"14\" fill=\"#dc2626\"/><path d=\"M147 170 L165 170\" fill=\"none\" /><text x=\"190\" y=\"175\" text-anchor=\"middle\" stroke=\"none\">-10</text><path d=\"M147 165 L155 165\" fill=\"none\" /><path d=\"M147 160 L155 160\" fill=\"none\" /><path d=\"M147 155 L155 155\" fill=\"none\" /><path d=\"M147 150 L155 150\" fill=\"none\" /><path d=\"M147 145 L165 145\" fill=\"none\" /><text x=\"190\" y=\"150\" text-anchor=\"middle\" stroke=\"none\">-5</text><path d=\"M147 140 L155 140\" fill=\"none\" /><path d=\"M147 135 L155 135\" fill=\"none\" /><path d=\"M147 130 L155 130\" fill=\"none\" /><path d=\"M147 125 L155 125\" fill=\"none\" /><path d=\"M147 120 L165 120\" fill=\"none\" /><text x=\"190\" y=\"125\" text-anchor=\"middle\" stroke=\"none\">0</text><path d=\"M147 115 L155 115\" fill=\"none\" /><path d=\"M147 110 L155 110\" fill=\"none\" /><path d=\"M147 105 L155 105\" fill=\"none\" /><path d=\"M147 100 L155 100\" fill=\"none\" /><path d=\"M147 95 L165 95\" fill=\"none\" /><text x=\"190\" y=\"100\" text-anchor=\"middle\" stroke=\"none\">5</text><path d=\"M147 90 L155 90\" fill=\"none\" /><path d=\"M147 85 L155 85\" fill=\"none\" /><path d=\"M147 80 L155 80\" fill=\"none\" /><path d=\"M147 75 L155 75\" fill=\"none\" /><path d=\"M147 70 L165 70\" fill=\"none\" /><text x=\"190\" y=\"75\" text-anchor=\"middle\" stroke=\"none\">10</text><path d=\"M147 65 L155 65\" fill=\"none\" /><path d=\"M147 60 L155 60\" fill=\"none\" /><path d=\"M147 55 L155 55\" fill=\"none\" /><path d=\"M147 50 L155 50\" fill=\"none\" /><path d=\"M147 45 L165 45\" fill=\"none\" /><text x=\"190\" y=\"50\" text-anchor=\"middle\" stroke=\"none\">15</text><path d=\"M147 40 L155 40\" fill=\"none\" /><path d=\"M147 35 L155 35\" fill=\"none\" /><path d=\"M147 30 L155 30\" fill=\"none\" /><path d=\"M147 25 L155 25\" fill=\"none\" /><path d=\"M147 20 L165 20\" fill=\"none\" /><text x=\"190\" y=\"25\" text-anchor=\"middle\" stroke=\"none\">20</text><text x=\"190\" y=\"14\" text-anchor=\"middle\" stroke=\"none\">°C</text></g></svg>"
    },
    {
        "question": "The temperature rises from −4°C to 7°C. By how many degrees does it rise?",
        "options": [
            "3°C",
            "11°C",
            "7°C",
            "13°C"
        ],
        "answer": 1,
        "explanation": "From −4°C to zero is 4 degrees, then another 7 degrees: 11°C."
    },
    {
        "question": "A 5 m ribbon is cut into three pieces of 85 cm each. How much ribbon remains?",
        "options": [
            "245 cm",
            "255 cm",
            "415 cm",
            "155 cm"
        ],
        "answer": 0,
        "explanation": "5 m = 500 cm. Three pieces use 255 cm. 500 − 255 = 245 cm."
    },
    {
        "question": "A bus leaves at 10:45. It travels for 55 minutes, stops for 15 minutes, then travels for another 35 minutes. When does it arrive?",
        "options": [
            "12:15",
            "12:20",
            "12:25",
            "12:30"
        ],
        "answer": 3,
        "explanation": "Total time = 55 + 15 + 35 = 105 minutes, or 1 hour 45 minutes. 10:45 + 1:45 = 12:30."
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
        message = "Outstanding work! You have demonstrated excellent measurement skills.";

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