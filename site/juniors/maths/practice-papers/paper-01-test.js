// ZERO TO HERO JUNIORS
// 11 PLUS MATHS PRACTICE PAPER 1
// FOUNDATION & ESSENTIAL SKILLS

const questions = [

    // SECTION A - NUMBERS & PLACE VALUE

    {
        topic: "Numbers & Place Value",
        question: "What is the value of the digit 7 in 47,326?",
        options: ["70", "700", "7,000", "70,000", "7"],
        answer: 2,
        solution: "The digit 7 is in the thousands column. Therefore, 7 × 1,000 = 7,000."
    },

    {
        topic: "Numbers & Place Value",
        question: "Write six thousand and forty-three in figures.",
        options: ["6,430", "6,043", "6,403", "6,034", "6,340"],
        answer: 1,
        solution: "Six thousand is 6,000 and forty-three is 43. Add them together to get 6,043."
    },

    {
        topic: "Numbers & Place Value",
        question: "Round 3,748 to the nearest hundred.",
        options: ["3,750", "3,800", "4,000", "3,700", "3,740"],
        answer: 3,
        solution: "The tens digit is 4. As this is less than 5, round down to 3,700."
    },

    {
        topic: "Numbers & Place Value",
        question: "Which is the largest number out of 4,509, 4,590, 4,095 and 4,950?",
        options: ["4,509", "4,590", "4,095", "4,950", "They are equal"],
        answer: 3,
        solution: "All numbers have 4 thousands. Compare the hundreds digits. The largest is 9, making 4,950 the greatest."
    },

    {
        topic: "Numbers & Place Value",
        question: "What number is 1,000 less than 8,452?",
        options: ["7,452", "8,352", "9,452", "7,352", "8,442"],
        answer: 0,
        solution: "Subtract 1,000 from 8,452. The thousands digit reduces from 8 to 7, giving 7,452."
    },

    // SECTION B - ADDITION & SUBTRACTION

    {
        topic: "Addition & Subtraction",
        question: "Calculate 346 + 287.",
        options: ["623", "643", "533", "633", "653"],
        answer: 3,
        solution: "346 + 200 = 546. Add 80 to get 626. Finally, add 7 to get 633."
    },

    {
        topic: "Addition & Subtraction",
        question: "Calculate 900 − 468.",
        options: ["442", "432", "532", "428", "462"],
        answer: 1,
        solution: "900 − 400 = 500. Then 500 − 60 = 440. Finally, 440 − 8 = 432."
    },

    {
        topic: "Addition & Subtraction",
        question: "Find the sum of 1,245 and 2,378.",
        options: ["3,523", "3,613", "3,723", "3,633", "3,623"],
        answer: 4,
        solution: "1,245 + 2,000 = 3,245. Add 300 to get 3,545. Add 78 to get 3,623."
    },

    {
        topic: "Addition & Subtraction",
        question: "Find the difference between 856 and 379.",
        options: ["487", "467", "477", "577", "497"],
        answer: 2,
        solution: "856 − 300 = 556. Subtract 70 to get 486. Subtract 9 to get 477."
    },

    {
        topic: "Addition & Subtraction",
        question: "What number must be added to 365 to make 1,000?",
        options: ["635", "645", "735", "535", "665"],
        answer: 0,
        solution: "Count from 365 to 400 by adding 35. Add another 600 to reach 1,000. Therefore, 35 + 600 = 635."
    },

    // SECTION C - MULTIPLICATION & DIVISION

    {
        topic: "Multiplication & Division",
        question: "Calculate 8 × 9.",
        options: ["63", "64", "81", "72", "56"],
        answer: 3,
        solution: "8 × 10 = 80. Subtract one group of 8 to get 72."
    },

    {
        topic: "Multiplication & Division",
        question: "Calculate 144 ÷ 12.",
        options: ["10", "11", "12", "14", "16"],
        answer: 2,
        solution: "Use the multiplication fact 12 × 12 = 144. Therefore, 144 ÷ 12 = 12."
    },

    {
        topic: "Multiplication & Division",
        question: "Calculate 36 × 7.",
        options: ["242", "252", "262", "272", "232"],
        answer: 1,
        solution: "Split 36 into 30 and 6. Multiply both by 7. Then add 210 + 42 = 252."
    },

    {
        topic: "Multiplication & Division",
        question: "Calculate 864 ÷ 8.",
        options: ["98", "118", "112", "106", "108"],
        answer: 4,
        solution: "800 ÷ 8 = 100 and 64 ÷ 8 = 8. Add them together to get 108."
    },

    {
        topic: "Multiplication & Division",
        question: "A box contains 24 pencils. How many pencils are in 6 identical boxes?",
        options: ["144", "124", "134", "154", "164"],
        answer: 0,
        solution: "Multiply 24 by 6. Calculate 20 × 6 = 120 and 4 × 6 = 24. The total is 144 pencils."
    },

    // SECTION D - FRACTIONS

    {
        topic: "Fractions",
        question: "Find ½ of 86.",
        options: ["42", "46", "43", "48", "41"],
        answer: 2,
        solution: "Finding half means dividing by 2. Therefore, 86 ÷ 2 = 43."
    },

    {
        topic: "Fractions",
        question: "Find ¼ of 96.",
        options: ["22", "24", "26", "28", "32"],
        answer: 1,
        solution: "Finding one quarter means dividing by 4. Therefore, 96 ÷ 4 = 24."
    },

    {
        topic: "Fractions",
        question: "Find ¾ of 60.",
        options: ["15", "20", "30", "40", "45"],
        answer: 4,
        solution: "Find one quarter by dividing 60 by 4 to get 15. Multiply 15 by 3 to get 45."
    },

    {
        topic: "Fractions",
        question: "Simplify the fraction 12/20.",
        options: ["2/5", "3/4", "4/5", "3/5", "2/3"],
        answer: 3,
        solution: "Divide the numerator and denominator by their highest common factor, 4. This gives 3/5."
    },

    {
        topic: "Fractions",
        question: "Calculate 2/7 + 3/7.",
        options: ["5/7", "5/14", "6/7", "1/7", "4/7"],
        answer: 0,
        solution: "The denominators are the same. Add the numerators, 2 + 3 = 5, and keep the denominator as 7."
    },

    // SECTION E - DECIMALS & PERCENTAGES

    {
        topic: "Decimals & Percentages",
        question: "Calculate 3.6 + 2.75.",
        options: ["5.35", "6.25", "6.35", "6.45", "5.81"],
        answer: 2,
        solution: "Write 3.6 as 3.60. Line up the decimal points and add 3.60 + 2.75 = 6.35."
    },

    {
        topic: "Decimals & Percentages",
        question: "Calculate 8.4 − 3.65.",
        options: ["4.65", "5.25", "4.85", "4.75", "5.75"],
        answer: 3,
        solution: "Write 8.4 as 8.40. Subtract 3 to get 5.40. Then subtract 0.65 to get 4.75."
    },

    {
        topic: "Decimals & Percentages",
        question: "Write ¾ as a decimal.",
        options: ["0.34", "0.75", "0.25", "0.70", "0.80"],
        answer: 1,
        solution: "Divide 3 by 4. Alternatively, convert 3/4 into 75/100, which equals 0.75."
    },

    {
        topic: "Decimals & Percentages",
        question: "Find 10% of 350.",
        options: ["3.5", "30", "45", "350", "35"],
        answer: 4,
        solution: "To find 10%, divide the number by 10. Therefore, 350 ÷ 10 = 35."
    },

    {
        topic: "Decimals & Percentages",
        question: "Find 25% of 120.",
        options: ["30", "25", "40", "20", "60"],
        answer: 0,
        solution: "25% is equivalent to one quarter. Divide 120 by 4 to get 30."
    },

    // SECTION F - MONEY

    {
        topic: "Money",
        question: "Sophia buys a book for £4.75 and pays with £10. How much change does she receive?",
        options: ["£4.25", "£5.75", "£5.25", "£6.25", "£4.75"],
        answer: 2,
        solution: "Subtract the cost of the book from £10. £10.00 − £4.75 = £5.25."
    },

    {
        topic: "Money",
        question: "Three notebooks cost £1.25 each. What is their total cost?",
        options: ["£3.25", "£3.50", "£4.25", "£3.75", "£4.75"],
        answer: 3,
        solution: "Multiply £1.25 by 3. Three pounds plus three lots of 25p gives £3.75."
    },

    {
        topic: "Money",
        question: "Ibrahim saves £3.50 each week. How much will he save in 8 weeks?",
        options: ["£24", "£28", "£30", "£32", "£26"],
        answer: 1,
        solution: "£3 × 8 = £24 and £0.50 × 8 = £4. Add them together to get £28."
    },

    {
        topic: "Money",
        question: "How many 20p coins are needed to make £5?",
        options: ["20", "30", "15", "50", "25"],
        answer: 4,
        solution: "Convert £5 into 500p. Divide 500 by 20 to get 25 coins."
    },

    {
        topic: "Money",
        question: "A toy costs £18 and is reduced by £4.50. What is its new price?",
        options: ["£13.50", "£14.50", "£12.50", "£13.00", "£14.00"],
        answer: 0,
        solution: "Subtract the reduction from the original price. £18.00 − £4.50 = £13.50."
    },

    // SECTION G - TIME & MEASUREMENT

    {
        topic: "Time & Measurement",
        question: "How many minutes are there in 2 hours and 35 minutes?",
        options: ["135", "145", "155", "165", "175"],
        answer: 2,
        solution: "Two hours contain 120 minutes. Add 35 minutes to get 155 minutes."
    },

    {
        topic: "Time & Measurement",
        question: "A film starts at 14:20 and lasts 95 minutes. What time does it finish?",
        options: ["15:45", "16:05", "15:35", "15:55", "16:15"],
        answer: 3,
        solution: "95 minutes is 1 hour and 35 minutes. Add 1 hour to get 15:20, then add 35 minutes to get 15:55."
    },

    {
        topic: "Time & Measurement",
        question: "Convert 3.5 metres into centimetres.",
        options: ["35 cm", "350 cm", "3,500 cm", "305 cm", "300 cm"],
        answer: 1,
        solution: "There are 100 centimetres in one metre. Multiply 3.5 by 100 to get 350 cm."
    },

    {
        topic: "Time & Measurement",
        question: "Convert 2,750 grams into kilograms.",
        options: ["27.5 kg", "275 kg", "0.275 kg", "2.075 kg", "2.75 kg"],
        answer: 4,
        solution: "There are 1,000 grams in a kilogram. Divide 2,750 by 1,000 to get 2.75 kg."
    },

    {
        topic: "Time & Measurement",
        question: "A jug holds 1.5 litres of water. How many millilitres is this?",
        options: ["1,500 ml", "150 ml", "15 ml", "1,050 ml", "15,000 ml"],
        answer: 0,
        solution: "One litre contains 1,000 millilitres. Multiply 1.5 by 1,000 to get 1,500 ml."
    },

    // SECTION H - SHAPE & GEOMETRY

    {
        topic: "Shape & Geometry",
        question: "How many sides does a regular octagon have?",
        options: ["5", "6", "7", "8", "9"],
        answer: 3,
        solution: "An octagon has eight sides. A regular octagon has eight equal sides and eight equal angles."
    },

    {
        topic: "Shape & Geometry",
        question: "How many degrees are there in a right angle?",
        options: ["45°", "180°", "90°", "360°", "120°"],
        answer: 2,
        solution: "A right angle is one quarter of a full turn. Divide 360° by 4 to get 90°."
    },

    {
        topic: "Shape & Geometry",
        question: "Find the perimeter of a rectangle measuring 8 cm by 5 cm.",
        options: ["13 cm", "26 cm", "40 cm", "18 cm", "24 cm"],
        answer: 1,
        solution: "Perimeter is the distance around a shape. Add all four sides: 8 + 5 + 8 + 5 = 26 cm."
    },

    {
        topic: "Shape & Geometry",
        question: "Find the area of a square with sides measuring 7 cm.",
        options: ["14 cm²", "28 cm²", "21 cm²", "42 cm²", "49 cm²"],
        answer: 4,
        solution: "Area of a square equals side multiplied by side. Therefore, 7 × 7 = 49 cm²."
    },

    {
        topic: "Shape & Geometry",
        question: "Two angles in a triangle are 50° and 60°. Find the third angle.",
        options: ["70°", "80°", "90°", "60°", "110°"],
        answer: 0,
        solution: "Angles inside a triangle total 180°. Add 50° and 60° to get 110°. Subtract this from 180° to get 70°."
    },

    // SECTION I - SEQUENCES & PATTERNS

    {
        topic: "Sequences & Patterns",
        question: "Find the next number: 5, 10, 15, 20, ___",
        options: ["21", "24", "25", "30", "35"],
        answer: 2,
        solution: "The sequence increases by 5 each time. Add 5 to 20 to get 25."
    },

    {
        topic: "Sequences & Patterns",
        question: "Find the next number: 3, 6, 12, 24, ___",
        options: ["30", "36", "42", "48", "54"],
        answer: 3,
        solution: "Each number is double the previous number. Multiply 24 by 2 to get 48."
    },

    {
        topic: "Sequences & Patterns",
        question: "Find the missing number: 100, 90, ___, 70, 60.",
        options: ["85", "80", "75", "65", "95"],
        answer: 1,
        solution: "The sequence decreases by 10 each time. Subtract 10 from 90 to get 80."
    },

    {
        topic: "Sequences & Patterns",
        question: "Find the next square number: 1, 4, 9, 16, 25, ___",
        options: ["30", "32", "35", "49", "36"],
        answer: 4,
        solution: "These are square numbers. After 5 × 5 = 25 comes 6 × 6 = 36."
    },

    {
        topic: "Sequences & Patterns",
        question: "Find the missing number: 7, 14, 21, ___, 35.",
        options: ["28", "25", "27", "30", "29"],
        answer: 0,
        solution: "The sequence follows the seven times table. Add 7 to 21 to get 28."
    },

    // SECTION J - PROBLEM SOLVING

    {
        topic: "Problem Solving",
        question: "Amelia has 48 stickers. She gives one quarter away. How many stickers does she have left?",
        options: ["12", "24", "36", "32", "40"],
        answer: 2,
        solution: "One quarter of 48 is 12. Subtract the 12 stickers given away from 48 to get 36 stickers."
    },

    {
        topic: "Problem Solving",
        question: "A school has 8 classes with 27 pupils in each. How many pupils are there altogether?",
        options: ["196", "206", "226", "216", "236"],
        answer: 3,
        solution: "Multiply 8 by 27. Calculate 8 × 20 = 160 and 8 × 7 = 56. Add them together to get 216 pupils."
    },

    {
        topic: "Problem Solving",
        question: "A farmer packs 156 eggs equally into boxes of 6. How many boxes are needed?",
        options: ["24", "26", "28", "30", "32"],
        answer: 1,
        solution: "Divide 156 by 6. First calculate 120 ÷ 6 = 20. Then 36 ÷ 6 = 6. The total is 26 boxes."
    },

    {
        topic: "Problem Solving",
        question: "Sophia reads 18 pages each day for 5 days. Her book has 120 pages. How many pages remain?",
        options: ["20", "25", "35", "40", "30"],
        answer: 4,
        solution: "Sophia reads 18 × 5 = 90 pages. Subtract 90 from 120 to get 30 pages remaining."
    },

    {
        topic: "Problem Solving",
        question: "Ibrahim has £30. He buys 3 books costing £6.50 each. How much money does he have left?",
        options: ["£10.50", "£11.50", "£12.50", "£9.50", "£13.50"],
        answer: 0,
        solution: "Three books cost £6.50 × 3 = £19.50. Subtract £19.50 from £30 to get £10.50."
    }

];

