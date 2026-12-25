// ZERO TO HERO JUNIORS
// MATHS PRACTICE PAPER 3
// INTERMEDIATE CALCULATIONS AND PROBLEM SOLVING

const questions = [

{
topic: "Numbers \u0026 Place Value",
question: "What is the difference between the values of the two digits 5 in 505,246?",
options: ["495,000","450,000","505,000","499,500","490,000"],
answer: 0,
solution: "The first 5 represents 500,000 and the second represents 5,000. Subtract 5,000 from 500,000 to get 495,000."
},

{
topic: "Arithmetic",
question: "Calculate 125 × 24.",
options: ["3,500","3,250","2,750","2,500","3,000"],
answer: 4,
solution: "Multiply 125 by 20 to get 2,500. Multiply 125 by 4 to get 500. Add both results to get 3,000."
},

{
topic: "Fractions",
question: "Calculate 3/4 + 5/8.",
options: ["1 2/8","1 5/8","7/8","1 1/8","1 3/8"],
answer: 4,
solution: "Convert 3/4 into 6/8. Add 5/8 to get 11/8, which is 1 3/8."
},

{
topic: "Decimals \u0026 Percentages",
question: "A bicycle costs £160. Its price increases by 15%. What is the new price?",
options: ["£188","£190","£184","£180","£175"],
answer: 2,
solution: "10% of £160 is £16 and 5% is £8. Add the £24 increase to £160 to get £184."
},

{
topic: "Ratio \u0026 Proportion",
question: "£84 is shared between Sophia and Ibrahim in the ratio 3:4 respectively. How much does Ibrahim receive?",
options: ["£42","£48","£60","£36","£56"],
answer: 1,
solution: "There are 7 equal parts. Divide £84 by 7 to get £12 per part. Ibrahim receives 4 parts, which is £48."
},

{
topic: "Money",
question: "Amelia buys 4 notebooks at £2.45 each and 3 pens at £1.20 each. How much change does she receive from £20?",
options: ["£6.60","£7.60","£8.20","£6.40","£5.60"],
answer: 0,
solution: "The notebooks cost £9.80 and the pens cost £3.60. Together they cost £13.40. Subtract this from £20 to get £6.60."
},

{
topic: "Time \u0026 Measurement",
question: "A journey begins at 08:48 and lasts 3 hours and 47 minutes. What time does it finish?",
options: ["12:25","11:35","12:35","12:45","11:55"],
answer: 2,
solution: "Add 3 hours to reach 11:48. Add 12 minutes to reach midday and another 35 minutes to reach 12:35."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangle has a perimeter of 54 cm and a length of 16 cm. What is its width?",
options: ["22 cm","11 cm","10 cm","12 cm","19 cm"],
answer: 1,
solution: "Half the perimeter is 27 cm. This equals the length plus the width. Subtract 16 from 27 to get 11 cm."
},

{
topic: "Algebra \u0026 Sequences",
question: "If 4x + 9 = 61, what is x?",
options: ["11","15","13","14","12"],
answer: 2,
solution: "Subtract 9 from 61 to get 52. Divide 52 by 4 to get 13."
},

{
topic: "Problem Solving",
question: "A school orders 18 boxes of 24 pencils. After distributing 275 pencils, how many remain?",
options: ["157","137","167","177","147"],
answer: 0,
solution: "Multiply 18 by 24 to get 432 pencils. Subtract 275 to get 157."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the highest common factor of 48 and 72?",
options: ["8","24","12","16","36"],
answer: 1,
solution: "48 equals 2 × 24 and 72 equals 3 × 24. The greatest number that divides both exactly is 24."
},

{
topic: "Arithmetic",
question: "Calculate 640 ÷ 8 × 6 + 35.",
options: ["515","485","535","505","455"],
answer: 0,
solution: "Complete division and multiplication from left to right. 640 ÷ 8 = 80. Then 80 × 6 = 480. Add 35 to get 515."
},

{
topic: "Fractions",
question: "What is 7/12 of 180?",
options: ["110","115","105","100","95"],
answer: 2,
solution: "Divide 180 by 12 to get 15. Multiply 15 by 7 to get 105."
},

{
topic: "Decimals \u0026 Percentages",
question: "A number is reduced by 25% to give 90. What was the original number?",
options: ["100","125","110","120","115"],
answer: 3,
solution: "After a 25% reduction, 75% remains. If 75% equals 90, then 25% equals 30. Multiply 30 by 4 to get 120."
},

{
topic: "Ratio \u0026 Proportion",
question: "A map uses a scale of 1 cm to 5 km. Two towns are 7.6 cm apart on the map. What is the actual distance?",
options: ["40 km","38 km","36 km","35 km","42 km"],
answer: 1,
solution: "Each centimetre represents 5 km. Multiply 7.6 by 5 to get 38 km."
},

{
topic: "Money",
question: "A shop offers three identical games for the price of two. Each game normally costs £14.50. How much will six games cost?",
options: ["£87","£65","£43.50","£72.50","£58"],
answer: 4,
solution: "Six games make two groups of three. You pay for four games. Multiply £14.50 by 4 to get £58."
},

{
topic: "Time \u0026 Measurement",
question: "A water tank contains 6.5 litres. A total of 2,750 ml is removed. How much remains in litres?",
options: ["4.75 litres","3.50 litres","4.25 litres","3.25 litres","3.75 litres"],
answer: 4,
solution: "Convert 2,750 ml into 2.75 litres. Subtract 2.75 from 6.5 to get 3.75 litres."
},

{
topic: "Shape \u0026 Geometry",
question: "Two angles in a triangle are 43° and 68°. What is the third angle?",
options: ["79°","59°","69°","71°","67°"],
answer: 2,
solution: "Triangle angles total 180°. Add 43° and 68° to get 111°. Subtract 111° from 180° to get 69°."
},

{
topic: "Algebra \u0026 Sequences",
question: "Find the next number in the sequence: 3, 8, 15, 24, 35, ___",
options: ["44","49","48","47","46"],
answer: 2,
solution: "The differences are 5, 7, 9 and 11. The next difference is 13. Add 13 to 35 to get 48."
},

{
topic: "Problem Solving",
question: "A farmer collects 385 eggs. Each box holds 12 eggs. How many completely filled boxes can the farmer make?",
options: ["30","33","32","31","34"],
answer: 2,
solution: "Calculate 385 ÷ 12. This gives 32 with 1 remaining. Therefore, 32 boxes can be completely filled."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the smallest whole number that rounds to 7,500 when rounded to the nearest hundred?",
options: ["7,451","7,499","7,449","7,400","7,450"],
answer: 4,
solution: "Numbers from 7,450 to 7,549 round to 7,500. The smallest is 7,450."
},

{
topic: "Arithmetic",
question: "Calculate 2,304 ÷ 16.",
options: ["154","144","134","146","142"],
answer: 1,
solution: "Divide 2,304 by 4 to get 576. Divide by 4 again to get 144. Dividing by 4 twice is equivalent to dividing by 16."
},

{
topic: "Fractions",
question: "Calculate 5/6 − 3/8.",
options: ["7/24","9/24","13/24","17/24","11/24"],
answer: 4,
solution: "Use a common denominator of 24. Convert 5/6 to 20/24 and 3/8 to 9/24. Subtract to get 11/24."
},

{
topic: "Decimals \u0026 Percentages",
question: "Calculate 3.75 × 1.2.",
options: ["4.25","4.5","4.75","4.05","3.95"],
answer: 1,
solution: "Multiply 3.75 by 12 to get 45, then divide by 10 because 1.2 is 12 divided by 10. The answer is 4.5."
},

{
topic: "Ratio \u0026 Proportion",
question: "A recipe for 8 people requires 600 g of rice. How much rice is required for 14 people?",
options: ["1,050 g","850 g","1,000 g","1,200 g","900 g"],
answer: 0,
solution: "Divide 600 by 8 to get 75 g per person. Multiply 75 by 14 to get 1,050 g."
},

{
topic: "Money",
question: "A family buys two adult tickets costing £12.75 each and three child tickets costing £7.50 each. What is the total cost?",
options: ["£46.50","£49.50","£45","£51","£48"],
answer: 4,
solution: "The adult tickets cost £25.50. The child tickets cost £22.50. Add these to get £48."
},

{
topic: "Time \u0026 Measurement",
question: "A film finishes at 21:15 after lasting 2 hours and 38 minutes. When did it begin?",
options: ["18:47","19:37","18:37","19:47","18:27"],
answer: 2,
solution: "Subtract 2 hours to get 19:15. Subtract another 38 minutes to get 18:37."
},

{
topic: "Shape \u0026 Geometry",
question: "A triangle has an area of 54 cm² and a base of 12 cm. What is its perpendicular height?",
options: ["8 cm","6 cm","9 cm","4.5 cm","12 cm"],
answer: 2,
solution: "Multiply the area by 2 to get 108. Divide 108 by the base of 12 to get a height of 9 cm."
},

{
topic: "Algebra \u0026 Sequences",
question: "If 7n − 8 = 48, what is n?",
options: ["9","6","10","7","8"],
answer: 4,
solution: "Add 8 to both sides to get 7n = 56. Divide by 7 to get n = 8."
},

{
topic: "Problem Solving",
question: "There are 420 pupils in a school. On Monday, 15% are absent. How many pupils attend school?",
options: ["377","357","347","337","367"],
answer: 1,
solution: "10% of 420 is 42 and 5% is 21. Therefore, 63 pupils are absent. Subtract 63 from 420 to get 357."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the lowest common multiple of 12, 15 and 20?",
options: ["40","60","120","30","180"],
answer: 1,
solution: "60 is divisible by 12, 15 and 20. No smaller positive number is divisible by all three."
},

{
topic: "Arithmetic",
question: "Calculate 35 × (48 − 19).",
options: ["1,115","995","985","1,015","1,025"],
answer: 3,
solution: "Calculate the brackets first. 48 − 19 = 29. Multiply 35 by 30 to get 1,050, then subtract 35 to get 1,015."
},

{
topic: "Fractions",
question: "A tank is 2/5 full. Another 1/4 of its total capacity is added. What fraction of the tank is now full?",
options: ["17/20","13/20","11/20","12/20","3/9"],
answer: 1,
solution: "Convert 2/5 to 8/20 and 1/4 to 5/20. Add the fractions to get 13/20."
},

{
topic: "Decimals \u0026 Percentages",
question: "A test contains 80 questions. Sophia answers 68 correctly. What percentage did she achieve?",
options: ["90%","85%","80%","75%","82%"],
answer: 1,
solution: "Divide 68 by 80 to get 0.85. Multiply by 100 to get 85%."
},

{
topic: "Ratio \u0026 Proportion",
question: "The ratio of cats to dogs is 4:7. There are 21 dogs. How many animals are there altogether?",
options: ["28","33","25","12","35"],
answer: 1,
solution: "Seven parts represent 21 dogs, so each part is 3. There are 11 parts altogether. Multiply 11 by 3 to get 33."
},

{
topic: "Money",
question: "A television costs £360. A customer pays a deposit of £72 and pays the remainder in 8 equal instalments. How much is each instalment?",
options: ["£36","£34","£32","£45","£40"],
answer: 0,
solution: "Subtract the £72 deposit from £360 to get £288. Divide £288 by 8 to get £36."
},

{
topic: "Time \u0026 Measurement",
question: "A runner travels 3.6 km in 24 minutes at a constant speed. How far will the runner travel in 40 minutes?",
options: ["5.4 km","4.8 km","7.2 km","6.4 km","6 km"],
answer: 4,
solution: "Divide 3.6 km by 24 to get 0.15 km per minute. Multiply by 40 to get 6 km."
},

{
topic: "Shape \u0026 Geometry",
question: "A cuboid measures 8 cm by 5 cm by 7 cm. What is its volume?",
options: ["320 cm³","280 cm³","140 cm³","240 cm³","200 cm³"],
answer: 1,
solution: "Multiply the length, width and height. 8 × 5 × 7 = 280 cm³."
},

{
topic: "Algebra \u0026 Sequences",
question: "Find the next number: 2, 6, 18, 54, ___",
options: ["162","108","216","126","144"],
answer: 0,
solution: "Each number is multiplied by 3. Multiply 54 by 3 to get 162."
},

{
topic: "Problem Solving",
question: "Ibrahim is twice as old as Sophia. Together their ages total 33 years. How old is Ibrahim?",
options: ["11 years","18 years","24 years","22 years","16 years"],
answer: 3,
solution: "Their ages are in the ratio 2:1. Divide 33 by 3 to get 11. Ibrahim is twice this age, which is 22."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the difference between −17 and 26?",
options: ["43","33","53","9","39"],
answer: 0,
solution: "The distance from −17 to zero is 17. From zero to 26 is another 26. Add 17 and 26 to get 43."
},

{
topic: "Arithmetic",
question: "Calculate 18 × 25 + 360 ÷ 12.",
options: ["480","450","490","460","470"],
answer: 0,
solution: "Calculate multiplication and division first. 18 × 25 = 450 and 360 ÷ 12 = 30. Add the results to get 480."
},

{
topic: "Fractions",
question: "Three quarters of a number is 63. What is the original number?",
options: ["96","72","78","84","81"],
answer: 3,
solution: "If three quarters is 63, one quarter is 21. Multiply 21 by 4 to get 84."
},

{
topic: "Decimals \u0026 Percentages",
question: "A shop reduces a £250 laptop by 10% and then reduces the new price by another 20%. What is the final price?",
options: ["£200","£180","£175","£190","£185"],
answer: 1,
solution: "The first discount is £25, leaving £225. The second discount is 20% of £225, which is £45. Subtract £45 to get £180."
},

{
topic: "Ratio \u0026 Proportion",
question: "Orange juice and water are mixed in the ratio 2:5. How much orange juice is needed to make 3.5 litres of the mixture?",
options: ["1.5 litres","0.5 litres","1 litre","2 litres","2.5 litres"],
answer: 2,
solution: "There are 7 equal parts. Divide 3.5 litres by 7 to get 0.5 litres per part. Orange juice requires 2 parts, which is 1 litre."
},

{
topic: "Money",
question: "A shopkeeper buys 15 toys for £6 each and sells them all for £8.50 each. What is the total profit?",
options: ["£30","£35","£27.50","£42.50","£37.50"],
answer: 4,
solution: "The profit on each toy is £8.50 − £6 = £2.50. Multiply £2.50 by 15 to get £37.50."
},

{
topic: "Time \u0026 Measurement",
question: "A train travels 135 km in 1 hour and 30 minutes. What is its average speed in kilometres per hour?",
options: ["90 km/h","95 km/h","100 km/h","75 km/h","80 km/h"],
answer: 0,
solution: "Convert 1 hour and 30 minutes into 1.5 hours. Divide 135 by 1.5 to get 90 km/h."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangular garden measures 15 m by 10 m. A square pond with sides of 4 m occupies part of it. What area remains?",
options: ["138 m²","146 m²","126 m²","134 m²","130 m²"],
answer: 3,
solution: "The garden area is 15 × 10 = 150 m². The pond area is 4 × 4 = 16 m². Subtract 16 from 150 to get 134 m²."
},

{
topic: "Algebra \u0026 Sequences",
question: "The first four terms of a sequence are 7, 12, 17 and 22. What is the 20th term if the same pattern continues?",
options: ["97","105","102","107","100"],
answer: 2,
solution: "The sequence increases by 5 each time. There are 19 increases between the first and twentieth terms. Calculate 7 + (19 × 5) = 102."
},

{
topic: "Problem Solving",
question: "A cinema has 24 rows of 18 seats. Three quarters of the seats are occupied. If each customer pays £7, how much money is collected?",
options: ["£2,520","£2,268","£2,368","£3,024","£2,168"],
answer: 1,
solution: "There are 24 × 18 = 432 seats. Three quarters of 432 is 324. Multiply 324 by £7 to get £2,268."
}

];

// INTERACTIVE TEST ENGINE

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



