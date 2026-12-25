// ZERO TO HERO JUNIORS
// LEARNING LEVEL PROGRESS TRACKING SYSTEM

document.addEventListener("DOMContentLoaded", () => {

    const level = document.body.dataset.level;

    if (!level) return;

    const storageKey = "zth-maths-progress-v1-" + level;

    const checkboxes = Array.from(
        document.querySelectorAll(
            'input[type="checkbox"][data-progress]'
        )
    );

    const progressFill =
        document.getElementById("progress-fill");

    const progressPercentage =
        document.getElementById("progress-percentage");

    const progressText =
        document.getElementById("progress-text");

    const progressMessage =
        document.getElementById("progress-message");

    const achievement =
        document.getElementById("level-achievement");

    const achievementTitle =
        document.getElementById("achievement-title");

    const achievementMessage =
        document.getElementById("achievement-message");

    const achievementIcon =
        document.getElementById("achievement-icon");

    const resetButton =
        document.getElementById("reset-progress");

    const storageNote =
        document.getElementById("storage-note");

    const completedCount =
        document.getElementById("completed-count");

    const remainingCount =
        document.getElementById("remaining-count");


    // ==========================================
    // LEVEL ACHIEVEMENTS
    // ==========================================

    const achievements = {

        foundation: {

            icon: "🥉",

            title: "Foundation Maths Hero!",

            message:
                "Fantastic work! You have completed every Foundation activity. You are ready to explore the Developing level."

        },

        developing: {

            icon: "🥈",

            title: "Developing Maths Hero!",

            message:
                "Excellent progress! You have completed every Developing activity. Your next challenge is the Advanced level."

        },

        advanced: {

            icon: "🥇",

            title: "Advanced Maths Hero!",

            message:
                "Outstanding achievement! You have completed every Advanced activity. It is time to explore Exam Ready."

        },

        "exam-ready": {

            icon: "🏆",

            title: "Ultimate Maths Hero!",

            message:
                "Congratulations! You have completed every Exam Ready activity. Keep practising and reviewing your results to build confidence."

        }

    };


    // ==========================================
    // STORAGE AVAILABILITY
    // ==========================================

    let storageAvailable = true;

    function showStorageWarning() {

        storageAvailable = false;

        if (storageNote) {

            storageNote.textContent =
                "Your browser cannot save progress. You can still complete activities, but progress may be lost when you leave.";

            storageNote.style.color = "#a12e2e";

        }

    }


    // ==========================================
    // SAVE LEARNING PROGRESS
    // ==========================================

    function saveProgress() {

        const savedProgress = {};

        checkboxes.forEach(checkbox => {

            const activity = checkbox.dataset.progress;

            savedProgress[activity] = checkbox.checked;

        });

        try {

            localStorage.setItem(
                storageKey,
                JSON.stringify(savedProgress)
            );

            storageAvailable = true;

            if (storageNote) {

                storageNote.textContent =
                    "Your progress is saved automatically on this browser and device.";

                storageNote.style.color = "";

            }

        } catch (error) {

            showStorageWarning();

        }

    }


    // ==========================================
    // LOAD SAVED PROGRESS
    // ==========================================

    function loadProgress() {

        try {

            const savedData =
                localStorage.getItem(storageKey);

            if (!savedData) return;

            const savedProgress =
                JSON.parse(savedData);

            checkboxes.forEach(checkbox => {

                const activity =
                    checkbox.dataset.progress;

                checkbox.checked =
                    savedProgress[activity] === true;

            });

        } catch (error) {

            showStorageWarning();

        }

    }


    // ==========================================
    // UPDATE COMPLETED CARD STYLING
    // ==========================================

    function updateCardStyles() {

        const cards =
            document.querySelectorAll(".learning-card");

        cards.forEach(card => {

            const activities = Array.from(
                card.querySelectorAll(
                    'input[type="checkbox"][data-progress]'
                )
            );

            const complete =
                activities.length > 0 &&
                activities.every(item => item.checked);

            card.classList.toggle(
                "completed",
                complete
            );

        });

    }


    // ==========================================
    // MOTIVATIONAL MESSAGES
    // ==========================================

    function getMotivation(percentage) {

        if (percentage === 100) {

            return "🏆 Amazing! You have completed this learning level!";

        }

        if (percentage >= 90) {

            return "🌟 Almost there! Just a little more to complete your challenge.";

        }

        if (percentage >= 75) {

            return "🚀 Fantastic progress! Your Maths Hero powers are growing.";

        }

        if (percentage >= 50) {

            return "💪 You are halfway there or further. Keep going!";

        }

        if (percentage >= 25) {

            return "⭐ Great work! Every completed activity builds your confidence.";

        }

        if (percentage > 0) {

            return "👏 Well done for getting started! Keep building your skills.";

        }

        return "🎯 Your Maths Hero journey starts here. Complete your first activity!";

    }


    // ==========================================
    // DISPLAY ACHIEVEMENT BADGE
    // ==========================================

    function updateAchievement(isComplete) {

        if (!achievement) return;

        if (!isComplete) {

            achievement.classList.add("hidden");

            return;

        }

        const badge = achievements[level];

        if (!badge) return;

        achievement.classList.remove("hidden");

        if (achievementTitle) {

            achievementTitle.textContent =
                badge.title;

        }

        if (achievementMessage) {

            achievementMessage.textContent =
                badge.message;

        }

        if (achievementIcon) {

            achievementIcon.textContent =
                badge.icon;

        }

    }


    // ==========================================
    // UPDATE PROGRESS BAR
    // ==========================================

    function updateProgress() {

        const total = checkboxes.length;

        const completed = checkboxes.filter(
            checkbox => checkbox.checked
        ).length;

        const remaining = total - completed;

        const percentage = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        if (progressFill) {

            progressFill.style.width =
                percentage + "%";

            progressFill.setAttribute(
                "aria-valuenow",
                percentage
            );

        }

        if (progressPercentage) {

            progressPercentage.textContent =
                percentage + "%";

        }

        if (progressText) {

            progressText.textContent =
                `${completed} of ${total} activities completed`;

        }

        if (completedCount) {

            completedCount.textContent =
                completed;

        }

        if (remainingCount) {

            remainingCount.textContent =
                remaining;

        }

        if (progressMessage) {

            progressMessage.textContent =
                getMotivation(percentage);

        }

        updateCardStyles();

        updateAchievement(
            total > 0 && completed === total
        );

    }


    // ==========================================
    // CHECKBOX INTERACTION
    // ==========================================

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener("change", () => {

            saveProgress();

            updateProgress();

        });

    });


    // ==========================================
    // RESET LEARNING PROGRESS
    // ==========================================

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            const confirmed = window.confirm(
                "Are you sure you want to reset your progress for this learning level? Your other levels will not be affected."
            );

            if (!confirmed) return;

            checkboxes.forEach(checkbox => {

                checkbox.checked = false;

            });

            try {

                localStorage.removeItem(storageKey);

            } catch (error) {

                showStorageWarning();

            }

            updateProgress();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==========================================
    // SYNCHRONISE OPEN BROWSER TABS
    // ==========================================

    window.addEventListener("storage", event => {

        if (
            event.key !== storageKey &&
            event.key !== null
        ) return;

        checkboxes.forEach(checkbox => {

            checkbox.checked = false;

        });

        loadProgress();

        updateProgress();

    });


    // ==========================================
    // INITIALISE PAGE
    // ==========================================

    loadProgress();

    updateProgress();

});
