// ZERO TO HERO JUNIORS
// Interactive Ratio & Proportion Test 01

const questions = [
    {
        "question": "A box contains 4 red counters and 7 blue counters. What is the ratio of red counters to blue counters?",
        "options": [
            "7 : 4",
            "4 : 7",
            "4 : 11",
            "7 : 11"
        ],
        "answer": 1,
        "explanation": "There are 4 red counters and 7 blue counters. Write the red quantity first, giving 4 : 7."
    },
    {
        "question": "Ibrahim has 5 gold badges and 8 silver badges. What is the ratio of silver badges to gold badges?",
        "options": [
            "5 : 8",
            "5 : 13",
            "8 : 13",
            "8 : 5"
        ],
        "answer": 3,
        "explanation": "The question asks for silver badges first, followed by gold badges. The correct ratio is 8 : 5."
    },
    {
        "question": "Simplify 16 : 24 to its simplest form.",
        "options": [
            "2 : 3",
            "4 : 6",
            "3 : 4",
            "8 : 12"
        ],
        "answer": 0,
        "explanation": "The highest common factor of 16 and 24 is 8. Divide both numbers by 8 to get 2 : 3."
    },
    {
        "question": "Simplify 24 : 36 : 60 to its simplest form.",
        "options": [
            "4 : 6 : 10",
            "3 : 4 : 5",
            "2 : 3 : 5",
            "2 : 4 : 6"
        ],
        "answer": 2,
        "explanation": "Divide all three numbers by their highest common factor, 12. This gives 2 : 3 : 5."
    },
    {
        "question": "Which ratio is equivalent to 3 : 7?",
        "options": [
            "6 : 12",
            "9 : 21",
            "12 : 21",
            "15 : 28"
        ],
        "answer": 1,
        "explanation": "Multiply both parts of 3 : 7 by 3. This gives 9 : 21."
    },
    {
        "question": "Complete the equivalent ratio: 4 : 9 = 20 : ?",
        "options": [
            "25",
            "36",
            "40",
            "45"
        ],
        "answer": 3,
        "explanation": "20 ÷ 4 = 5. Multiply the second part by the same number: 9 × 5 = 45."
    },
    {
        "question": "Which ratio has the greatest first quantity compared with its second quantity?",
        "options": [
            "3 : 4",
            "2 : 3",
            "4 : 7",
            "1 : 2"
        ],
        "answer": 0,
        "explanation": "Express each ratio as a fraction of its second quantity. Comparing 3/4, 2/3, 4/7 and 1/2 shows that 3/4 is the greatest."
    },
    {
        "question": "Sophia mixes 2 cups of juice with 5 cups of water. Amelia mixes 3 cups of juice with 7 cups of water. Which drink contains a greater proportion of juice?",
        "options": [
            "Sophia's drink",
            "Both contain the same proportion",
            "Amelia's drink",
            "It is impossible to tell"
        ],
        "answer": 2,
        "explanation": "Sophia's juice-to-water ratio is equivalent to 6 : 15. Amelia's is equivalent to 6 : 14. Amelia uses less water for the same amount of juice, so her drink contains a greater proportion of juice."
    },
    {
        "question": "Ibrahim and Sophia share £56 in the ratio 3 : 4. How much does Ibrahim receive?",
        "options": [
            "£32",
            "£24",
            "£21",
            "£28"
        ],
        "answer": 1,
        "explanation": "3 + 4 = 7 parts. £56 ÷ 7 = £8 per part. Ibrahim receives 3 × £8 = £24."
    },
    {
        "question": "Ibrahim, Sophia and Amelia share 90 tokens in the ratio 2 : 3 : 4. How many tokens does Amelia receive?",
        "options": [
            "20",
            "30",
            "45",
            "40"
        ],
        "answer": 3,
        "explanation": "2 + 3 + 4 = 9 parts. 90 ÷ 9 = 10 tokens per part. Amelia receives 4 × 10 = 40 tokens."
    },
    {
        "question": "The ratio of red marbles to blue marbles is 3 : 7. What fraction of all the marbles are red?",
        "options": [
            "3/10",
            "3/7",
            "7/10",
            "7/3"
        ],
        "answer": 0,
        "explanation": "There are 3 + 7 = 10 total ratio parts. Three of those ten parts are red, giving 3/10."
    },
    {
        "question": "The ratio of cats to dogs at an animal centre is 5 : 3. What percentage of these animals are cats?",
        "options": [
            "37.5%",
            "50%",
            "62.5%",
            "75%"
        ],
        "answer": 2,
        "explanation": "5 + 3 = 8 total parts. Cats represent 5/8 of the animals. Calculate 5 ÷ 8 × 100 = 62.5%."
    },
    {
        "question": "Four identical notebooks cost £12. How much do 12 notebooks cost?",
        "options": [
            "£24",
            "£36",
            "£48",
            "£30"
        ],
        "answer": 1,
        "explanation": "12 notebooks is three times as many as 4 notebooks. Multiply the cost by 3: £12 × 3 = £36."
    },
    {
        "question": "A machine produces 18 badges in 3 minutes. At the same rate, how many badges will it produce in 12 minutes?",
        "options": [
            "36",
            "54",
            "60",
            "72"
        ],
        "answer": 3,
        "explanation": "12 ÷ 3 = 4. Multiply the number of badges by 4: 18 × 4 = 72."
    },
    {
        "question": "Amelia needs 150 g of flour to make 6 cupcakes. How much flour does she need to make 18 cupcakes?",
        "options": [
            "450 g",
            "300 g",
            "600 g",
            "350 g"
        ],
        "answer": 0,
        "explanation": "18 ÷ 6 = 3. Multiply the original quantity of flour by 3: 150 × 3 = 450 g."
    },
    {
        "question": "A recipe for 8 people requires 320 g of rice. How much rice is needed for 5 people?",
        "options": [
            "160 g",
            "240 g",
            "200 g",
            "256 g"
        ],
        "answer": 2,
        "explanation": "320 ÷ 8 = 40 g per person. Multiply by 5: 40 × 5 = 200 g."
    },
    {
        "question": "Seven identical pencils cost £2.80. How much do 12 pencils cost?",
        "options": [
            "£4.20",
            "£4.80",
            "£5.60",
            "£3.60"
        ],
        "answer": 1,
        "explanation": "£2.80 ÷ 7 = £0.40 per pencil. Multiply by 12: £0.40 × 12 = £4.80."
    },
    {
        "question": "Five identical bags contain a total of 45 sweets. How many sweets would 8 identical bags contain?",
        "options": [
            "64",
            "80",
            "56",
            "72"
        ],
        "answer": 3,
        "explanation": "45 ÷ 5 = 9 sweets per bag. Multiply by 8: 9 × 8 = 72 sweets."
    },
    {
        "question": "Ibrahim and Sophia share 84 superhero tokens in the ratio 3 : 4. Sophia then gives 6 tokens to Ibrahim. What is their new ratio in its simplest form?",
        "options": [
            "1 : 1",
            "3 : 4",
            "4 : 3",
            "5 : 6"
        ],
        "answer": 0,
        "explanation": "84 ÷ 7 = 12. Ibrahim starts with 36 tokens and Sophia starts with 48. After Sophia gives Ibrahim 6 tokens, they each have 42. The ratio 42 : 42 simplifies to 1 : 1."
    },
    {
        "question": "Ibrahim, Sophia and Amelia share £120 in the ratio 2 : 3 : 5. Amelia spends one quarter of her share. How much money does Amelia have left?",
        "options": [
            "£30",
            "£40",
            "£45",
            "£60"
        ],
        "answer": 2,
        "explanation": "2 + 3 + 5 = 10 parts. £120 ÷ 10 = £12 per part. Amelia receives 5 × £12 = £60. One quarter of £60 is £15. She has £60 − £15 = £45 remaining."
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
        message = "Outstanding work! You have demonstrated excellent ratio and proportion skills.";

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