// ==========================================
// ZERO TO HERO JUNIORS - INTERACTIVE ENGINE
// ==========================================

const get = id => document.getElementById(id);

const totalQuestions = questions.length;
const timeLimit = 50 * 60;

let currentQuestion = 0;
let userAnswers = [];
let flaggedQuestions = [];
let shuffledOptions = [];

let timedMode = false;
let testActive = false;
let startTime = 0;
let timerInterval = null;
let elapsedSeconds = 0;


// ==========================================
// RANDOMISE ANSWER POSITIONS
// ==========================================

function shuffleAnswers(question) {

    const options = question.options.map((text, index) => ({
        text: text,
        originalIndex: index
    }));

    for (let i = options.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [options[i], options[j]] =
        [options[j], options[i]];

    }

    return options;

}


// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");

}


// ==========================================
// START TEST
// ==========================================

function startTest(isTimed) {

    clearInterval(timerInterval);

    timedMode = isTimed;
    testActive = true;

    currentQuestion = 0;
    elapsedSeconds = 0;

    userAnswers = new Array(totalQuestions).fill(null);

    flaggedQuestions =
        new Array(totalQuestions).fill(false);

    shuffledOptions = questions.map(shuffleAnswers);

    get("start-screen").classList.add("hidden");
    get("results-screen").classList.add("hidden");
    get("test-screen").classList.remove("hidden");

    get("timer").classList.remove("warning");

    startTime = Date.now();

    displayQuestion();

    updateTimer();

    timerInterval = setInterval(updateTimer, 1000);

    window.scrollTo(0, 0);

}


