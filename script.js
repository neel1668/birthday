
// Get website elements
const screens = document.querySelectorAll(".screen");

const birthdayForm = document.getElementById("birthdayForm");
const personName = document.getElementById("personName");
const birthDate = document.getElementById("birthDate");
const errorMessage = document.getElementById("errorMessage");

const floatingElements = document.getElementById("floatingElements");

let transitionTimer;
let celebrationTimer;


// Set maximum birthdate to today
birthDate.max = new Date().toLocaleDateString("en-CA");


// Screen transition function
function showScreen(screenId) {

    clearTimeout(transitionTimer);

    const currentScreen = document.querySelector(".screen.active");
    const nextScreen = document.getElementById(screenId);

    if (!nextScreen || currentScreen === nextScreen) return;

    if (currentScreen) {
        currentScreen.classList.add("leaving");
    }

    transitionTimer = setTimeout(() => {

        if (currentScreen) {
            currentScreen.classList.remove("active", "leaving");
        }

        nextScreen.classList.add("active");

    }, 450);
}


// Handle birthday form
birthdayForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = personName.value.trim();
    const dob = new Date(birthDate.value + "T12:00:00");

    // Validate inputs
    if (!name || !birthDate.value) {
        errorMessage.textContent = "Please fill in both details.";
        return;
    }

    if (Number.isNaN(dob.getTime()) || dob > new Date()) {
        errorMessage.textContent = "Please enter a valid birthdate.";
        return;
    }

    errorMessage.textContent = "";

    // Display personalised birthday name
    document.getElementById("displayName").textContent = name;

    // Calculate age
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();

    const birthdayNotReached =
        today.getMonth() < dob.getMonth() ||
        (today.getMonth() === dob.getMonth() &&
         today.getDate() < dob.getDate());

    if (birthdayNotReached) {
        age--;
    }

    // Personalised birthday message
    document.getElementById("birthdayMessage").textContent =
        `Today marks another beautiful chapter in your life. ` +
        `Cheers to ${age} years of memories, laughter and happiness. ` +
        `May this year bring you everything your heart wishes for!`;

    // Start transition
    showScreen("transitionScreen");

    // Reveal birthday screen
    clearTimeout(celebrationTimer);

    celebrationTimer = setTimeout(() => {

        showScreen("birthdayScreen");

        // Start confetti celebration
        createConfetti();

    }, 3000);

});


// Hidden final message
function showFinalMessage() {

    showScreen("finalScreen");

}


// Create floating background decorations
function createFloatingElements() {

    const symbols = ["♡", "✦", "✧", "✨", "⋆"];

    for (let i = 0; i < 22; i++) {

        const item = document.createElement("span");

        item.classList.add("float-item");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.left = Math.random() * 100 + "%";

        item.style.animationDuration =
            (8 + Math.random() * 12) + "s";

        item.style.animationDelay =
            (Math.random() * 10) + "s";

        item.style.fontSize =
            (12 + Math.random() * 18) + "px";

        floatingElements.appendChild(item);

    }

}


// Confetti celebration
function createConfetti() {

    const symbols = ["✦", "✧", "♡", "✿", "•"];

    for (let i = 0; i < 55; i++) {

        const confetti = document.createElement("span");

        confetti.classList.add("float-item");

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.animationDuration =
            (3 + Math.random() * 5) + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        confetti.style.fontSize =
            (12 + Math.random() * 18) + "px";

        floatingElements.appendChild(confetti);

        // Remove old confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 10000);

    }

}


// Restart website
function restartWebsite() {

    clearTimeout(celebrationTimer);
    clearTimeout(transitionTimer);

    birthdayForm.reset();

    errorMessage.textContent = "";

    showScreen("welcomeScreen");

}


// Start background animation
createFloatingElements();
