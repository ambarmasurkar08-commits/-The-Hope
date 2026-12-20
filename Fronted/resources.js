// The Hope — Resources Page

const resourceSearch = document.getElementById("resource-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const resourceCards = document.querySelectorAll(".resource-card");

const resourceCount = document.getElementById("resource-count");
const emptyState = document.getElementById("empty-state");
const clearSearchButton = document.getElementById("clear-search");

const resourceModal = document.getElementById("resource-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalContent = document.getElementById("modal-content");

const closeModalButton = document.getElementById("close-modal");
const modalDoneButton = document.getElementById("modal-done");

let activeCategory = "all";
let lastFocusedElement = null;

// Resource content for the frontend demo.
// These are general wellness guides, not clinical treatment.

const resources = [
{
title: "When everything feels overwhelming",
category: "Stress",
paragraphs: [
"When several things need your attention at once, it can help to pause before deciding what to do next.",
"Start by writing down what is on your mind. Choose one small task that feels manageable and give yourself permission to leave the rest for later.",
"Try taking a few comfortable, unforced breaths. You do not have to solve every problem in one sitting."
],
exercise: "What is one small thing I can do in the next ten minutes?"
},
{
title: "Creating a gentler bedtime",
category: "Sleep",
paragraphs: [
"A consistent, relaxing bedtime routine can help create a clearer boundary between the busy part of your day and rest.",
"Consider dimming bright lights, putting away stimulating tasks, and choosing a quiet activity before bed.",
"Sleep can be affected by many factors. If ongoing sleep difficulties are affecting your everyday life, consider speaking with a healthcare professional."
],
exercise: "What is one calming change I could try in my evening routine?"
},
{
title: "Making time for yourself",
category: "Self-care",
paragraphs: [
"Self-care does not need to be elaborate or expensive. It can be a short walk, a meal without rushing, or a few quiet minutes away from your screen.",
"Try choosing an activity that supports your needs rather than one that feels like another obligation.",
"Rest is a reasonable need, not something you have to earn by finishing every task."
],
exercise: "What would feel supportive to me today?"
},
{
title: "Understanding difficult feelings",
category: "Emotions",
paragraphs: [
"Feelings can be uncomfortable, confusing, or difficult to name. Noticing them without immediately judging yourself can be a useful first step.",
"Try describing what you feel using simple words. You might also notice what was happening around you when the feeling appeared.",
"You do not have to force yourself to feel differently right away. If difficult emotions persist or feel hard to manage, support from a qualified professional may help."
],
exercise: "If my feelings could tell me something about what I need, what might they say?"
},
{
title: "Taking a mindful pause",
category: "Stress",
paragraphs: [
"A mindful pause is a short opportunity to notice the present moment instead of moving automatically from one task to the next.",
"Notice your feet touching the floor, the sounds around you, and the feeling of your next comfortable breath.",
"There is no perfect way to do this. If focusing on your breath feels uncomfortable, choose an ordinary object in your surroundings and describe it to yourself."
],
exercise: "What can I notice around me right now?"
},
{
title: "Being kinder to yourself",
category: "Self-care",
paragraphs: [
"It is easy to speak to yourself harshly when something goes wrong. Try imagining how you would respond to a friend facing the same situation.",
"You can acknowledge a mistake while still treating yourself with respect. One difficult moment does not define your whole story.",
"If it feels natural, replace a self-critical thought with a more balanced one. You do not need to pretend everything is perfect."
],
exercise: "What would I say to someone I care about in this situation?"
}
];

// Filter resources by category and search query.

function filterResources() {
const query = resourceSearch.value.trim().toLowerCase();
let visibleCount = 0;

resourceCards.forEach((card) => {
const category = card.dataset.category;
const title = card.dataset.title.toLowerCase();
const description = card.dataset.description.toLowerCase();


const matchesCategory =
  activeCategory === "all" || category === activeCategory;

const matchesSearch =
  title.includes(query) ||
  description.includes(query) ||
  category.includes(query);

const isVisible = matchesCategory && matchesSearch;

card.classList.toggle("hidden", !isVisible);

if (isVisible) {
  visibleCount++;
}


});

resourceCount.textContent =
`${visibleCount} ${visibleCount === 1 ? "resource" : "resources"}`;

emptyState.classList.toggle("hidden", visibleCount !== 0);
}

// Update selected category styling.

filterButtons.forEach((button) => {
button.addEventListener("click", () => {
activeCategory = button.dataset.category;


filterButtons.forEach((filterButton) => {
  const isActive = filterButton === button;

  filterButton.setAttribute("aria-pressed", String(isActive));

  filterButton.classList.toggle("bg-forest", isActive);
  filterButton.classList.toggle("text-white", isActive);
  filterButton.classList.toggle("border", !isActive);
  filterButton.classList.toggle("border-[#e5e6dc]", !isActive);
  filterButton.classList.toggle("bg-white", !isActive);
  filterButton.classList.toggle("text-[#697064]", !isActive);
});

filterResources();


});
});

// Search as the user types.

resourceSearch.addEventListener("input", filterResources);

// Reset filters and search.

clearSearchButton.addEventListener("click", () => {
resourceSearch.value = "";
activeCategory = "all";

filterButtons.forEach((button) => {
const isActive = button.dataset.category === "all";


button.setAttribute("aria-pressed", String(isActive));

button.classList.toggle("bg-forest", isActive);
button.classList.toggle("text-white", isActive);
button.classList.toggle("border", !isActive);
button.classList.toggle("border-[#e5e6dc]", !isActive);
button.classList.toggle("bg-white", !isActive);
button.classList.toggle("text-[#697064]", !isActive);


});

filterResources();
});

// Open the selected resource in the reading modal.

function openResource(index) {
const resource = resources[index];

if (!resource) return;

lastFocusedElement = document.activeElement;

modalTitle.textContent = resource.title;
modalCategory.textContent = resource.category;

// Build content safely using textContent.
modalContent.replaceChildren();

resource.paragraphs.forEach((paragraph) => {
const p = document.createElement("p");
p.textContent = paragraph;
modalContent.appendChild(p);
});

const reflection = document.createElement("div");
reflection.className = "mt-5 rounded-2xl bg-[#EDF0E7] p-4";

const reflectionLabel = document.createElement("p");
reflectionLabel.className =
"mb-2 text-xs font-bold uppercase tracking-wider text-[#61745c]";
reflectionLabel.textContent = "A moment to reflect";

const reflectionText = document.createElement("p");
reflectionText.className = "text-sm leading-6 text-forest";
reflectionText.textContent = resource.exercise;

reflection.append(reflectionLabel, reflectionText);
modalContent.appendChild(reflection);

resourceModal.classList.remove("hidden");
resourceModal.classList.add("flex");
document.body.classList.add("overflow-hidden");

closeModalButton.focus();
}

// Connect each Read guide button to its resource.

document.querySelectorAll(".read-resource").forEach((button) => {
button.addEventListener("click", () => {
const index = Number(button.dataset.resource);
openResource(index);
});
});

// Close the reading modal.

function closeResourceModal() {
resourceModal.classList.add("hidden");
resourceModal.classList.remove("flex");
document.body.classList.remove("overflow-hidden");

if (lastFocusedElement) {
lastFocusedElement.focus();
}
}

closeModalButton.addEventListener("click", closeResourceModal);
modalDoneButton.addEventListener("click", closeResourceModal);

// Close when the user clicks outside the modal content.

resourceModal.addEventListener("click", (event) => {
if (event.target === resourceModal) {
closeResourceModal();
}
});

// Close using Escape.

document.addEventListener("keydown", (event) => {
if (
event.key === "Escape" &&
!resourceModal.classList.contains("hidden")
) {
closeResourceModal();
}
});

// Initial render.

filterResources();
