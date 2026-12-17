
const greetings = [
    "Welcome to my workshop. Melli works here too.",
    "Access granted. Show me your gold jewelry.",
    "Hello, human. Ruby.exe is online.",
    "Welcome! I'm the brains behind this operation.",
    "Another visitor? Excellent. More fans."
];

const rubyMessages = [
    "She builds it. I take the credit.",
    "Have you seen my gold jewelry?",
    "I'm not a bug. I'm a feature.",
    "Melli codes. I supervise.",
    "My portfolio? 100% shiny objects.",
    "Error 404: Productivity not found.",
    "This workshop belongs to me.",
    "Trust me. I'm basically an engineer.",
    "More gold. Less debugging.",
    "SYSTEM STATUS: UNSUPERVISED.",
    "I'm fluent in Python. And screaming.",
    "My salary is paid in sunflower seeds.",
    "Cybersecurity? I steal jewelry, not passwords.",
    "Melli is my unpaid intern."
];

const rubyButton = document.getElementById("ruby-button");
const rubyMessage = document.getElementById("ruby-message");

let lastIndex = -1;
let clickCount = 0;

// Random greeting on page load
rubyMessage.textContent =
    greetings[Math.floor(Math.random() * greetings.length)];

// Ruby interaction
rubyButton.addEventListener("click", () => {

    clickCount++;

    if (clickCount === 5) {
        rubyMessage.textContent =
            "Excuse me? Personal space, please.";

    } else if (clickCount === 10) {
        rubyMessage.textContent =
            "Do I look like a touchscreen to you?";

    } else if (clickCount === 15) {
        rubyMessage.textContent =
            "MELLI! THE HUMAN IS ANNOYING ME!";

    } else if (clickCount === 20) {
        rubyMessage.textContent =
            "Fine. You are officially my favorite human.";
        clickCount = 0;

    } else {
        let nextIndex;

        do {
            nextIndex = Math.floor(
                Math.random() * rubyMessages.length
            );
        } while (nextIndex === lastIndex);

        rubyMessage.textContent = rubyMessages[nextIndex];
        lastIndex = nextIndex;
    }

    if (!window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

        rubyButton.animate(
            [
                { transform: "rotate(0deg)" },
                { transform: "rotate(-12deg)" },
                { transform: "rotate(12deg)" },
                { transform: "rotate(0deg)" }
            ],
            {
                duration: 400,
                easing: "ease-in-out"
            }
        );
    }
});