// ==========================================
// TIMER
// ==========================================

function updateTimer() {

    if (!testActive) return;

    elapsedSeconds = Math.floor(
        (Date.now() - startTime) / 1000
    );

    if (timedMode) {

        const remainingTime = Math.max(
            0,
            timeLimit - elapsedSeconds
        );

        get("timer").textContent =
            "⏱️ " + formatTime(remainingTime);

        if (remainingTime <= 300) {

            get("timer").classList.add("warning");

        }

        if (remainingTime <= 0) {

            finishTest(true);

        }

    } else {

        get("timer").textContent =
            "⏱️ " + formatTime(elapsedSeconds);

    }

}


// ==========================================
// DISPLAY CURRENT QUESTION
// ==========================================

function displayQuestion() {

    if (!testActive) return;

    const question = questions[currentQuestion];

    get("question-counter").textContent =
        `Question ${currentQuestion + 1} of ${totalQuestions}`;

    get("topic-badge").textContent =
        question.topic;

    get("question-text").textContent =
        question.question;

    const answerContainer = get("answer-options");

    answerContainer.innerHTML = "";

    shuffledOptions[currentQuestion].forEach(
        (option, index) => {

            const button =
                document.createElement("button");

            button.type = "button";
            button.className = "answer-option";

            const letter =
                document.createElement("span");

            letter.className = "option-letter";

            letter.textContent =
                String.fromCharCode(65 + index);

            const text =
                document.createElement("span");

            text.textContent = option.text;

            button.appendChild(letter);
            button.appendChild(text);

            const selected =
                userAnswers[currentQuestion] ===
                option.originalIndex;

            if (selected) {

                button.classList.add("selected");

            }

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

            button.addEventListener("click", () => {

                selectAnswer(option.originalIndex);

            });

            answerContainer.appendChild(button);

        }
    );

    get("previous-button").disabled =
        currentQuestion === 0;

    get("next-button").textContent =
        currentQuestion === totalQuestions - 1
        ? "Review Test ↓"
        : "Next →";

    get("flag-button").textContent =
        flaggedQuestions[currentQuestion]
        ? "🚩 Remove Flag"
        : "🚩 Flag Question";

    updateProgress();

    createQuestionNavigator();

}


