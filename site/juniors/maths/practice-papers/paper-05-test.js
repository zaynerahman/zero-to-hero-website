// ZERO TO HERO JUNIORS
// MATHS PRACTICE PAPER 5
// CHALLENGING MIXED-TOPIC EXAM-STYLE QUESTIONS

const questions = [

{
topic: "Numbers \u0026 Place Value",
question: "A mystery number is greater than 200 but less than 250. It leaves a remainder of 3 when divided by 5, 6 or 8. What is the number?",
options: ["213","248","243","233","223"],
answer: 2,
solution: "The lowest common multiple of 5, 6 and 8 is 120. The multiple within the required range is 240. Add the remainder of 3 to get 243."
},

{
topic: "Arithmetic",
question: "Calculate 75 × 48 − 1,728 ÷ 12.",
options: ["3,504","3,556","3,356","3,444","3,456"],
answer: 4,
solution: "75 × 48 = 3,600. Divide 1,728 by 12 to get 144. Subtract 144 from 3,600 to get 3,456."
},

{
topic: "Fractions",
question: "A water tank is 5/12 full. After 42 litres are added, it becomes 3/4 full. What is its total capacity?",
options: ["112 litres","126 litres","168 litres","120 litres","144 litres"],
answer: 1,
solution: "Convert 3/4 into 9/12. The increase is 4/12, which is one third. If one third is 42 litres, the full capacity is 126 litres."
},

{
topic: "Decimals \u0026 Percentages",
question: "A jacket is reduced by 20% and then by a further 15%. Its final price is £68. What was its original price?",
options: ["£115","£110","£95","£100","£105"],
answer: 3,
solution: "After the first reduction, 80% remains. After the second, 85% of 80% remains, which is 68%. If 68% is £68, then 100% is £100."
},

{
topic: "Ratio \u0026 Proportion",
question: "The ratio of boys to girls is 5:7. After 8 boys join, the ratio becomes 7:7. How many pupils were originally present?",
options: ["42","36","54","48","56"],
answer: 3,
solution: "The increase of 2 ratio parts represents 8 boys. Each part is 4. Originally there were 12 parts, giving 12 × 4 = 48."
},

{
topic: "Money",
question: "A trader buys 40 items for £6.25 each. He sells 30 for £9 each and the remaining items for £5 each. What is his total profit?",
options: ["£75","£60","£80","£50","£70"],
answer: 4,
solution: "The total cost is £250. Sales produce £270 plus £50, making £320. Subtract £250 to get a profit of £70."
},

{
topic: "Time \u0026 Measurement",
question: "A car travels 120 km at 60 km/h and another 180 km at 90 km/h. What is its average speed for the entire journey?",
options: ["72 km/h","70 km/h","80 km/h","78 km/h","75 km/h"],
answer: 4,
solution: "The first journey takes 2 hours and the second takes 2 hours. Divide the total distance of 300 km by 4 hours to get 75 km/h."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangular garden measures 24 m by 18 m. A path 2 m wide runs around the inside edge. What is the area of the path?",
options: ["152 m²","156 m²","168 m²","144 m²","160 m²"],
answer: 0,
solution: "The garden area is 432 m². The inner rectangle measures 20 m by 14 m, giving 280 m². Subtract 280 from 432 to get 152 m²."
},

{
topic: "Algebra \u0026 Sequences",
question: "If 3(x + 7) = 2x + 39, what is x?",
options: ["21","18","24","12","15"],
answer: 1,
solution: "Expand the brackets to give 3x + 21 = 2x + 39. Subtract 2x and then 21 from both sides to get x = 18."
},

{
topic: "Problem Solving",
question: "A school has 600 pupils. Three fifths are girls. A quarter of the girls and a third of the boys attend an after-school club. How many pupils attend?",
options: ["150","170","190","180","160"],
answer: 1,
solution: "There are 360 girls and 240 boys. A quarter of 360 is 90 and a third of 240 is 80. Add these to get 170."
},

{
topic: "Numbers \u0026 Place Value",
question: "A four-digit number has a thousands digit of 4. Its hundreds digit is twice its tens digit. Its units digit is 3 less than its hundreds digit. The digits total 16. What is the number?",
options: ["4,632","4,633","4,623","4,533","4,642"],
answer: 1,
solution: "The tens digit is 3, making the hundreds digit 6 and the units digit 3. Check that 4 + 6 + 3 + 3 = 16."
},

{
topic: "Arithmetic",
question: "Calculate 2,025 ÷ 45 + 36 × 18 − 129.",
options: ["544","554","574","564","584"],
answer: 3,
solution: "2,025 ÷ 45 = 45. Multiply 36 by 18 to get 648. Add 45 and subtract 129 to get 564."
},

{
topic: "Fractions",
question: "Ibrahim spends 1/3 of his money on a game and 3/8 of the remaining money on a book. He has £25 left. How much did he start with?",
options: ["£60","£64","£72","£48","£54"],
answer: 0,
solution: "After buying the game, 2/3 remains. After buying the book, 5/8 of that remains. This is 5/12 of the original. Divide £25 by 5 and multiply by 12 to get £60."
},

{
topic: "Decimals \u0026 Percentages",
question: "A school increases its pupil numbers by 25% one year and by 20% the following year. What is the overall percentage increase?",
options: ["40%","48%","50%","55%","45%"],
answer: 2,
solution: "Start with 100 pupils. A 25% increase gives 125. A further 20% adds 25, giving 150. The overall increase is 50%."
},

{
topic: "Ratio \u0026 Proportion",
question: "A:B = 3:5 and B:C = 10:7. If A, B and C total 138, what is C?",
options: ["36","48","42","60","54"],
answer: 2,
solution: "Double the first ratio to get 6:10. The combined ratio is 6:10:7, totalling 23 parts. Divide 138 by 23 to get 6. Multiply 7 by 6 to get 42."
},

{
topic: "Money",
question: "A shop sells a television for £432 after applying a 10% discount. The shop originally bought it for £360. What is the normal selling price before the discount?",
options: ["£462","£500","£480","£486","£475"],
answer: 2,
solution: "The discounted price represents 90%. Divide £432 by 9 to find 10%, which is £48. Multiply by 10 to get £480. The original purchase cost is unnecessary."
},

{
topic: "Time \u0026 Measurement",
question: "Three alarms sound together at 09:00. They repeat every 12, 15 and 20 minutes. How many times will all three sound together from 09:00 to 14:00, including both endpoints?",
options: ["4","8","5","7","6"],
answer: 4,
solution: "The lowest common multiple is 60 minutes. They sound together at 09:00, 10:00, 11:00, 12:00, 13:00 and 14:00."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangle has an area of 180 cm². Its length is 3 cm greater than its width. What is its perimeter?",
options: ["56 cm","54 cm","50 cm","60 cm","48 cm"],
answer: 1,
solution: "Find two factors of 180 differing by 3. They are 12 and 15. The perimeter is 2 × (12 + 15) = 54 cm."
},

{
topic: "Algebra \u0026 Sequences",
question: "Find the next number in the sequence: 3, 7, 15, 31, 63, ___",
options: ["129","127","126","128","125"],
answer: 1,
solution: "Each number is doubled and then increased by 1. Multiply 63 by 2 to get 126 and add 1 to get 127."
},

{
topic: "Problem Solving",
question: "A cinema sells 250 tickets. Adult tickets cost £9 and child tickets cost £5. The total revenue is £1,730. How many child tickets were sold?",
options: ["130","120","110","150","140"],
answer: 0,
solution: "If all tickets were for children, revenue would be £1,250. The extra £480 represents adult tickets costing £4 more. There are 120 adults, leaving 130 children."
},

{
topic: "Numbers \u0026 Place Value",
question: "What is the smallest positive whole number that is a multiple of 18, 24 and 30?",
options: ["180","240","360","300","720"],
answer: 2,
solution: "The lowest common multiple of 18 and 24 is 72. The first multiple of 72 divisible by 30 is 360."
},

{
topic: "Arithmetic",
question: "Calculate 1,001 × 99 − 999 × 98.",
options: ["1,197","1,297","999","1,199","1,099"],
answer: 0,
solution: "Write 1,001 as 999 + 2. The calculation becomes 999 × (99 − 98) + 2 × 99. This gives 999 + 198 = 1,197."
},

{
topic: "Fractions",
question: "A cake is cut into identical slices. After 1/4 of the slices are eaten and another 1/3 of the original slices are given away, 15 slices remain. How many slices were there originally?",
options: ["48","40","30","32","36"],
answer: 4,
solution: "One quarter plus one third equals 7/12. Therefore, 5/12 remains. If 5 parts equal 15 slices, one part equals 3. Multiply by 12 to get 36."
},

{
topic: "Decimals \u0026 Percentages",
question: "The price of an item falls from £320 to £272. By what percentage must the reduced price increase to return to £320? Give your answer to one decimal place.",
options: ["17.6%","15.0%","20.0%","16.5%","18.0%"],
answer: 0,
solution: "The required increase is £48. Divide 48 by 272 and multiply by 100 to get approximately 17.647%. Round to one decimal place to get 17.6%."
},

{
topic: "Ratio \u0026 Proportion",
question: "Eight workers can complete a job in 15 days. Assuming equal working rates, how many days would 12 workers need?",
options: ["9 days","22.5 days","8 days","10 days","12 days"],
answer: 3,
solution: "The job requires 8 × 15 = 120 worker-days. Divide 120 by 12 workers to get 10 days."
},

{
topic: "Money",
question: "Sophia and Amelia share £210. Sophia receives 40% more than Amelia. How much does Sophia receive?",
options: ["£147","£115","£122.50","£126","£105"],
answer: 2,
solution: "Amelia receives 100 parts and Sophia receives 140 parts. Together they have 240 parts. Calculate £210 × 140 ÷ 240 to get £122.50."
},

{
topic: "Time \u0026 Measurement",
question: "A clock loses 4 minutes every 3 hours. It is correct at 06:00 on Monday. What time will it display at 06:00 on Tuesday?",
options: ["05:44","05:24","05:28","05:32","05:36"],
answer: 2,
solution: "There are 8 periods of 3 hours in 24 hours. The clock loses 8 × 4 = 32 minutes. Subtract 32 minutes from 06:00 to get 05:28."
},

{
topic: "Shape \u0026 Geometry",
question: "A cube is painted on all six faces and cut into 27 identical smaller cubes. How many small cubes have exactly two painted faces?",
options: ["18","8","6","12","24"],
answer: 3,
solution: "A 3 by 3 by 3 cube has one middle cube on each edge. These edge cubes have exactly two painted faces. A cube has 12 edges, giving 12 such cubes."
},

{
topic: "Algebra \u0026 Sequences",
question: "Five consecutive whole numbers total 235. What is the product of the smallest and largest numbers?",
options: ["2,255","2,160","2,205","2,115","2,209"],
answer: 2,
solution: "Divide 235 by 5 to find the middle number, 47. The smallest is 45 and the largest is 49. Multiply 45 by 49 to get 2,205."
},

{
topic: "Problem Solving",
question: "A group of friends shares a restaurant bill of £180 equally. If 3 more friends had joined and shared the same bill, each person would have paid £5 less. How many friends were originally present?",
options: ["6","10","12","9","8"],
answer: 3,
solution: "With 9 friends, each pays £20. With 12 friends, each pays £15. This is £5 less, so the original group contained 9 friends."
},

{
topic: "Numbers \u0026 Place Value",
question: "A number rounds to 8,000 to the nearest thousand and 8,400 to the nearest hundred. What is the greatest possible whole number?",
options: ["8,449","8,499","8,549","8,400","8,450"],
answer: 0,
solution: "Numbers rounding to 8,400 to the nearest hundred range from 8,350 to 8,449. All also round to 8,000 to the nearest thousand. The greatest is 8,449."
},

{
topic: "Arithmetic",
question: "Calculate 49 × 51 + 39 × 41.",
options: ["4,100","4,000","3,998","4,098","4,198"],
answer: 3,
solution: "49 × 51 is one less than 50 squared, giving 2,499. Similarly, 39 × 41 is 1,599. Add them together to get 4,098."
},

{
topic: "Fractions",
question: "A container is 7/10 full. After 18 litres are removed, it becomes 2/5 full. How many litres were originally in the container?",
options: ["60 litres","48 litres","36 litres","54 litres","42 litres"],
answer: 4,
solution: "The decrease is 7/10 − 4/10 = 3/10. If 3/10 equals 18 litres, the capacity is 60 litres. Originally it held 7/10 of 60, which is 42 litres."
},

{
topic: "Decimals \u0026 Percentages",
question: "A test has 120 questions. Ibrahim answers 85% correctly. He then corrects half of his mistakes. What percentage of questions are now correct?",
options: ["92.5%","90%","93%","95%","87.5%"],
answer: 0,
solution: "Initially, 15% are incorrect. Correcting half of these adds 7.5 percentage points to 85%, giving 92.5%."
},

{
topic: "Ratio \u0026 Proportion",
question: "The ratio of red to blue marbles is 7:5. After 12 red marbles are removed, the ratio becomes 5:5. How many marbles remain altogether?",
options: ["66","54","48","60","72"],
answer: 3,
solution: "The decrease of 2 ratio parts represents 12 marbles. Each part equals 6. The new ratio totals 10 parts, so 10 × 6 = 60."
},

{
topic: "Money",
question: "A shopkeeper marks up the cost of an item by 50% and then offers a 20% discount on the marked price. What percentage profit is made on the original cost?",
options: ["10%","20%","25%","15%","30%"],
answer: 1,
solution: "Assume the item costs £100. A 50% mark-up gives £150. A 20% discount removes £30, leaving £120. The profit is £20, which is 20% of the original cost."
},

{
topic: "Time \u0026 Measurement",
question: "A train travelling at 72 km/h passes a stationary observer in 15 seconds. How long is the train?",
options: ["450 m","300 m","360 m","240 m","180 m"],
answer: 1,
solution: "Convert 72 km/h into metres per second by dividing by 3.6 to get 20 m/s. Multiply 20 by 15 seconds to get 300 metres."
},

{
topic: "Shape \u0026 Geometry",
question: "The angles inside a quadrilateral are in the ratio 2:3:4:6. What is the largest angle?",
options: ["144°","135°","150°","160°","120°"],
answer: 0,
solution: "The interior angles of a quadrilateral total 360°. There are 15 parts, so each part is 24°. Multiply 24° by 6 to get 144°."
},

{
topic: "Algebra \u0026 Sequences",
question: "If 2a + 3b = 31 and b = 5, what is the value of 4a − b?",
options: ["27","23","25","32","21"],
answer: 0,
solution: "Substitute 5 for b. Then 2a + 15 = 31, so a = 8. Calculate 4 × 8 − 5 to get 27."
},

{
topic: "Problem Solving",
question: "A box contains only 20p and 50p coins. There are 46 coins worth £15.20 altogether. How many 50p coins are there?",
options: ["22","16","26","18","20"],
answer: 4,
solution: "If all 46 coins were 20p, their value would be £9.20. The extra £6 comes from coins worth 30p more. Divide 600p by 30p to get 20."
},

{
topic: "Numbers \u0026 Place Value",
question: "How many whole numbers between 1 and 100 inclusive are divisible by either 4 or 6 or both?",
options: ["33","32","35","41","30"],
answer: 0,
solution: "There are 25 multiples of 4 and 16 multiples of 6. Eight multiples of 12 are counted twice. Calculate 25 + 16 − 8 = 33."
},

{
topic: "Arithmetic",
question: "Calculate 3,456 ÷ 24 + 125 × 16 − 789.",
options: ["1,345","1,355","1,255","1,455","1,365"],
answer: 1,
solution: "Divide 3,456 by 24 to get 144. Multiply 125 by 16 to get 2,000. Add these and subtract 789 to get 1,355."
},

{
topic: "Fractions",
question: "A pupil completes 2/7 of a project on Monday and 1/3 of the remaining work on Tuesday. What fraction of the original project remains?",
options: ["13/21","10/21","9/21","8/21","11/21"],
answer: 1,
solution: "After Monday, 5/7 remains. On Tuesday, the pupil leaves 2/3 of this amount unfinished. Multiply 5/7 by 2/3 to get 10/21."
},

{
topic: "Decimals \u0026 Percentages",
question: "A population decreases by 20%. What percentage increase is needed to restore it to its original size?",
options: ["30%","15%","25%","22.5%","20%"],
answer: 2,
solution: "Start with 100 people. A 20% decrease leaves 80. An increase of 20 from 80 is 20 ÷ 80 × 100 = 25%."
},

{
topic: "Ratio \u0026 Proportion",
question: "A bag contains red, blue and yellow counters in the ratio 4:7:9. After 15 yellow counters are removed, the number of yellow counters equals the number of red counters. How many counters were originally in the bag?",
options: ["90","50","60","75","45"],
answer: 2,
solution: "The difference between yellow and red is 5 parts. These equal 15 counters, so each part is 3. The original ratio totals 20 parts, giving 60 counters."
},

{
topic: "Money",
question: "A family spends 40% of its holiday budget on flights, 35% on accommodation and half of the remaining money on food. It has £225 left. What was the original budget?",
options: ["£1,750","£1,600","£1,500","£2,000","£1,800"],
answer: 4,
solution: "Flights and accommodation use 75%, leaving 25%. Half of this remains after food, which is 12.5% or one eighth. Multiply £225 by 8 to get £1,800."
},

{
topic: "Time \u0026 Measurement",
question: "A cyclist travels 18 km at 12 km/h, rests for 30 minutes and then travels 30 km at 20 km/h. What is the average speed including the rest? Give your answer to one decimal place.",
options: ["16.0 km/h","12.5 km/h","13.7 km/h","15.0 km/h","14.0 km/h"],
answer: 2,
solution: "The first journey takes 1.5 hours and the second takes 1.5 hours. Including the rest gives 3.5 hours. Divide 48 km by 3.5 to get approximately 13.7 km/h."
},

{
topic: "Shape \u0026 Geometry",
question: "A rectangular sheet measures 30 cm by 20 cm. A square measuring 4 cm by 4 cm is cut from each corner. The sides are folded up to form an open box. What is its volume?",
options: ["960 cm³","1,056 cm³","1,536 cm³","1,120 cm³","1,248 cm³"],
answer: 1,
solution: "The new length is 30 − 8 = 22 cm. The width is 20 − 8 = 12 cm. The height is 4 cm. Multiply 22 × 12 × 4 to get 1,056 cm³."
},

{
topic: "Algebra \u0026 Sequences",
question: "The first five terms of a sequence are 5, 11, 19, 29 and 41. The differences continue increasing by 2. What is the eighth term?",
options: ["71","91","81","89","87"],
answer: 3,
solution: "The differences are 6, 8, 10 and 12. Continue by adding 14, 16 and 18. This gives 55, 71 and finally 89."
},

{
topic: "Problem Solving",
question: "A school hires coaches costing £360 each. Each coach holds 48 passengers. There are 215 pupils and 17 teachers. The total coach cost is shared equally among the pupils only. How much must each pupil pay, rounded up to the nearest penny?",
options: ["£8.37","£8.00","£9.00","£8.38","£7.76"],
answer: 3,
solution: "There are 232 passengers, requiring 5 coaches. The total cost is £1,800. Divide £1,800 by 215 to get approximately £8.3721. Round up to £8.38 so the full cost is covered."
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







