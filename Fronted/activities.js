// ========================================
// THE HOPE — WELLNESS ACTIVITIES
// Breathing, Grounding & Journaling
// ========================================


// ========================================
// 1. BREATHING EXERCISE
// ========================================

const breathingCircle = document.getElementById("breathing-circle");
const breathingPhase = document.getElementById("breathing-phase");
const breathingCount = document.getElementById("breathing-count");
const breathingMessage = document.getElementById("breathing-message");

const breathingStart = document.getElementById("breathing-start");
const breathingReset = document.getElementById("breathing-reset");

let breathingTimer = null;
let remainingSeconds = 60;
let breathingElapsed = 0;
let breathingRunning = false;


// Update the breathing instructions
function updateBreathingDisplay() {

    breathingCount.textContent = remainingSeconds;

    if (remainingSeconds <= 0) {

        breathingPhase.textContent = "Complete";
        breathingMessage.textContent =
            "Your minute is complete. Notice how you feel.";

        breathingCircle.classList.remove("breathing-in", "breathing-out");

        breathingStart.textContent = "Start again";
        breathingRunning = false;

        clearInterval(breathingTimer);
        breathingTimer = null;

        return;
    }


    // Gentle 4-second inhale and 4-second exhale cycle
    const phasePosition = breathingElapsed % 8;

    if (phasePosition < 4) {

        breathingPhase.textContent = "Breathe in";
        breathingMessage.textContent =
            "Breathe in gently, only as comfortably as you can.";

        breathingCircle.classList.add("breathing-in");
        breathingCircle.classList.remove("breathing-out");

    } else {

        breathingPhase.textContent = "Breathe out";
        breathingMessage.textContent =
            "Let your breath out slowly, without forcing it.";

        breathingCircle.classList.add("breathing-out");
        breathingCircle.classList.remove("breathing-in");

    }

}


// Start or pause breathing
breathingStart.addEventListener("click", function () {

    if (breathingRunning) {

        clearInterval(breathingTimer);
        breathingTimer = null;

        breathingRunning = false;

        breathingStart.textContent = "Resume";
        breathingPhase.textContent = "Paused";
        breathingMessage.textContent =
            "Take your time. Resume whenever you're ready.";

        breathingCircle.classList.remove("breathing-in", "breathing-out");

        return;
    }


    // Restart if the previous session has finished
    if (remainingSeconds <= 0) {
        remainingSeconds = 60;
        breathingElapsed = 0;
    }


    breathingRunning = true;
    breathingStart.textContent = "Pause";

    updateBreathingDisplay();


    breathingTimer = setInterval(function () {

        remainingSeconds--;
        breathingElapsed++;

        updateBreathingDisplay();

    }, 1000);

});


// Reset breathing
breathingReset.addEventListener("click", function () {

    clearInterval(breathingTimer);

    breathingTimer = null;
    breathingRunning = false;

    remainingSeconds = 60;
    breathingElapsed = 0;

    breathingPhase.textContent = "Ready?";
    breathingCount.textContent = "60";

    breathingMessage.textContent =
        "Find a comfortable position.";

    breathingStart.textContent = "Start breathing";

    breathingCircle.classList.remove("breathing-in", "breathing-out");

});