// ==========================================
// SELECT AN ANSWER
// ==========================================

function selectAnswer(answerIndex) {

    updateTimer();

    if (!testActive) return;

    userAnswers[currentQuestion] = answerIndex;

    displayQuestion();

}


// ==========================================
// UPDATE PROGRESS BAR
// ==========================================

function updateProgress() {

    const answered = userAnswers.filter(
        answer => answer !== null
    ).length;

    const flagged = flaggedQuestions.filter(
        flag => flag
    ).length;

    const progress =
        (answered / totalQuestions) * 100;

    get("progress-fill").style.width =
        progress + "%";

    get("progress-text").textContent =
        `${answered} of ${totalQuestions} questions answered`;

    get("submission-summary").textContent =
        `${answered} answered • ` +
        `${totalQuestions - answered} unanswered • ` +
        `${flagged} flagged`;

}


// ==========================================
// QUESTION NAVIGATOR
// ==========================================

function createQuestionNavigator() {

    const grid = get("question-grid");

    grid.innerHTML = "";

    questions.forEach((question, index) => {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className = "question-number";

        button.textContent = index + 1;

        let status = "Unanswered";

        if (userAnswers[index] !== null) {

            button.classList.add("answered");

            status = "Answered";

        }

        if (flaggedQuestions[index]) {

            button.classList.add("flagged");

            status += ", flagged";

        }

        if (index === currentQuestion) {

            button.classList.add("current");

            button.setAttribute(
                "aria-current",
                "true"
            );

        }

        button.setAttribute(
            "aria-label",
            `Question ${index + 1}, ${status}`
        );

        button.addEventListener("click", () => {

            currentQuestion = index;

            displayQuestion();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        grid.appendChild(button);

    });

}


// ==========================================
// NEXT QUESTION
// ==========================================

get("next-button").addEventListener("click", () => {

    if (!testActive) return;

    if (currentQuestion < totalQuestions - 1) {

        currentQuestion++;

        displayQuestion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        get("question-grid").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

});


// ==========================================
// PREVIOUS QUESTION
// ==========================================

get("previous-button").addEventListener("click", () => {

    if (!testActive) return;

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});


// ==========================================
// FLAG QUESTIONS
// ==========================================

get("flag-button").addEventListener("click", () => {

    if (!testActive) return;

    flaggedQuestions[currentQuestion] =
        !flaggedQuestions[currentQuestion];

    displayQuestion();

});


// ==========================================
// SUBMIT TEST
// ==========================================

get("submit-button").addEventListener("click", () => {

    updateTimer();

    if (!testActive) return;

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    const flagged = flaggedQuestions.filter(
        flag => flag
    ).length;

    const message =
        `You have ${unanswered} unanswered questions ` +
        `and ${flagged} flagged questions.\n\n` +
        `Are you sure you want to submit your test?`;

    const confirmed = window.confirm(message);

    updateTimer();

    if (confirmed && testActive) {

        finishTest(false);

    }

});


// ==========================================
// AUTOMATIC MARKING
// ==========================================

function finishTest(timeExpired = false) {

    if (!testActive) return;

    testActive = false;

    clearInterval(timerInterval);

    elapsedSeconds = Math.floor(
        (Date.now() - startTime) / 1000
    );

    if (timedMode) {

        elapsedSeconds = Math.min(
            elapsedSeconds,
            timeLimit
        );

    }

    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    const topicScores = {};

    questions.forEach((question, index) => {

        if (!topicScores[question.topic]) {

            topicScores[question.topic] = {
                correct: 0,
                total: 0
            };

        }

        topicScores[question.topic].total++;

        if (userAnswers[index] === null) {

            unanswered++;

        } else if (
            userAnswers[index] === question.answer
        ) {

            correct++;

            topicScores[question.topic].correct++;

        } else {

            incorrect++;

        }

    });

    const percentage = Math.round(
        (correct / totalQuestions) * 100
    );

    get("test-screen").classList.add("hidden");

    get("results-screen").classList.remove("hidden");

    get("percentage-score").textContent =
        percentage + "%";

    get("total-score").textContent =
        `${correct} / ${totalQuestions}`;

    get("correct-count").textContent = correct;

    get("incorrect-count").textContent = incorrect;

    get("unanswered-count").textContent = unanswered;

    get("time-taken").textContent =
        formatTime(elapsedSeconds);

    displayAchievement(percentage, timeExpired);

    displayTopicResults(topicScores);

    displayRecommendations(topicScores);

    displayAnswerReview(false);

    window.scrollTo(0, 0);

}


// ==========================================
// MATHS HERO ACHIEVEMENTS
// ==========================================

function displayAchievement(percentage, timeExpired) {

    let badge;
    let message;

    if (percentage === 100) {

        badge = "👑 Ultimate Maths Hero";

        message =
            "Incredible! You answered every question correctly!";

    } else if (percentage >= 90) {

        badge = "🏆 Maths Superhero";

        message =
            "Outstanding work! You have demonstrated excellent mathematical skills.";

    } else if (percentage >= 80) {

        badge = "🥇 Gold Maths Hero";

        message =
            "Excellent work! You are building very strong mathematical skills.";

    } else if (percentage >= 70) {

        badge = "🥈 Silver Maths Hero";

        message =
            "Great effort! Keep practising to reach your next achievement.";

    } else if (percentage >= 60) {

        badge = "🥉 Bronze Maths Hero";

        message =
            "Well done! Review your mistakes and keep improving.";

    } else if (percentage >= 40) {

        badge = "⭐ Rising Maths Hero";

        message =
            "You are making progress. Practise your weaker topics and try again.";

    } else {

        badge = "🌱 Maths Hero in Training";

        message =
            "Every hero starts somewhere. Take your time and learn from each question.";

    }

    if (timeExpired) {

        message =
            "Time is up! Your answers have been submitted automatically. " +
            message;

    }

    get("achievement").textContent = badge;

    get("result-message").textContent = message;

}


// ==========================================
// TOPIC PERFORMANCE BREAKDOWN
// ==========================================

function displayTopicResults(topicScores) {

    const container = get("topic-results");

    container.innerHTML = "";

    Object.entries(topicScores).forEach(
        ([topic, score]) => {

            const percentage = Math.round(
                (score.correct / score.total) * 100
            );

            let colour;

            if (percentage >= 80) {

                colour = "#24a567";

            } else if (percentage >= 60) {

                colour = "#e6a817";

            } else {

                colour = "#d94646";

            }

            const result =
                document.createElement("div");

            result.className = "topic-result";

            result.innerHTML = `

                <div class="topic-result-header">

                    <span>${topic}</span>

                    <span>
                        ${score.correct}/${score.total}
                        (${percentage}%)
                    </span>

                </div>

                <div class="topic-bar">

                    <div
                        class="topic-bar-fill"
                        style="
                            width: ${percentage}%;
                            background: ${colour};
                        ">
                    </div>

                </div>

            `;

            container.appendChild(result);

        }
    );

}


// ==========================================
// PERSONALISED RECOMMENDATIONS
// ==========================================

function displayRecommendations(topicScores) {

    const container = get("recommendations");

    container.innerHTML = "";

    const topics = Object.entries(topicScores)
        .map(([topic, score]) => ({

            topic: topic,

            percentage:
                (score.correct / score.total) * 100

        }))
        .sort((a, b) => a.percentage - b.percentage);

    const weakest = topics.filter(
        item => item.percentage < 80
    );

    const strongest = topics.filter(
        item => item.percentage === 100
    );

    if (weakest.length === 0) {

        container.innerHTML = `

            <h3>🏆 Fantastic Performance!</h3>

            <p>
                You achieved at least 80% in every topic.
                You are ready to try a more challenging
                practice paper.
            </p>

        `;

    } else {

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🎯 Focus on these topics next";

        container.appendChild(heading);

        const list = document.createElement("ul");

        weakest.slice(0, 3).forEach(item => {

            const entry =
                document.createElement("li");

            entry.style.marginBottom = "12px";

            entry.textContent =
                `${item.topic} — ${Math.round(item.percentage)}%`;

            list.appendChild(entry);

        });

        container.appendChild(list);

        const advice = document.createElement("p");

        advice.textContent =
            "Review the worked solutions below, then practise these topics before trying the paper again.";

        container.appendChild(advice);

    }

    if (strongest.length > 0) {

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🌟 Topics you completed perfectly";

        container.appendChild(heading);

        const list = document.createElement("ul");

        strongest.forEach(item => {

            const entry =
                document.createElement("li");

            entry.style.marginBottom = "10px";

            entry.textContent =
                `${item.topic} — 100%`;

            list.appendChild(entry);

        });

        container.appendChild(list);

    }

}


// ==========================================
// ANSWER REVIEW & WORKED SOLUTIONS
// ==========================================

function displayAnswerReview(incorrectOnly) {

    const container = get("answer-review");

    container.innerHTML = "";

    let displayedQuestions = 0;

    questions.forEach((question, index) => {

        const selectedAnswer = userAnswers[index];

        const correct =
            selectedAnswer === question.answer;

        if (incorrectOnly && correct) return;

        displayedQuestions++;

        const item = document.createElement("div");

        item.className =
            "review-item " +
            (correct ? "correct" : "incorrect");

        let status;

        if (selectedAnswer === null) {

            status = "⚪ Unanswered";

        } else if (correct) {

            status = "✅ Correct";

        } else {

            status = "❌ Incorrect";

        }

        const givenAnswer =
            selectedAnswer === null
            ? "Not answered"
            : question.options[selectedAnswer];

        const correctAnswer =
            question.options[question.answer];

        item.innerHTML = `

            <h3>
                Question ${index + 1} — ${status}
            </h3>

            <p>
                <strong>Topic:</strong>
                ${question.topic}
            </p>

            <p>
                <strong>${question.question}</strong>
            </p>

            <p>
                <strong>Your answer:</strong>
                ${givenAnswer}
            </p>

            <p>
                <strong>Correct answer:</strong>
                ${correctAnswer}
            </p>

            <div class="worked-solution">

                <strong>💡 Worked Solution</strong>

                <p>${question.solution}</p>

            </div>

        `;

        container.appendChild(item);

    });

    if (displayedQuestions === 0) {

        container.innerHTML = `

            <div class="review-item correct">

                <h3>🏆 Perfect Score!</h3>

                <p>
                    You answered every question correctly.
                    There are no mistakes to review!
                </p>

            </div>

        `;

    }

}


// ==========================================
// RESULTS FILTER BUTTONS
// ==========================================

get("show-all").addEventListener("click", () => {

    displayAnswerReview(false);

});

get("show-incorrect").addEventListener("click", () => {

    displayAnswerReview(true);

});


// ==========================================
// START BUTTONS
// ==========================================

get("start-timed").addEventListener("click", () => {

    startTest(true);

});

get("start-untimed").addEventListener("click", () => {

    startTest(false);

});


// ==========================================
// RETRY TEST
// ==========================================

get("retry-button").addEventListener("click", () => {

    clearInterval(timerInterval);

    testActive = false;

    get("results-screen").classList.add("hidden");

    get("test-screen").classList.add("hidden");

    get("start-screen").classList.remove("hidden");

    window.scrollTo(0, 0);

});


// ==========================================
// WARN BEFORE ACCIDENTALLY LEAVING TEST
// ==========================================

window.addEventListener("beforeunload", event => {

    if (testActive) {

        event.preventDefault();

        event.returnValue = "";

    }

});