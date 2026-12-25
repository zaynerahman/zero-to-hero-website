// ZERO TO HERO JUNIORS
// MATHS PRACTICE PAPER 2

const questions = [

{
topic: "Numbers & Place Value",
question: "What is the value of the digit 6 in 364,821?",
options: ["600", "6,000", "60,000", "600,000", "60"],
answer: 2,
solution: "The digit 6 is in the ten-thousands column. Multiply 6 by 10,000 to get 60,000."
},

{
topic: "Arithmetic",
question: "Calculate 48 × 15.",
options: ["620", "680", "720", "740", "780"],
answer: 2,
solution: "48 × 10 = 480 and 48 × 5 = 240. Add these together to get 720."
},

{
topic: "Fractions",
question: "What is 3/5 of 85?",
options: ["45", "48", "51", "54", "60"],
answer: 2,
solution: "Divide 85 by 5 to get 17. Multiply 17 by 3 to get 51."
},

{
topic: "Decimals & Percentages",
question: "Calculate 15% of 240.",
options: ["24", "30", "36", "42", "48"],
answer: 2,
solution: "10% of 240 is 24. Another 5% is 12. Add 24 and 12 to get 36."
},

{
topic: "Ratio & Proportion",
question: "Red and blue marbles are in the ratio 2:3. There are 25 marbles altogether. How many are blue?",
options: ["5", "10", "12", "15", "20"],
answer: 3,
solution: "There are 5 equal parts. Divide 25 by 5 to get 5 marbles per part. Blue has 3 parts, so 3 × 5 = 15."
},

{
topic: "Money",
question: "Sophia buys three pens costing £2.35 each. How much change does she receive from £10?",
options: ["£2.85", "£2.95", "£3.05", "£3.15", "£3.25"],
answer: 1,
solution: "Three pens cost £2.35 × 3 = £7.05. Subtract £7.05 from £10 to get £2.95."
},

{
topic: "Time & Measurement",
question: "A train leaves at 09:45 and arrives at 12:20. How long is the journey?",
options: ["2 hours 25 minutes", "2 hours 35 minutes", "2 hours 45 minutes", "3 hours 15 minutes", "3 hours 35 minutes"],
answer: 1,
solution: "From 09:45 to 11:45 is 2 hours. From 11:45 to 12:20 is another 35 minutes."
},

{
topic: "Shape & Geometry",
question: "A rectangle has a length of 12 cm and a width of 7 cm. What is its perimeter?",
options: ["19 cm", "38 cm", "42 cm", "84 cm", "36 cm"],
answer: 1,
solution: "Add the length and width, then multiply by 2. (12 + 7) × 2 = 38 cm."
},

{
topic: "Algebra & Sequences",
question: "If x + 17 = 45, what is the value of x?",
options: ["18", "22", "28", "32", "62"],
answer: 2,
solution: "Subtract 17 from both sides. 45 − 17 = 28."
},

{
topic: "Problem Solving",
question: "Ibrahim has 96 football cards. He gives away one quarter and then loses 8 more. How many remain?",
options: ["56", "60", "64", "68", "72"],
answer: 2,
solution: "One quarter of 96 is 24. Subtract 24 to get 72, then subtract 8 to get 64."
},

{
topic: "Numbers & Place Value",
question: "Round 48,672 to the nearest thousand.",
options: ["48,000", "48,600", "48,700", "49,000", "50,000"],
answer: 3,
solution: "The hundreds digit is 6. As it is 5 or greater, round up to 49,000."
},

{
topic: "Arithmetic",
question: "Calculate 1,764 ÷ 14.",
options: ["116", "120", "124", "126", "136"],
answer: 3,
solution: "14 × 100 = 1,400. The remaining 364 equals 14 × 26. Add 100 and 26 to get 126."
},

{
topic: "Fractions",
question: "Calculate 2/3 + 1/6.",
options: ["3/9", "3/6", "5/6", "4/9", "1"],
answer: 2,
solution: "Convert 2/3 into 4/6. Then add 1/6 to get 5/6."
},

{
topic: "Decimals & Percentages",
question: "Which decimal is equivalent to 7/8?",
options: ["0.78", "0.75", "0.825", "0.875", "0.785"],
answer: 3,
solution: "One eighth equals 0.125. Multiply 0.125 by 7 to get 0.875."
},

{
topic: "Ratio & Proportion",
question: "A recipe uses 300 g of flour for 12 biscuits. How much flour is needed for 20 biscuits?",
options: ["400 g", "450 g", "500 g", "550 g", "600 g"],
answer: 2,
solution: "Divide 300 by 12 to get 25 g per biscuit. Multiply 25 by 20 to get 500 g."
},

{
topic: "Money",
question: "A jacket costs £40 and has a 20% discount. What is the sale price?",
options: ["£8", "£20", "£28", "£32", "£36"],
answer: 3,
solution: "20% of £40 is £8. Subtract the discount from £40 to get £32."
},

{
topic: "Time & Measurement",
question: "Convert 4.75 kilometres into metres.",
options: ["475 m", "4,075 m", "4,750 m", "47,500 m", "4,705 m"],
answer: 2,
solution: "One kilometre is 1,000 metres. Multiply 4.75 by 1,000 to get 4,750 metres."
},

{
topic: "Shape & Geometry",
question: "A square has an area of 81 cm². What is its perimeter?",
options: ["9 cm", "18 cm", "27 cm", "36 cm", "40 cm"],
answer: 3,
solution: "A square with an area of 81 cm² has sides of 9 cm because 9 × 9 = 81. Multiply 9 by 4 to get 36 cm."
},

{
topic: "Algebra & Sequences",
question: "Find the next number in the sequence: 4, 9, 16, 25, 36, ___",
options: ["42", "45", "48", "49", "64"],
answer: 3,
solution: "These are consecutive square numbers. After 6 × 6 comes 7 × 7, which equals 49."
},

{
topic: "Problem Solving",
question: "A school has 360 pupils. Three fifths are girls. How many are boys?",
options: ["120", "144", "160", "180", "216"],
answer: 1,
solution: "Boys make up 2/5 of the pupils. Divide 360 by 5 to get 72. Multiply by 2 to get 144."
},

{
topic: "Numbers & Place Value",
question: "Which of these numbers is a prime number?",
options: ["21", "27", "33", "37", "39"],
answer: 3,
solution: "37 has exactly two factors, 1 and 37. All the other numbers are divisible by 3."
},

{
topic: "Arithmetic",
question: "Calculate 36 + 8 × 7.",
options: ["308", "92", "86", "64", "84"],
answer: 1,
solution: "Complete multiplication before addition. First calculate 8 × 7 = 56. Then add 36 to get 92."
},

{
topic: "Fractions",
question: "Calculate 5/6 − 1/4.",
options: ["4/2", "2/3", "7/12", "4/12", "3/8"],
answer: 2,
solution: "Use a common denominator of 12. Convert 5/6 to 10/12 and 1/4 to 3/12. Subtract to get 7/12."
},

{
topic: "Decimals & Percentages",
question: "Calculate 4.8 × 0.5.",
options: ["0.24", "2.4", "4.3", "9.6", "24"],
answer: 1,
solution: "Multiplying by 0.5 is the same as finding half. Half of 4.8 is 2.4."
},

{
topic: "Ratio & Proportion",
question: "Simplify the ratio 24:36.",
options: ["1:2", "2:3", "3:4", "4:5", "3:2"],
answer: 1,
solution: "Divide both numbers by their highest common factor, 12. This gives 2:3."
},

{
topic: "Money",
question: "Amelia saves £4.75 each week. How much will she save in 12 weeks?",
options: ["£47.50", "£52", "£55", "£57", "£59"],
answer: 3,
solution: "Ten weeks gives £47.50. Two more weeks gives £9.50. Add these amounts to get £57."
},

{
topic: "Time & Measurement",
question: "A swimming lesson starts at 16:35 and lasts 1 hour and 50 minutes. When does it finish?",
options: ["17:25", "17:55", "18:15", "18:25", "18:35"],
answer: 3,
solution: "Add one hour to 16:35 to reach 17:35. Add another 50 minutes to reach 18:25."
},

{
topic: "Shape & Geometry",
question: "Two angles on a straight line are 128° and x°. What is x?",
options: ["42°", "52°", "62°", "72°", "232°"],
answer: 1,
solution: "Angles on a straight line total 180°. Subtract 128° from 180° to get 52°."
},

{
topic: "Algebra & Sequences",
question: "If 5 × n = 85, what is n?",
options: ["15", "16", "17", "18", "19"],
answer: 2,
solution: "Divide both sides by 5. Therefore, 85 ÷ 5 = 17."
},

{
topic: "Problem Solving",
question: "A coach can carry 48 passengers. What is the minimum number of coaches needed to carry 250 passengers?",
options: ["4", "5", "6", "7", "8"],
answer: 2,
solution: "Five coaches can carry 240 passengers. The remaining 10 passengers need another coach, making 6 altogether."
},

{
topic: "Numbers & Place Value",
question: "What is the lowest common multiple of 6 and 8?",
options: ["12", "16", "18", "24", "48"],
answer: 3,
solution: "Multiples of 6 include 6, 12, 18 and 24. Multiples of 8 include 8, 16 and 24. The first shared multiple is 24."
},

{
topic: "Arithmetic",
question: "Calculate 7,500 − 2,846.",
options: ["4,554", "4,644", "4,654", "4,754", "5,654"],
answer: 2,
solution: "7,500 − 2,800 = 4,700. Subtract another 46 to get 4,654."
},

{
topic: "Fractions",
question: "Which of these fractions is the largest?",
options: ["2/3", "3/4", "5/8", "7/10", "4/5"],
answer: 4,
solution: "Convert the fractions into decimals. They are approximately 0.667, 0.75, 0.625, 0.7 and 0.8. The largest is 4/5."
},

{
topic: "Decimals & Percentages",
question: "A number increases from 80 to 100. What is the percentage increase?",
options: ["10%", "15%", "20%", "25%", "30%"],
answer: 3,
solution: "The increase is 20. Divide 20 by the original number, 80, then multiply by 100 to get 25%."
},

{
topic: "Ratio & Proportion",
question: "The ratio of boys to girls in a class is 3:5. There are 15 girls. How many boys are there?",
options: ["6", "8", "9", "12", "18"],
answer: 2,
solution: "Five parts represent 15 girls, so one part equals 3. Boys have three parts, giving 3 × 3 = 9."
},

{
topic: "Money",
question: "Four identical books cost £18.60 altogether. What is the cost of one book?",
options: ["£4.15", "£4.35", "£4.50", "£4.65", "£4.85"],
answer: 3,
solution: "Convert £18.60 to 1,860p. Divide by 4 to get 465p, which equals £4.65."
},

{
topic: "Time & Measurement",
question: "A bottle contains 2 litres of juice. Sophia pours out 650 ml. How much remains?",
options: ["1,250 ml", "1,300 ml", "1,350 ml", "1,450 ml", "1,650 ml"],
answer: 2,
solution: "Convert 2 litres into 2,000 ml. Subtract 650 ml to get 1,350 ml."
},

{
topic: "Shape & Geometry",
question: "What is the area of a triangle with a base of 12 cm and a perpendicular height of 8 cm?",
options: ["20 cm²", "40 cm²", "48 cm²", "96 cm²", "192 cm²"],
answer: 2,
solution: "Multiply the base by the perpendicular height and divide by 2. 12 × 8 ÷ 2 = 48 cm²."
},

{
topic: "Algebra & Sequences",
question: "Find the next number: 81, 27, 9, 3, ___",
options: ["0", "1", "2", "6", "9"],
answer: 1,
solution: "Each number is divided by 3. Therefore, 3 ÷ 3 = 1."
},

{
topic: "Problem Solving",
question: "A farmer has 15 chickens and 8 sheep. How many legs do the animals have altogether?",
options: ["46", "54", "60", "62", "64"],
answer: 3,
solution: "15 chickens have 30 legs. Eight sheep have 32 legs. Add 30 and 32 to get 62."
},

{
topic: "Numbers & Place Value",
question: "The temperature is −4°C in the morning. It rises by 11°C. What is the new temperature?",
options: ["−15°C", "−7°C", "4°C", "7°C", "15°C"],
answer: 3,
solution: "A rise of 4°C brings the temperature to zero. The remaining rise of 7°C takes it to 7°C."
},

{
topic: "Arithmetic",
question: "Calculate (84 − 36) ÷ 6.",
options: ["6", "7", "8", "9", "12"],
answer: 2,
solution: "Calculate the brackets first. 84 − 36 = 48. Then divide 48 by 6 to get 8."
},

{
topic: "Fractions",
question: "Write 17/5 as a mixed number.",
options: ["2 2/5", "3 1/5", "3 2/5", "3 3/5", "4 2/5"],
answer: 2,
solution: "17 divided by 5 gives 3 with a remainder of 2. The mixed number is 3 2/5."
},

{
topic: "Decimals & Percentages",
question: "What percentage of 60 is 18?",
options: ["20%", "25%", "30%", "35%", "40%"],
answer: 2,
solution: "Divide 18 by 60 to get 0.3. Multiply by 100 to get 30%."
},

{
topic: "Ratio & Proportion",
question: "Three identical toys cost £12. How much would seven identical toys cost?",
options: ["£21", "£24", "£26", "£28", "£32"],
answer: 3,
solution: "One toy costs £12 ÷ 3 = £4. Seven toys cost 7 × £4 = £28."
},

{
topic: "Money",
question: "Ibrahim has £50. He spends 30% of it. How much money does he have left?",
options: ["£15", "£20", "£30", "£35", "£40"],
answer: 3,
solution: "10% of £50 is £5, so 30% is £15. Subtract £15 from £50 to get £35."
},

{
topic: "Time & Measurement",
question: "A runner completes 6 laps of a 400-metre track. How far has the runner travelled in kilometres?",
options: ["0.24 km", "1.8 km", "2 km", "2.4 km", "24 km"],
answer: 3,
solution: "Six laps equal 6 × 400 = 2,400 metres. Divide by 1,000 to get 2.4 kilometres."
},

{
topic: "Shape & Geometry",
question: "A cuboid measures 5 cm long, 4 cm wide and 3 cm high. What is its volume?",
options: ["12 cm³", "20 cm³", "47 cm³", "60 cm³", "94 cm³"],
answer: 3,
solution: "Multiply length by width by height. 5 × 4 × 3 = 60 cm³."
},

{
topic: "Algebra & Sequences",
question: "If 3x + 7 = 34, what is the value of x?",
options: ["7", "8", "9", "10", "11"],
answer: 2,
solution: "Subtract 7 from both sides to get 3x = 27. Divide both sides by 3 to get x = 9."
},

{
topic: "Problem Solving",
question: "A cinema sells 120 tickets. Adult tickets cost £8 and child tickets cost £5. If 45 tickets are sold to adults, how much money is collected altogether?",
options: ["£675", "£705", "£720", "£735", "£765"],
answer: 3,
solution: "There are 120 − 45 = 75 children. Adults pay 45 × £8 = £360. Children pay 75 × £5 = £375. The total is £735."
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

