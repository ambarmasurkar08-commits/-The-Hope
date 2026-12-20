
// ========================================
// THE HOPE — DAILY CHECK-IN
// Wellness Score Calculator
// Frontend-only implementation
// ========================================

const checkinForm = document.getElementById("checkin-form");
const resultsSection = document.getElementById("results");
const editButton = document.getElementById("edit-checkin");

// Result elements
const wellnessScore = document.getElementById("wellness-score");
const scoreProgress = document.getElementById("score-progress");
const scoreTitle = document.getElementById("score-title");
const scoreDescription = document.getElementById("score-description");

const resultMood = document.getElementById("result-mood");
const resultStress = document.getElementById("result-stress");
const resultSleep = document.getElementById("result-sleep");


// ========================================
// GET SELECTED RADIO BUTTON VALUE
// ========================================

function getSelectedValue(name) {
    const selected = document.querySelector(
        `input[name="${name}"]:checked`
    );

    return selected ? selected.value : "";
}


// ========================================
// CALCULATE WELLNESS SCORE
// Maximum score: 100
//
// Mood:   40 points
// Stress: 30 points
// Sleep:  30 points
// ========================================

function calculateWellnessScore(data) {

    // Mood score: maximum 40
    const moodScores = {
        great: 40,
        good: 32,
        okay: 24,
        low: 12,
        difficult: 4
    };

    const moodScore = moodScores[data.mood] ?? 0;


    // Stress score: maximum 30
    // Lower stress = higher score
    const stressScore = Math.max(
        0,
        30 - ((data.stress - 1) * 7.5)
    );


    // Sleep score: maximum 30
    const sleepScores = {
        good: 30,
        average: 20,
        poor: 8
    };

    const sleepScore = sleepScores[data.sleep] ?? 0;


    // Final score out of 100
    const totalScore = Math.round(
        moodScore + stressScore + sleepScore
    );

    return totalScore;
}


// ========================================
// GET SCORE INTERPRETATION
// ========================================

function getScoreInterpretation(score) {

    if (score >= 80) {
        return {
            title: "You're having a relatively positive day 🌿",
            description:
                "Your answers suggest that your mood, stress, and sleep are relatively positive today. Keep making space for the habits that help you feel good."
        };
    }

    if (score >= 60) {
        return {
            title: "You're finding your balance 🌱",
            description:
                "Your answers suggest a mixed but relatively balanced day. Notice what is working for you and give yourself time for rest and the things you enjoy."
        };
    }

    if (score >= 40) {
        return {
            title: "Take a moment for yourself 🌷",
            description:
                "Your answers suggest that today may have some challenges. Try choosing one manageable task, taking a quiet break, or talking to someone you trust."
        };
    }

    return {
        title: "Be gentle with yourself today 💚",
        description:
            "Your answers suggest that today may feel difficult. You do not need to solve everything at once. Consider taking a small break or reaching out to someone you trust for support."
    };
}


// ========================================
// DISPLAY WELLNESS SCORE
// ========================================

function displayWellnessResult(data, score) {

    const interpretation = getScoreInterpretation(score);

    // Score
    wellnessScore.textContent = score;

    // Progress bar
    scoreProgress.style.width = `${score}%`;

    // Interpretation
    scoreTitle.textContent = interpretation.title;
    scoreDescription.textContent = interpretation.description;

    // Answer summary
    resultMood.textContent =
        data.mood.charAt(0).toUpperCase() + data.mood.slice(1);

    resultStress.textContent =
        `${data.stress} / 5`;

    const sleepLabels = {
        good: "Slept well",
        average: "It was okay",
        poor: "Didn't rest well"
    };

    resultSleep.textContent = sleepLabels[data.sleep] || data.sleep;

    // Reveal result section
    resultsSection.classList.remove("hidden");

    // Animate the progress bar from zero
    scoreProgress.style.width = "0%";

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            scoreProgress.style.width = `${score}%`;
        });
    });

    // Scroll to the result
    resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ========================================
// FORM SUBMISSION
// ========================================

checkinForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Read submitted answers
    const data = {
        mood: getSelectedValue("mood"),
        stress: Number(getSelectedValue("stress")),
        sleep: getSelectedValue("sleep"),

        feelings: Array.from(
            document.querySelectorAll(
                'input[name="feelings"]:checked'
            )
        ).map(input => input.value),

        note: document.getElementById("note").value.trim()
    };


    // Safety check for required answers
    if (
        !data.mood ||
        !data.stress ||
        !data.sleep
    ) {
        checkinForm.reportValidity();
        return;
    }


    // Calculate score
    const score = calculateWellnessScore(data);


    // The Hope 2.0: save to mood history so the
    // dashboard can show charts, streaks, and trends.
    if (window.HopeAuth) {
        HopeAuth.saveCheckIn({
            date: new Date().toISOString(),
            mood: data.mood,
            stress: data.stress,
            sleep: data.sleep,
            feelings: data.feelings,
            note: data.note,
            score
        });
    }

    // Display result
    displayWellnessResult(data, score);

});


// ========================================
// EDIT ANSWERS
// ========================================

editButton.addEventListener("click", function () {

    checkinForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// ========================================
// RESET RESULT WHEN ANSWERS CHANGE
// ========================================

checkinForm.addEventListener("change", function () {

    resultsSection.classList.add("hidden");

});

