
// ========================================
// THE HOPE — COMPANION DEMO
// Frontend-only demonstration
// ========================================

const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const clearChatButton = document.getElementById("clear-chat");
const suggestionButtons = document.querySelectorAll(".suggestion-btn");


// Initial welcome message
const welcomeMessage = `
    Hi there. ♡<br><br>
    I'm glad you're here. You don't need to have everything figured out.
    We can take things one step at a time.<br><br>
    What's been on your mind lately?
`;


// Create and display a chat message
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

    // textContent prevents user messages from being interpreted as HTML.
    bubble.textContent = message;

    wrapper.appendChild(bubble);
    chatMessages.appendChild(wrapper);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Simple demonstration responses
function getDemoResponse(message) {
    const text = message.toLowerCase();

    if (
        text.includes("stress") ||
        text.includes("overwhelmed") ||
        text.includes("pressure")
    ) {
        return "That sounds like a lot to carry right now. You don't have to work through everything at once. Would it help to pause for a moment, take a few comfortable breaths, and focus on just one small thing you can do next?";
    }

    if (
        text.includes("sad") ||
        text.includes("lonely") ||
        text.includes("upset")
    ) {
        return "I'm sorry things feel difficult right now. You deserve kindness, including from yourself. If you're comfortable, consider reaching out to someone you trust. You don't need to explain everything perfectly to ask for company or support.";
    }

    if (
        text.includes("sleep") ||
        text.includes("tired") ||
        text.includes("rest")
    ) {
        return "It can be difficult to feel your best when you're tired. If possible, give yourself a little time to unwind, reduce distractions, and choose a relaxing activity before bed. Is there something that's been making it hard to rest?";
    }

    if (
        text.includes("breath") ||
        text.includes("relax") ||
        text.includes("calm")
    ) {
        return "Let's try a gentle pause. Sit comfortably if you can. Breathe in slowly, without forcing it, and let your breath out comfortably. Repeat a few times at your own pace. If focusing on your breathing feels uncomfortable, you can instead notice your feet resting on the floor.";
    }

    if (
        text.includes("journal") ||
        text.includes("reflect") ||
        text.includes("thought")
    ) {
        return "Here's a gentle journaling prompt: What has been taking up the most space in your mind today? You can write freely, without worrying about grammar or finding a solution. Sometimes simply putting thoughts into words can help you reflect.";
    }

    return "Thank you for sharing that with me. It can take courage to put your feelings into words. What feels most important about this for you right now? We can take it one step at a time.";
}


// Show typing indicator
function showTypingIndicator() {
    const indicator = document.createElement("div");

    indicator.id = "typing-indicator";
    indicator.className =
        "ml-11 w-fit rounded-2xl bg-[#F3F4EE] px-4 py-3 text-sm text-[#858a80]";

    indicator.textContent = "Preparing a demo response...";

    chatMessages.appendChild(indicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return indicator;
}


// Handle message submission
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

    // Simulated delay for the demo experience
    setTimeout(function () {
        typingIndicator.remove();

        const response = getDemoResponse(message);
        addMessage(response, "assistant");
    }, 700);
});


// Suggested prompts
suggestionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        chatInput.value = button.dataset.prompt;
        chatInput.focus();
    });
});


// Start a new conversation
clearChatButton.addEventListener("click", function () {
    chatMessages.replaceChildren();

    const welcome = document.createElement("div");
    welcome.className = "flex items-start gap-3";

    const avatar = document.createElement("div");
    avatar.className =
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E5EBDD] text-sm";
    avatar.textContent = "✳";

    const bubble = document.createElement("div");
    bubble.className =
        "max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F3F4EE] px-4 py-3.5 text-sm leading-7 sm:max-w-[75%]";

    bubble.innerHTML = welcomeMessage;

    welcome.append(avatar, bubble);
    chatMessages.appendChild(welcome);

    chatInput.value = "";
    chatInput.focus();
});


// Automatically adjust textarea height
chatInput.addEventListener("input", function () {
    chatInput.style.height = "auto";
    chatInput.style.height =
        Math.min(chatInput.scrollHeight, 128) + "px";
});
