// ZERO TO HERO JUNIORS
// Interactive Geometry & Shapes Test 01

const questions = [
    {
        "question": "How many sides does the shape shown have?",
        "options": [
            "4",
            "6",
            "5",
            "8"
        ],
        "answer": 2,
        "explanation": "Count the five straight sides. A pentagon has five sides.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"A closed polygon with five straight sides\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><polygon points=\"160,20 240,78 210,150 110,150 80,78\"/></g></svg>"
    },
    {
        "question": "Which shape always has four equal sides and four right angles?",
        "options": [
            "Square",
            "Rectangle",
            "Kite",
            "Trapezium"
        ],
        "answer": 0,
        "explanation": "A square has four equal sides and four right angles."
    },
    {
        "question": "How many edges does a cube have?",
        "options": [
            "6",
            "8",
            "10",
            "12"
        ],
        "answer": 3,
        "explanation": "A cube has four top edges, four bottom edges and four joining edges: 12.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Wireframe cube\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><path d=\"M75 65H185V155H75Z M75 65L125 20H235V110L185 155 M185 65L235 20 M235 110H125V20 M125 110L75 155\" fill=\"none\"/></g></svg>"
    },
    {
        "question": "Which solid can be made by folding this net?",
        "options": [
            "Cylinder",
            "Cube",
            "Cone",
            "Triangular prism"
        ],
        "answer": 1,
        "explanation": "Six equal squares arranged in this net fold to form a cube.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Four squares in a row, with one above and one below the second square\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><rect x=\"70\" y=\"70\" width=\"38\" height=\"38\"/><rect x=\"108\" y=\"70\" width=\"38\" height=\"38\"/><rect x=\"146\" y=\"70\" width=\"38\" height=\"38\"/><rect x=\"184\" y=\"70\" width=\"38\" height=\"38\"/><rect x=\"108\" y=\"32\" width=\"38\" height=\"38\"/><rect x=\"108\" y=\"108\" width=\"38\" height=\"38\"/></g></svg>"
    },
    {
        "question": "What type of angle is 135°?",
        "options": [
            "Acute",
            "Right",
            "Obtuse",
            "Reflex"
        ],
        "answer": 2,
        "explanation": "An obtuse angle is greater than 90° but less than 180°."
    },
    {
        "question": "What type of angle is 250°?",
        "options": [
            "Reflex",
            "Straight",
            "Acute",
            "Obtuse"
        ],
        "answer": 0,
        "explanation": "A reflex angle is greater than 180° but less than 360°."
    },
    {
        "question": "Find the missing angle x in this triangle.",
        "options": [
            "55°",
            "65°",
            "75°",
            "85°"
        ],
        "answer": 1,
        "explanation": "Angles in a triangle total 180°. 180 − 45 − 70 = 65°.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Triangle with angles 45 degrees, 70 degrees and x\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><polygon points=\"50,150 260,150 198,20\"/><text x=\"85\" y=\"139\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">45°</text><text x=\"226\" y=\"139\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">70°</text><text x=\"196\" y=\"59\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">x</text></g></svg>"
    },
    {
        "question": "Two adjacent angles on a straight line are 118° and x. Find x.",
        "options": [
            "72°",
            "118°",
            "52°",
            "62°"
        ],
        "answer": 3,
        "explanation": "Angles on a straight line total 180°. 180 − 118 = 62°.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Straight line divided into adjacent angles 118 degrees and x\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><path d=\"M30 145H290 M160 145L220 32\" fill=\"none\"/><text x=\"117\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">118°</text><text x=\"211\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">x</text></g></svg>"
    },
    {
        "question": "How many lines of symmetry does a non-square rectangle have?",
        "options": [
            "1",
            "4",
            "2",
            "0"
        ],
        "answer": 2,
        "explanation": "A non-square rectangle has a horizontal and a vertical line of symmetry.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Rectangle wider than it is tall\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><rect x=\"55\" y=\"45\" width=\"210\" height=\"90\"/></g></svg>"
    },
    {
        "question": "What is the order of rotational symmetry of a regular equilateral triangle?",
        "options": [
            "3",
            "1",
            "2",
            "6"
        ],
        "answer": 0,
        "explanation": "It matches its starting position three times in a full turn, including at 360°."
    },
    {
        "question": "Find the perimeter of a rectangle measuring 9 cm by 4 cm.",
        "options": [
            "36 cm",
            "13 cm",
            "18 cm",
            "26 cm"
        ],
        "answer": 3,
        "explanation": "Perimeter = 2 × (9 + 4) = 26 cm.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Rectangle 9 cm wide and 4 cm high\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><rect x=\"60\" y=\"50\" width=\"180\" height=\"80\"/><text x=\"150\" y=\"38\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">9 cm</text><text x=\"270\" y=\"95\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">4 cm</text></g></svg>"
    },
    {
        "question": "A regular pentagon has sides of 7 cm. What is its perimeter?",
        "options": [
            "28 cm",
            "35 cm",
            "42 cm",
            "49 cm"
        ],
        "answer": 1,
        "explanation": "A pentagon has five sides. 5 × 7 = 35 cm."
    },
    {
        "question": "Find the area of a triangle with base 12 cm and perpendicular height 5 cm.",
        "options": [
            "30 cm²",
            "60 cm²",
            "17 cm²",
            "34 cm²"
        ],
        "answer": 0,
        "explanation": "Area = base × perpendicular height ÷ 2 = 12 × 5 ÷ 2 = 30 cm².",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Triangle with base 12 cm and perpendicular height 5 cm\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><polygon points=\"45,135 275,135 140,39\"/><path d=\"M140 39V135\" stroke-dasharray=\"5 4\"/><path d=\"M140 123H152V135\" fill=\"none\"/><text x=\"160\" y=\"158\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">12 cm</text><text x=\"169\" y=\"88\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">5 cm</text></g></svg>"
    },
    {
        "question": "A square has an area of 81 cm². What is the length of one side?",
        "options": [
            "8 cm",
            "18 cm",
            "9 cm",
            "27 cm"
        ],
        "answer": 2,
        "explanation": "9 × 9 = 81, so each side is 9 cm."
    },
    {
        "question": "A cuboid measures 6 cm by 4 cm by 3 cm. Find its volume.",
        "options": [
            "24 cm³",
            "72 cm³",
            "48 cm³",
            "13 cm³"
        ],
        "answer": 1,
        "explanation": "Volume = length × width × height = 6 × 4 × 3 = 72 cm³.",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Cuboid with dimensions 6 cm, 4 cm and 3 cm\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><path d=\"M55 65H195V145H55Z M55 65L110 25H250V105L195 145 M195 65L250 25\"/><text x=\"125\" y=\"165\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">6 cm</text><text x=\"260\" y=\"130\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">4 cm</text><text x=\"27\" y=\"110\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">3 cm</text></g></svg>"
    },
    {
        "question": "A cube has edges of 5 cm. What is its volume?",
        "options": [
            "25 cm³",
            "15 cm³",
            "100 cm³",
            "125 cm³"
        ],
        "answer": 3,
        "explanation": "Volume = 5 × 5 × 5 = 125 cm³."
    },
    {
        "question": "What are the coordinates of point P?",
        "options": [
            "(4, 2)",
            "(2, 4)",
            "(3, 4)",
            "(4, 3)"
        ],
        "answer": 1,
        "explanation": "Read the horizontal coordinate first (2), then the vertical coordinate (4).",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Coordinate grid with P two units right and four units up from the origin\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><path d=\"M60 20V145 M60 145H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"60\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">0</text><text x=\"44\" y=\"150\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">0</text><path d=\"M85 20V145 M60 120H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"85\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">1</text><text x=\"44\" y=\"125\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">1</text><path d=\"M110 20V145 M60 95H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"110\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">2</text><text x=\"44\" y=\"100\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">2</text><path d=\"M135 20V145 M60 70H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"135\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">3</text><text x=\"44\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">3</text><path d=\"M160 20V145 M60 45H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"160\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">4</text><text x=\"44\" y=\"50\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">4</text><path d=\"M185 20V145 M60 20H185\" stroke=\"#cbd5e1\" stroke-width=\"1\"/><text x=\"185\" y=\"163\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">5</text><text x=\"44\" y=\"25\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">5</text><path d=\"M60 20V145H195\" fill=\"none\"/><circle cx=\"110\" cy=\"45\" r=\"5\" fill=\"#dc2626\"/><text x=\"125\" y=\"40\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">P</text></g></svg>"
    },
    {
        "question": "Point A is at (3, 2). It moves 4 units right and 1 unit up. Where is it now?",
        "options": [
            "(4, 6)",
            "(6, 3)",
            "(7, 3)",
            "(7, 1)"
        ],
        "answer": 2,
        "explanation": "Add 4 to x and 1 to y: (3 + 4, 2 + 1) = (7, 3)."
    },
    {
        "question": "A 10 cm by 8 cm rectangle has a 3 cm by 2 cm rectangle cut from one corner. What area remains?",
        "options": [
            "74 cm²",
            "86 cm²",
            "60 cm²",
            "75 cm²"
        ],
        "answer": 0,
        "explanation": "Original area = 80 cm². Removed area = 6 cm². Remaining area = 74 cm².",
        "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\" role=\"img\" aria-label=\"Rectangle 10 cm by 8 cm with a 3 cm by 2 cm top right corner removed\"><g stroke=\"#334155\" stroke-width=\"2.5\" fill=\"#dbeafe\" stroke-linejoin=\"round\"><path d=\"M65 25H205V65H265V145H65Z\"/><path d=\"M205 25H265V65\" stroke-dasharray=\"5 4\" fill=\"none\"/><text x=\"165\" y=\"166\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">10 cm</text><text x=\"38\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">8 cm</text><text x=\"235\" y=\"18\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">3 cm</text><text x=\"288\" y=\"49\" text-anchor=\"middle\" font-size=\"16\" font-family=\"Arial\" fill=\"#1e293b\" stroke=\"none\">2 cm</text></g></svg>"
    },
    {
        "question": "A rectangular garden is 12 m long and 7 m wide. A 2 m opening is left for a gate. How much fencing is needed?",
        "options": [
            "38 m",
            "34 m",
            "40 m",
            "36 m"
        ],
        "answer": 3,
        "explanation": "Perimeter = 2 × (12 + 7) = 38 m. Subtract the 2 m opening: 36 m."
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
        message = "Outstanding work! You have demonstrated excellent geometry and shapes skills.";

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