// ZERO TO HERO JUNIORS
// MATHS PRACTICE PAPER 4
// ADVANCED MATHEMATICAL REASONING

const questions = [

{
topic: "Numbers \u0026 Place Value",
question: "A number between 100 and 150 is divisible by both 8 and 9. What is the number?",
options: ["144","136","108","120","128"],
answer: 0,
solution: "The lowest common multiple of 8 and 9 is 72. The next multiple is 144, which lies between 100 and 150."
},

{
topic: "Arithmetic",
question: "Calculate 864 ÷ (18 − 6) + 7 × 9.",
options: ["144","129","126","153","135"],
answer: 4,
solution: "Calculate the brackets first to get 12. Divide 864 by 12 to get 72. Multiply 7 by 9 to get 63. Add 72 and 63 to get 135."
},

{
topic: "Fractions",
question: "A tank is 3/8 full. After adding 45 litres, it is 3/4 full. What is its total capacity?",
options: ["120 litres","135 litres","150 litres","90 litres","100 litres"],
answer: 0,
solution: "Three quarters equals 6/8. The increase is 3/8, representing 45 litres. One eighth is 15 litres, so the full capacity is 120 litres."
},

{
topic: "Decimals \u0026 Percentages",
question: "A coat is reduced by 20% and now costs £72. What was its original price?",
options: ["£90","£92","£88","£86.40","£96"],
answer: 0,
solution: "The reduced price represents 80% of the original. Divide £72 by 8 to find 10%, which is £9. Multiply by 10 to get £90."
},

{
topic: "Ratio \u0026 Proportion",
question: "The ratio of red to blue counters is 5:7. There are 18 more blue counters than red counters. How many counters are there altogether?",
options: ["114","108","96","126","90"],
answer: 1,
solution: "The difference of 2 parts represents 18 counters. One part is 9. There are 12 parts altogether, so 12 × 9 = 108."
},

{
topic: "Money",
question: "A shopkeeper buys 24 books at £3.75 each and sells them for £5.20 each. What is the total profit?",
options: ["£38.40","£34.80","£32.40","£33.60","£36.20"],
answer: 1,
solution: "The profit per book is £5.20 − £3.75 = £1.45. Multiply £1.45 by 24 to get £34.80."
},

{
topic: "Time \u0026 Measurement",
question: "A train leaves at 22:47 and arrives at 02:18 the following morning. How long is the journey?",
options: ["4 hours 11 minutes","3 hours 21 minutes","3 hours 41 minutes","4 hours 31 minutes","3 hours 31 minutes"],
answer: 4,
solution: "From 22:47 to midnight is 1 hour and 13 minutes. Add 2 hours and 18 minutes to get 3 hours and 31 minutes."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangle has a perimeter of 76 cm. Its length is 8 cm greater than its width. What is its area?",
options: ["390 cm²","345 cm²","330 cm²","360 cm²","375 cm²"],
answer: 1,
solution: "The length and width total 38 cm. Subtract 8 and divide by 2 to find the width of 15 cm. The length is 23 cm. Multiply 23 by 15 to get 345 cm²."
},

{
topic: "Algebra \u0026 Sequences",
question: "If 5x + 12 = 3x + 38, what is x?",
options: ["12","11","14","13","15"],
answer: 3,
solution: "Subtract 3x from both sides to get 2x + 12 = 38. Subtract 12 to get 2x = 26. Divide by 2 to get 13."
},

{
topic: "Problem Solving",
question: "A school has 480 pupils. Three fifths are girls. One quarter of the girls wear glasses. How many girls do not wear glasses?",
options: ["216","228","240","192","204"],
answer: 0,
solution: "Three fifths of 480 is 288. One quarter of 288 is 72. Subtract 72 from 288 to get 216."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the smallest positive whole number that is divisible by 6, 8 and 15?",
options: ["240","90","120","180","60"],
answer: 2,
solution: "The lowest common multiple of 6 and 8 is 24. Multiples of 24 are 24, 48, 72, 96 and 120. The first divisible by 15 is 120."
},

{
topic: "Arithmetic",
question: "Calculate 2,500 − (36 × 42) + 864 ÷ 16.",
options: ["988","1,052","1,096","1,032","1,042"],
answer: 4,
solution: "36 × 42 = 1,512 and 864 ÷ 16 = 54. Subtract 1,512 from 2,500 to get 988. Add 54 to get 1,042."
},

{
topic: "Fractions",
question: "Sophia spends 2/5 of her money and then spends 1/3 of what remains. What fraction of her original money is left?",
options: ["4/15","3/5","1/5","2/5","1/3"],
answer: 3,
solution: "After spending 2/5, she has 3/5 left. She keeps 2/3 of this amount. Multiply 2/3 by 3/5 to get 2/5."
},

{
topic: "Decimals \u0026 Percentages",
question: "A laptop increases in price by 20% and then decreases by 20%. Its original price was £500. What is the final price?",
options: ["£500","£520","£480","£460","£490"],
answer: 2,
solution: "Increase £500 by 20% to get £600. Then subtract 20% of £600, which is £120. The final price is £480."
},

{
topic: "Ratio \u0026 Proportion",
question: "The ratio of boys to girls is 4:5. When 6 boys join, the numbers become equal. How many pupils were there originally?",
options: ["63","60","48","54","45"],
answer: 3,
solution: "The original difference is one ratio part, representing 6 pupils. There are 9 parts altogether. Multiply 9 by 6 to get 54."
},

{
topic: "Money",
question: "Amelia spends 35% of her savings and has £156 remaining. How much did she originally have?",
options: ["£240","£260","£250","£220","£210"],
answer: 0,
solution: "She has 65% remaining. Divide £156 by 13 to find 5%, which is £12. Multiply £12 by 20 to get £240."
},

{
topic: "Time \u0026 Measurement",
question: "A car travels 84 km in 1 hour and 12 minutes. At the same speed, how far will it travel in 2 hours and 30 minutes?",
options: ["210 km","150 km","180 km","160 km","175 km"],
answer: 4,
solution: "Convert 72 minutes to 1.2 hours. Divide 84 by 1.2 to get 70 km per hour. Multiply 70 by 2.5 to get 175 km."
},

{
topic: "Shape \u0026 Geometry",
question: "The angles of a triangle are in the ratio 2:3:4. What is the largest angle?",
options: ["70°","100°","90°","80°","60°"],
answer: 3,
solution: "The angles total 180°. There are 9 equal parts, so each part is 20°. The largest angle is 4 × 20° = 80°."
},

{
topic: "Algebra \u0026 Sequences",
question: "Find the next number: 2, 6, 12, 20, 30, 42, ___",
options: ["50","60","56","54","48"],
answer: 2,
solution: "The differences are 4, 6, 8, 10 and 12. The next difference is 14. Add 14 to 42 to get 56."
},

{
topic: "Problem Solving",
question: "A theatre has 540 seats. Two thirds are sold in advance. On the night, 75% of the remaining seats are sold. How many seats are empty?",
options: ["135","60","90","45","30"],
answer: 3,
solution: "Two thirds of 540 is 360. This leaves 180 seats. If 75% are sold, 25% remain empty. One quarter of 180 is 45."
},

{
topic: "Numbers \u0026 Place Value",
question: "A two-digit number has digits that add to 11. Reversing its digits increases the number by 27. What is the original number?",
options: ["47","65","38","74","56"],
answer: 0,
solution: "Reversing the digits increases the number by 27, so the digits differ by 3. The digits 4 and 7 total 11. The smaller digit must come first, giving 47."
},

{
topic: "Arithmetic",
question: "Calculate 999 × 48 without a calculator.",
options: ["47,952","47,902","47,852","48,048","48,952"],
answer: 0,
solution: "Multiply 1,000 by 48 to get 48,000. Subtract one group of 48 to get 47,952."
},

{
topic: "Fractions",
question: "Calculate 2 1/3 − 1 3/4.",
options: ["1/2","3/4","5/12","2/3","7/12"],
answer: 4,
solution: "Convert the mixed numbers to 7/3 and 7/4. Use a common denominator of 12. Subtract 21/12 from 28/12 to get 7/12."
},

{
topic: "Decimals \u0026 Percentages",
question: "A population increases from 1,250 to 1,550. What is the percentage increase?",
options: ["24%","19%","25%","30%","20%"],
answer: 0,
solution: "The increase is 300. Divide 300 by the original population of 1,250 to get 0.24. Multiply by 100 to get 24%."
},

{
topic: "Ratio \u0026 Proportion",
question: "Red, blue and green beads are in the ratio 3:5:7. There are 84 green beads. How many red and blue beads are there altogether?",
options: ["108","84","120","72","96"],
answer: 4,
solution: "Seven parts represent 84 beads, so one part is 12. Red and blue together represent 8 parts. Multiply 8 by 12 to get 96."
},

{
topic: "Money",
question: "A family buys 5 tickets at £18.40 each. A booking fee of 8% is added to the total ticket price. What is the final cost?",
options: ["£96.80","£99.36","£101.20","£98.40","£100.00"],
answer: 1,
solution: "Five tickets cost £92. Calculate 8% of £92 to get £7.36. Add the fee to £92 to get £99.36."
},

{
topic: "Time \u0026 Measurement",
question: "A tap delivers 750 ml of water every 15 seconds. How many minutes will it take to fill a 36-litre tank?",
options: ["14 minutes","8 minutes","16 minutes","10 minutes","12 minutes"],
answer: 4,
solution: "In one minute the tap delivers 4 × 750 ml = 3 litres. Divide 36 litres by 3 litres per minute to get 12 minutes."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangular garden measures 18 m by 12 m. A path 1 m wide runs around the inside edge. What is the area of the path?",
options: ["60 m²","56 m²","54 m²","64 m²","52 m²"],
answer: 1,
solution: "The whole garden has an area of 216 m². The inner rectangle measures 16 m by 10 m, giving 160 m². Subtract to get 56 m²."
},

{
topic: "Algebra \u0026 Sequences",
question: "The nth term of a sequence is 4n + 3. Which term has the value 99?",
options: ["24th","23rd","22nd","21st","25th"],
answer: 0,
solution: "Set 4n + 3 equal to 99. Subtract 3 to get 96, then divide by 4 to get 24."
},

{
topic: "Problem Solving",
question: "A farmer has chickens and rabbits. There are 35 animals and 94 legs altogether. How many rabbits are there?",
options: ["10","16","14","23","12"],
answer: 4,
solution: "If all 35 animals were chickens, there would be 70 legs. The extra 24 legs come from rabbits. Each rabbit adds 2 extra legs, so there are 12 rabbits."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the remainder when 3,847 is divided by 17?",
options: ["6","5","4","7","3"],
answer: 1,
solution: "Multiply 17 by 226 to get 3,842. Subtract this from 3,847 to get a remainder of 5."
},

{
topic: "Arithmetic",
question: "Calculate (240 ÷ 15) × (96 ÷ 12) − 37.",
options: ["91","101","81","87","95"],
answer: 0,
solution: "240 ÷ 15 = 16 and 96 ÷ 12 = 8. Multiply 16 by 8 to get 128. Subtract 37 to get 91."
},

{
topic: "Fractions",
question: "A class has 36 pupils. Two thirds play football. Three quarters of the football players also play cricket. How many pupils play both sports?",
options: ["18","16","20","24","12"],
answer: 0,
solution: "Two thirds of 36 is 24. Three quarters of 24 is 18. Therefore, 18 pupils play both sports."
},

{
topic: "Decimals \u0026 Percentages",
question: "A number is increased by 30% to give 286. What was the original number?",
options: ["200","220","210","230","240"],
answer: 1,
solution: "The new number represents 130%. Divide 286 by 13 to find 10%, which is 22. Multiply by 10 to get 220."
},

{
topic: "Ratio \u0026 Proportion",
question: "Six identical machines produce 900 items in 5 hours. How many items can 8 machines produce in 7 hours at the same rate?",
options: ["1,440","1,560","1,260","1,680","1,800"],
answer: 3,
solution: "Six machines working for 5 hours give 30 machine-hours. Divide 900 by 30 to get 30 items per machine per hour. Multiply 30 by 8 and 7 to get 1,680."
},

{
topic: "Money",
question: "A trader buys an item for £80 and sells it for £110. What is the profit as a percentage of the original cost?",
options: ["30%","27.5%","37.5%","40%","35%"],
answer: 2,
solution: "The profit is £30. Divide £30 by the original cost of £80 to get 0.375. Multiply by 100 to get 37.5%."
},

{
topic: "Time \u0026 Measurement",
question: "Two buses leave a station together at 08:15. One leaves every 18 minutes and the other every 24 minutes. When will they next leave together?",
options: ["09:33","09:15","09:39","09:27","09:03"],
answer: 3,
solution: "The lowest common multiple of 18 and 24 is 72. Add 72 minutes to 08:15 to get 09:27."
},

{
topic: "Shape \u0026 Geometry",
question: "A cube has a volume of 216 cm³. What is its total surface area?",
options: ["180 cm²","108 cm²","36 cm²","216 cm²","256 cm²"],
answer: 3,
solution: "The side length is 6 cm because 6 × 6 × 6 = 216. Each face has an area of 36 cm². Multiply by 6 faces to get 216 cm²."
},

{
topic: "Algebra \u0026 Sequences",
question: "Three consecutive whole numbers have a total of 156. What is the largest number?",
options: ["50","54","53","52","51"],
answer: 2,
solution: "Divide 156 by 3 to find the middle number, 52. The numbers are 51, 52 and 53. The largest is 53."
},

{
topic: "Problem Solving",
question: "A book has 360 pages. Sophia reads one fifth on Monday and one quarter of the remaining pages on Tuesday. How many pages are left?",
options: ["198","216","225","180","234"],
answer: 1,
solution: "One fifth of 360 is 72, leaving 288 pages. One quarter of 288 is 72. Subtract another 72 to get 216."
},

{
topic: "Numbers \u0026 Place Value",
question: "The product of two positive whole numbers is 180. Their highest common factor is 6. What is their lowest common multiple?",
options: ["30","36","60","24","90"],
answer: 0,
solution: "The product of two positive whole numbers equals their highest common factor multiplied by their lowest common multiple. Divide 180 by 6 to get 30."
},

{
topic: "Arithmetic",
question: "Calculate 48 × 125 − 3,600 ÷ 24.",
options: ["5,750","5,650","5,850","6,150","5,950"],
answer: 2,
solution: "48 × 125 = 6,000. Divide 3,600 by 24 to get 150. Subtract 150 from 6,000 to get 5,850."
},

{
topic: "Fractions",
question: "A bag contains some sweets. Ibrahim eats 1/4 of them and Sophia eats 2/5 of the remainder. There are 27 sweets left. How many were there originally?",
options: ["60","45","72","48","54"],
answer: 0,
solution: "After Ibrahim eats, 3/4 remain. Sophia leaves 3/5 of those. Multiply 3/4 by 3/5 to get 9/20. If 9/20 equals 27, the original total is 60."
},

{
topic: "Decimals \u0026 Percentages",
question: "A store offers a 25% discount followed by an additional 10% discount on the reduced price. What is the overall percentage discount?",
options: ["37.5%","32.5%","35%","30%","33%"],
answer: 1,
solution: "Start with £100. A 25% discount leaves £75. A further 10% discount removes £7.50, leaving £67.50. The overall discount is 32.5%."
},

{
topic: "Ratio \u0026 Proportion",
question: "A and B share money in the ratio 3:4. B and C share amounts in the ratio 2:5. If A has £36, how much does C have?",
options: ["£72","£84","£108","£96","£120"],
answer: 4,
solution: "The ratio A:B is 3:4, so B has £48. The ratio B:C is 2:5, so one part is £24. Multiply £24 by 5 to get £120."
},

{
topic: "Money",
question: "A cinema sells 180 tickets for £1,230. Adult tickets cost £8 and child tickets cost £5. How many adult tickets were sold?",
options: ["90","130","120","100","110"],
answer: 4,
solution: "If all tickets were child tickets, revenue would be £900. The extra £330 comes from adult tickets costing £3 more. Divide £330 by £3 to get 110."
},

{
topic: "Time \u0026 Measurement",
question: "A cyclist travels 30 km at 15 km/h and then another 30 km at 10 km/h. What is the average speed for the whole journey?",
options: ["13 km/h","12.5 km/h","10 km/h","11 km/h","12 km/h"],
answer: 4,
solution: "The first part takes 2 hours and the second takes 3 hours. Divide the total distance of 60 km by 5 hours to get 12 km/h."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangular box measures 12 cm by 8 cm by 6 cm. How many cubes with sides of 2 cm can fit inside without gaps?",
options: ["96","48","72","36","64"],
answer: 2,
solution: "Along each dimension, 6, 4 and 3 cubes fit respectively. Multiply 6 × 4 × 3 to get 72 cubes."
},

{
topic: "Algebra \u0026 Sequences",
question: "A number is multiplied by 5, then 18 is subtracted. The result is three times the original number plus 10. What is the number?",
options: ["18","14","16","10","12"],
answer: 1,
solution: "Write the equation as 5x − 18 = 3x + 10. Subtract 3x and add 18 to get 2x = 28. Divide by 2 to get 14."
},

{
topic: "Problem Solving",
question: "A school trip costs £1,440. Eight pupils withdraw, increasing the cost per remaining pupil by £6. How many pupils were originally going?",
options: ["56","40","44","48","36"],
answer: 3,
solution: "Try 48 pupils. Each originally pays £1,440 ÷ 48 = £30. After 8 withdraw, 40 pupils pay £1,440 ÷ 40 = £36 each. The increase is £6, so 48 is correct."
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





