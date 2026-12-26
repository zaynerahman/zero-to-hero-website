// ZERO TO HERO JUNIORS
// 11 PLUS ENGLISH
// READING COMPREHENSION TEST 01
// THE SECRET OF THE SILVER KEY

const questions = [

{
topic: "Information Retrieval",
question: "Where was Grandma\u0027s house situated?",
options: ["Next to a large river","At the end of a narrow country lane","At the top of a mountain","Beside a busy railway station","In the centre of a village"],
answer: 1,
solution: "Paragraph 2 directly states that the house stood at the end of a narrow country lane. This is a retrieval question because the answer is explicitly provided."
},

{
topic: "Information Retrieval",
question: "When was Amelia helping her grandmother clear the attic?",
options: ["The last Friday of the school term","The first Sunday of the winter holidays","The first Saturday of the summer holidays","The second Saturday of the summer holidays","The final day of the summer holidays"],
answer: 2,
solution: "Paragraph 3 tells us that Amelia was helping her grandmother on the first Saturday of the summer holidays."
},

{
topic: "Information Retrieval",
question: "What colour was the blanket covering the wooden chest?",
options: ["Dark blue","Faded green","Deep purple","Pale silver","Bright yellow"],
answer: 1,
solution: "Paragraph 5 describes a small wooden chest beneath a faded green blanket. The colour provides a specific detail that can be retrieved directly."
},

{
topic: "Information Retrieval",
question: "What time was displayed on the stopped grandfather clock?",
options: ["4:40","5:20","3:20","4:15","4:20"],
answer: 4,
solution: "Paragraph 9 states that the golden hands had stopped at twenty minutes past four. This is written numerically as 4:20."
},

{
topic: "Information Retrieval",
question: "Which two objects were found inside the wooden chest?",
options: ["A golden ring and a notebook","A compass and handwritten letters","A watering can and a wooden box","A pocket watch and a map","A silver key and a photograph frame"],
answer: 1,
solution: "Paragraph 14 lists photographs, handwritten letters, a compass and an unfinished wooden sailing ship. The silver key was found inside the clock instead."
},

{
topic: "Vocabulary",
question: "What does the word enormous mean in paragraph 2?",
options: ["Almost invisible","Very dangerous","Extremely large","Unusually narrow","Extremely old"],
answer: 2,
solution: "The author describes enormous oak trees with branches reaching towards upstairs windows. Enormous means extremely large."
},

{
topic: "Vocabulary",
question: "Which word or phrase is closest in meaning to identical in paragraph 10?",
options: ["Completely different","Exactly the same","Unusually valuable","Almost forgotten","Slightly damaged"],
answer: 1,
solution: "The moon on the clock matches the moon on the chest. Identical means exactly the same."
},

{
topic: "Vocabulary",
question: "What does the word delicate suggest about the silver key in paragraph 11?",
options: ["It was made of gold","It was fine and needed careful handling","It was impossible to use","It was extremely heavy","It was covered in dirt"],
answer: 1,
solution: "Delicate describes something fine or easily damaged. It suggests that the key should be handled carefully."
},

{
topic: "Vocabulary",
question: "What does effortlessly mean in paragraph 14?",
options: ["With considerable force","Without difficulty","Very noisily","After several attempts","With great uncertainty"],
answer: 1,
solution: "The key turned effortlessly in the lock. This means it turned easily without requiring much effort."
},

{
topic: "Inference and Deduction",
question: "Why did Grandma probably stop smiling when Amelia discovered the chest?",
options: ["She knew the chest contained dangerous objects","She had forgotten Amelia\u0027s name","She was angry that Amelia had entered the attic","It reminded her of emotional memories involving her husband","She wanted to sell the chest immediately"],
answer: 3,
solution: "Grandma becomes still and stops smiling when she sees the chest. Her later reaction to the sailing ship suggests that the chest brings back emotional memories."
},

{
topic: "Inference and Deduction",
question: "Why did Amelia suspect that the grandfather clock was connected to the chest?",
options: ["The chest contained a drawing of the clock","Both objects were made entirely from silver","Her grandmother told her to search the clock","The clock was hidden beneath the blanket","Both objects displayed an identical silver moon"],
answer: 4,
solution: "The matching silver moons provide a connection between the two objects. Amelia notices this detail before pressing the moon on the clock."
},

{
topic: "Inference and Deduction",
question: "Which detail best suggests that Amelia was excited when she discovered the key?",
options: ["The hallway remained cool and shadowy","The attic contained forgotten furniture","The clock had stopped at twenty minutes past four","The staircase groaned whenever somebody climbed it","Her heart was a drum beating wildly inside her chest"],
answer: 4,
solution: "The description of Amelia\u0027s rapidly beating heart suggests excitement and anticipation. The other details describe her surroundings."
},

{
topic: "Inference and Deduction",
question: "Why did Grandma\u0027s eyes fill with tears when she saw the model ship?",
options: ["She was disappointed that the ship was made of wood","She believed Amelia had damaged the ship","She wanted to throw the model away","She was frightened of sailing","It reminded her of an unfinished project she had shared with her husband"],
answer: 4,
solution: "Paragraph 16 reveals that Grandma and her husband had been building the ship together. Seeing it brings back memories of their shared experience."
},

{
topic: "Inference and Deduction",
question: "What does Amelia\u0027s suggestion that they still have six weeks reveal about her character?",
options: ["She is disappointed with the discovery","She is determined to sell the ship","She is impatient and wants to leave","She is afraid of the attic","She is thoughtful and wants to help her grandmother"],
answer: 4,
solution: "Amelia understands the importance of the ship and suggests that they finish it together during the holidays. This demonstrates kindness and consideration."
},

{
topic: "Language Techniques",
question: "Which language technique is used in the phrase like long, crooked fingers?",
options: ["Onomatopoeia","Hyperbole","Rhetorical question","Simile","Metaphor"],
answer: 3,
solution: "A simile compares two things using words such as like or as. The author compares the branches of the oak trees to long, crooked fingers."
},

{
topic: "Language Techniques",
question: "Which language technique is used in the sentence Her heart was a drum beating wildly inside her chest?",
options: ["Simile","Rhetorical question","Alliteration","Rhyme","Metaphor"],
answer: 4,
solution: "The author directly describes Amelia\u0027s heart as a drum. This metaphor helps the reader imagine the strength and speed of her heartbeat."
},

{
topic: "Language Techniques",
question: "Why does the author use the word Click in paragraph 11?",
options: ["To suggest that the house was completely silent","To show that Amelia was speaking","To explain why the clock had stopped","To describe the colour of the key","To imitate the sound of the compartment opening"],
answer: 4,
solution: "Click is an example of onomatopoeia. It imitates a sound and helps the reader experience the moment when the hidden compartment opens."
},

{
topic: "Interpretation and Reasoning",
question: "What does the message about the greatest treasures suggest?",
options: ["Every treasure chest contains valuable jewellery","Secrets should never be shared with family members","Money should always be hidden securely","Old furniture is worth more than photographs","Shared memories can be more valuable than expensive possessions"],
answer: 4,
solution: "The chest contains personal objects connected to family experiences. The message encourages the reader to value memories and relationships."
},

{
topic: "Interpretation and Reasoning",
question: "How does the atmosphere change from the beginning to the end of the story?",
options: ["From peaceful and relaxed to angry","From humorous and playful to dangerous","From cheerful and exciting to frightening","From mysterious and unsettling to warm and hopeful","From hopeful and friendly to lonely and miserable"],
answer: 3,
solution: "The opening describes strange noises, shadows and mysterious surroundings. The ending includes laughter, golden sunlight and the opportunity to create new memories."
},

{
topic: "Interpretation and Reasoning",
question: "Which statement best describes the main message of the story?",
options: ["The most important treasures are expensive objects","Old clocks should always be repaired","Family memories and spending time together are precious","Children should never explore old houses","Every mystery should remain unsolved"],
answer: 2,
solution: "Amelia discovers that the real value of the chest lies in its family memories. Her offer to finish the ship with Grandma reinforces the importance of spending time together."
}

];

