// ========================================
// THE HOPE 2.0 — DASHBOARD
// Mood history chart, stats, and streak
// ========================================

const currentUser = HopeAuth.getCurrentUser();
document.getElementById("user-name").textContent =
    currentUser ? currentUser.name.split(" ")[0] : "friend";

document.getElementById("logout-btn").addEventListener("click", function () {
    HopeAuth.logout();
    window.location.href = "login.html";
});


// ---------- Sample data (for previewing the dashboard) ----------

document.getElementById("sample-btn").addEventListener("click", function () {
    const moods = ["okay", "good", "low", "good", "great", "okay", "good"];
    const scores = [52, 68, 41, 72, 88, 60, 76];

    scores.forEach(function (score, index) {
        const date = new Date();
        date.setDate(date.getDate() - (scores.length - 1 - index));
        HopeAuth.saveCheckIn({
            date: date.toISOString(),
            mood: moods[index],
            stress: 3,
            sleep: "average",
            feelings: [],
            note: "",
            score
        });
    });

    renderDashboard();
});


// ---------- Stats helpers ----------

function calculateStreak(history) {
    const days = new Set(history.map(entry =>
        new Date(entry.date).toDateString()
    ));

    let streak = 0;
    const cursor = new Date();

    // A streak can start today or yesterday
    if (!days.has(cursor.toDateString())) {
        cursor.setDate(cursor.getDate() - 1);
    }

    while (days.has(cursor.toDateString())) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
}

function mostCommonMood(history) {
    const counts = {};
    history.forEach(entry => {
        counts[entry.mood] = (counts[entry.mood] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}


// ---------- Mood chart (drawn with Canvas, no library needed) ----------

function drawMoodChart(entries) {
    const canvas = document.getElementById("mood-chart");
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    ctx.clearRect(0, 0, width, height);

    const padding = { top: 24, right: 24, bottom: 36, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Grid lines at 0 / 25 / 50 / 75 / 100
    ctx.font = "12px 'DM Sans', sans-serif";
    [0, 25, 50, 75, 100].forEach(function (value) {
        const y = padding.top + chartHeight - (value / 100) * chartHeight;
        ctx.strokeStyle = "#ECEDE4";
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        ctx.fillStyle = "#9aa094";
        ctx.textAlign = "right";
        ctx.fillText(value, padding.left - 10, y + 4);
    });

    const points = entries.map(function (entry, index) {
        const x = entries.length === 1
            ? padding.left + chartWidth / 2
            : padding.left + (index / (entries.length - 1)) * chartWidth;
        const y = padding.top + chartHeight - (entry.score / 100) * chartHeight;
        return { x, y, entry };
    });

    // Soft area fill under the line
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height);
    gradient.addColorStop(0, "rgba(113, 135, 115, 0.35)");
    gradient.addColorStop(1, "rgba(113, 135, 115, 0.02)");

    ctx.beginPath();
    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });
    ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
    ctx.lineTo(points[0].x, padding.top + chartHeight);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    points.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
    });
    ctx.strokeStyle = "#718773";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();

    // Points, score labels, and dates
    points.forEach(function (point) {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#253D32";
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#253D32";
        ctx.font = "600 12px 'DM Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(point.entry.score, point.x, point.y - 14);

        const label = new Date(point.entry.date).toLocaleDateString("en-IN", {
            day: "numeric", month: "short"
        });
        ctx.fillStyle = "#9aa094";
        ctx.font = "12px 'DM Sans', sans-serif";
        ctx.fillText(label, point.x, height - 12);
    });
}


// ---------- Render ----------

function renderDashboard() {
    const history = HopeAuth.getHistory()
        .slice()
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    const emptyState = document.getElementById("empty-state");
    const content = document.getElementById("dashboard-content");

    if (history.length === 0) {
        emptyState.classList.remove("hidden");
        content.classList.add("hidden");
        return;
    }

    emptyState.classList.add("hidden");
    content.classList.remove("hidden");

    const average = Math.round(
        history.reduce((sum, entry) => sum + entry.score, 0) / history.length
    );

    document.getElementById("stat-total").textContent = history.length;
    document.getElementById("stat-average").textContent = average;
    document.getElementById("stat-streak").textContent = calculateStreak(history);
    document.getElementById("stat-mood").textContent = mostCommonMood(history);
    document.getElementById("latest-score").textContent =
        history[history.length - 1].score;

    drawMoodChart(history.slice(-14));

    // Recent entries, newest first
    const moodEmoji = {
        great: "😊", good: "🙂", okay: "😐", low: "😔", difficult: "💚"
    };

    document.getElementById("recent-list").innerHTML = history
        .slice(-5)
        .reverse()
        .map(function (entry) {
            const date = new Date(entry.date).toLocaleDateString("en-IN", {
                weekday: "short", day: "numeric", month: "short"
            });
            const note = entry.note
                ? `<p class="mt-1 text-sm leading-6 text-[#70776d]">“${entry.note.replace(/</g, "&lt;")}”</p>`
                : "";
            return `
                <div class="flex items-start justify-between gap-4 rounded-3xl bg-[#F3F4EE] px-6 py-5">
                    <div>
                        <p class="font-semibold capitalize">
                            ${moodEmoji[entry.mood] || "🌿"} ${entry.mood}
                            <span class="ml-2 text-sm font-medium text-[#858a80]">${date}</span>
                        </p>
                        <p class="mt-1 text-sm text-[#70776d]">
                            Stress ${entry.stress}/5 · Sleep: ${entry.sleep}
                        </p>
                        ${note}
                    </div>
                    <span class="rounded-full bg-white px-4 py-2 font-serif text-xl">${entry.score}</span>
                </div>`;
        })
        .join("");
}

renderDashboard();
window.addEventListener("resize", renderDashboard);
