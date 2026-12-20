// ========================================
// THE HOPE 2.0 — AI COMPANION
// Smarter frontend companion with:
//  • topic detection (stress, anxiety, sleep,
//    exams, work, relationships, and more)
//  • sentiment awareness (positive / negative)
//  • conversation memory (follow-up replies)
//  • personalisation from login + mood history
//  • crisis safety responses with helplines
// Frontend-only demonstration — not a therapist.
// ========================================

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const clearChatButton = document.getElementById("clear-chat");
const suggestionButtons = document.querySelectorAll(".suggestion-btn");

// Personalisation: greet the signed-in user by name,
// and be extra gentle if their last check-in was low.
const currentUser = window.HopeAuth ? HopeAuth.getCurrentUser() : null;
const firstName = currentUser ? currentUser.name.split(" ")[0] : null;
const history = window.HopeAuth ? HopeAuth.getHistory() : [];
const lastCheckIn = history[history.length - 1];

let lastTopic = null;
let lastResponseIndex = -1;

function welcomeText() {
    const hello = firstName ? `Hi ${firstName}. ♡` : "Hi there. ♡";
    let extra = "";
    if (lastCheckIn && lastCheckIn.score < 40) {
        extra = " I noticed your last check-in felt difficult — I'm glad you're here.";
    } else if (lastCheckIn && lastCheckIn.score >= 80) {
        extra = " Your last check-in looked positive — lovely to see.";
    }
    return `${hello}${extra} You don't need to have everything figured out. ` +
        "We can take things one step at a time. What's been on your mind lately?";
}


// ---------- Chat UI ----------

function addMessage(message, sender) {
    const wrapper = document.createElement("div");
    wrapper.className = sender === "user"
        ? "flex justify-end"
        : "flex items-start gap-3";

    if (sender === "assistant") {
        const avatar = document.createElement("div");
        avatar.className =
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E5EBDD] text-sm";
        avatar.textContent = "✳";
        wrapper.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = sender === "user"
        ? "max-w-[85%] rounded-2xl rounded-tr-sm bg-[#253D32] px-4 py-3.5 text-sm leading-7 text-white sm:max-w-[75%]"
        : "max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F3F4EE] px-4 py-3.5 text-sm leading-7 text-[#253D32] sm:max-w-[75%]";

    // textContent prevents messages from being interpreted as HTML.
    bubble.textContent = message;

    wrapper.appendChild(bubble);
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.id = "typing-indicator";
    indicator.className =
        "ml-11 w-fit rounded-2xl bg-[#F3F4EE] px-4 py-3 text-sm text-[#858a80]";
    indicator.textContent = "Listening…";
    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return indicator;
}


// ---------- Companion brain ----------