// INTERACTIVE TEST ENGINE

const get = id => document.getElementById(id);

const totalQuestions = questions.length;
const timeLimit = 30 * 60;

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

    if (questions.length === 0) {

        alert("Questions are being prepared.");
        return;

    }

    const storyPanel = document.getElementById("reading-story");

    if (storyPanel) {
        storyPanel.scrollTop = 0;
    }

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
            "⏱️ Time Remaining: " + formatTime(remainingTime);

        if (remainingTime <= 300) {

            get("timer").classList.add("warning");

        }

        if (remainingTime <= 0) {

            finishTest(true);

        }

    } else {

        get("timer").textContent =
            "⏱️ Time Taken: " + formatTime(elapsedSeconds);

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

        badge = "👑 Ultimate English Hero";

        message =
            "Incredible! You answered every question correctly!";

    } else if (percentage >= 90) {

        badge = "🏆 English Superhero";

        message =
            "Outstanding work! You have demonstrated excellent reading comprehension skills.";

    } else if (percentage >= 80) {

        badge = "🥇 Gold English Hero";

        message =
            "Excellent work! You are building very strong reading comprehension skills.";

    } else if (percentage >= 70) {

        badge = "🥈 Silver English Hero";

        message =
            "Great effort! Keep practising to reach your next English achievement.";

    } else if (percentage >= 60) {

        badge = "🥉 Bronze English Hero";

        message =
            "Well done! Review your mistakes and keep improving.";

    } else if (percentage >= 40) {

        badge = "⭐ Rising English Hero";

        message =
            "You are making progress. Practise your weaker reading skills and try again.";

    } else {

        badge = "🌱 English Hero in Training";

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
                You achieved at least 80% in every reading skill.
                You are ready to try a more challenging
                practice paper.
            </p>

        `;

    } else {

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🎯 Focus on these reading skills next";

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
            "Review the worked solutions below, then practise these reading skills before trying the paper again.";

        container.appendChild(advice);

    }

    if (strongest.length > 0) {

        const heading =
            document.createElement("h3");

        heading.textContent =
            "🌟 Reading skills you completed perfectly";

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
                <strong>Reading Skill:</strong>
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

                <strong>💡 Answer Explanation</strong>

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