const TOPICS = [
    {
        name: "stress",
        keywords: ["stress", "overwhelmed", "pressure", "burnout", "too much"],
        responses: [
            "That sounds like a lot to carry right now. You don't have to work through everything at once — what's the one smallest thing that would make today feel a little lighter?",
            "When everything feels like too much, it helps to shrink the list. Pick just one task, do only that, and let the rest wait. Which task is weighing on you most?",
            "Stress often grows when we hold it all in our head. Try writing everything down, then circle only what truly needs you today. Want to talk through what's on your plate?"
        ]
    },
    {
        name: "anxiety",
        keywords: ["anxiety", "anxious", "panic", "worried", "worry", "nervous", "scared", "fear"],
        responses: [
            "Anxiety can make even small things feel huge. Let's ground together: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. Take your time — I'm here.",
            "It's understandable to feel anxious. Your feelings are real, even if the worry is about something that hasn't happened. What is the worry saying to you right now?",
            "Try slowing your breathing with me: breathe in for 4 counts, hold for 4, and breathe out for 6. Repeat a few times at your own pace. Does that feel a little steadier?"
        ]
    },
    {
        name: "sad",
        keywords: ["sad", "lonely", "upset", "cry", "crying", "depressed", "empty", "hopeless"],
        responses: [
            "I'm sorry things feel difficult right now. You deserve kindness, including from yourself. If you're comfortable, consider reaching out to someone you trust — you don't need perfect words to ask for company.",
            "Thank you for trusting me with that. Sadness doesn't need to be fixed immediately; sometimes it just needs space. Would it help to tell me a little more about what's been happening?",
            "On heavy days, small comforts matter: a glass of water, some fresh air, a favourite song. What's one gentle thing you could do for yourself in the next hour?"
        ]
    },
    {
        name: "sleep",
        keywords: ["sleep", "tired", "rest", "insomnia", "awake", "exhausted"],
        responses: [
            "It's hard to feel your best when you're tired. A short wind-down routine — dim lights, no phone for 30 minutes, something relaxing — can help your mind switch off. What's been making rest difficult?",
            "Exhaustion makes everything feel heavier, so please be patient with yourself today. If you can, even a 20-minute rest with your eyes closed can help. How has your sleep been this week?"
        ]
    },
    {
        name: "exam",
        keywords: ["exam", "study", "studying", "test", "marks", "college", "assignment", "placement", "interview"],
        responses: [
            "Exam and placement pressure is real, and it doesn't define your worth. Try the 25-5 method: study for 25 focused minutes, then take a 5-minute break. What's the subject or topic worrying you most?",
            "A calm plan beats last-minute panic. List your topics, start with the easiest win, and build momentum. Would it help to make a small study plan together?"
        ]
    },
    {
        name: "work",
        keywords: ["work", "job", "boss", "office", "career", "colleague"],
        responses: [
            "Work stress can follow us home if we let it. Is there a clear line you can draw today — a walk, music, or changing clothes when work ends — to tell your mind the day is done?",
            "That sounds frustrating. You deserve a workplace where you feel respected. What's been the hardest part of work lately?"
        ]
    },
    {
        name: "anger",
        keywords: ["angry", "anger", "frustrated", "annoyed", "irritated", "mad"],
        responses: [
            "Anger often protects something underneath — hurt, tiredness, or feeling unheard. Before reacting, try stepping away for a few minutes and breathing slowly. What happened?",
            "It's okay to feel angry; what matters is what we do with it. Writing the unsent version of what you want to say can release a lot. Want to vent here first?"
        ]
    },
    {
        name: "relationship",
        keywords: ["friend", "family", "parents", "mother", "father", "relationship", "breakup", "partner"],
        responses: [
            "Relationships can bring both comfort and pain. Whatever you're feeling about it is valid. Would you like to tell me what happened?",
            "Sometimes the people closest to us are the hardest to talk to. If a conversation feels too big, a short honest message can be a gentle first step."
        ]
    },
    {
        name: "motivation",
        keywords: ["motivation", "lazy", "procrastinate", "give up", "stuck", "no energy"],
        responses: [
            "Motivation usually comes after starting, not before. Make the first step so small it feels easy — open the book, write one line, walk for two minutes. What's your smallest possible step?",
            "Feeling stuck doesn't mean you're lazy; it often means you're tired or the task feels too big. Let's break it down together — what's the task?"
        ]
    },
    {
        name: "calm",
        keywords: ["breath", "relax", "calm", "meditation", "peace"],
        responses: [
            "Let's try a gentle pause. Sit comfortably, breathe in slowly without forcing it, and let the breath out comfortably. Repeat a few times. If focusing on breathing feels uncomfortable, notice your feet resting on the floor instead.",
            "Here's a calming exercise: relax your shoulders, unclench your jaw, and take three slow breaths. Notice one sound around you. How does that feel?"
        ]
    },
    {
        name: "journal",
        keywords: ["journal", "reflect", "thought", "diary", "write"],
        responses: [
            "Here's a journaling prompt for today: What has been taking up the most space in your mind? Write freely — no grammar, no solutions needed.",
            "Try this prompt: What is one thing that went okay today, however small? And what is one kind thing you can say to yourself about tomorrow?"
        ]
    },
    {
        name: "happy",
        keywords: ["happy", "great", "good day", "excited", "grateful", "thankful", "proud"],
        responses: [
            "That's wonderful to hear! 🌿 Moments like this are worth noticing. What made today feel good?",
            "I'm glad you're feeling this way. Saving this feeling in your daily check-in will make your mood chart a nice story to look back on."
        ]
    }
];

const POSITIVE_WORDS = ["good", "better", "happy", "calm", "grateful", "hopeful", "relaxed", "proud"];
const NEGATIVE_WORDS = ["bad", "worse", "terrible", "awful", "hate", "pain", "hurt", "difficult", "hard"];

function sentimentOf(text) {
    let score = 0;
    POSITIVE_WORDS.forEach(word => { if (text.includes(word)) score++; });
    NEGATIVE_WORDS.forEach(word => { if (text.includes(word)) score--; });
    return score;
}

function pickResponse(responses) {
    let index = Math.floor(Math.random() * responses.length);
    if (responses.length > 1 && index === lastResponseIndex) {
        index = (index + 1) % responses.length;
    }
    lastResponseIndex = index;
    return responses[index];
}

function getCompanionResponse(message) {
    const text = message.toLowerCase().trim();

    // Crisis safety: always respond with care and real help.
    if (/(suicid|kill myself|end my life|self.?harm|hurt myself|don't want to live|do not want to live)/.test(text)) {
        lastTopic = "crisis";
        return "I'm really glad you told me, and I'm sorry you're in this much pain. " +
            "You matter, and you don't have to face this alone. Please reach out right now: " +
            "call Tele-MANAS at 14416 (India's free mental-health helpline), or 112 in an emergency. " +
            "If you can, tell a trusted person near you how you're feeling. I'm here to stay with you in this conversation for as long as you need.";
    }

    // Greetings
    if (/^(hi|hello|hey|namaste)\b/.test(text)) {
        return firstName
            ? `Hello ${firstName} ♡ It's good to see you. How are you feeling today — really?`
            : "Hello ♡ It's good to see you. How are you feeling today — really?";
    }

    // Short follow-ups use conversation memory
    if (/^(yes|yeah|okay|ok|sure|please)$/.test(text) && lastTopic) {
        return "I'm glad. Take your time with it — there's no rush and no right answer. " +
            "Whenever you're ready, you can tell me how it felt, or we can explore something else together.";
    }
    if (/^(no|nope|not really)$/.test(text) && lastTopic) {
        return "That's completely okay. We don't have to do anything you don't want to. " +
            "Would you rather just talk, or try a different topic — like a journaling prompt or a calming activity?";
    }

    // Topic matching
    for (const topic of TOPICS) {
        if (topic.keywords.some(keyword => text.includes(keyword))) {
            lastTopic = topic.name;
            return pickResponse(topic.responses);
        }
    }

    // Sentiment-based fallback
    const sentiment = sentimentOf(text);
    if (sentiment < 0) {
        lastTopic = "support";
        return "That sounds genuinely hard, and I'm sorry you're going through it. " +
            "You don't have to carry it alone — I'm here to listen. What part of this feels heaviest right now?";
    }
    if (sentiment > 0) {
        lastTopic = "positive";
        return "It sounds like there's some light in your day, and that matters. " +
            "What's been helping you feel this way? Noticing it can help on harder days too.";
    }

    lastTopic = "general";
    return "Thank you for sharing that with me. It can take courage to put feelings into words. " +
        "What feels most important about this for you right now? We can take it one step at a time.";
}


// ---------- Chat behaviour ----------

chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) {
        chatInput.focus();
        return;
    }

    addMessage(message, "user");
    chatInput.value = "";
    chatInput.style.height = "auto";

    const typingIndicator = showTypingIndicator();

    // A natural-feeling pause before replying
    setTimeout(function () {
        typingIndicator.remove();
        addMessage(getCompanionResponse(message), "assistant");
    }, 700 + Math.random() * 600);
});

suggestionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        chatInput.value = button.dataset.prompt;
        chatInput.focus();
    });
});

clearChatButton.addEventListener("click", function () {
    chatMessages.replaceChildren();
    lastTopic = null;
    addMessage(welcomeText(), "assistant");
    chatInput.value = "";
    chatInput.focus();
});

chatInput.addEventListener("input", function () {
    chatInput.style.height = "auto";
    chatInput.style.height = Math.min(chatInput.scrollHeight, 128) + "px";
});

// Personalise the opening message for signed-in users
if (firstName || lastCheckIn) {
    chatMessages.replaceChildren();
    addMessage(welcomeText(), "assistant");
}
