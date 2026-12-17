
const rubyMessages = [
    "She builds it. I take the credit.",
    "Have you seen my gold jewelry?",
    "I'm not a bug. I'm a feature.",
    "Melli codes. I supervise.",
    "Buy the dip. And shiny things.",
    "Error 404: Productivity not found.",
    "This workshop belongs to me.",
    "Trust me. I'm basically an engineer.",
    "More gold. Less debugging.",
    "SYSTEM STATUS: UNSUPERVISED."
];

const rubyButton = document.getElementById("ruby-button");
const rubyMessage = document.getElementById("ruby-message");

let lastIndex = 0;

rubyButton.addEventListener("click", () => {
    let nextIndex;

    do {
        nextIndex = Math.floor(
            Math.random() * rubyMessages.length
        );
    } while (nextIndex === lastIndex);

    rubyMessage.textContent = rubyMessages[nextIndex];
    lastIndex = nextIndex;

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
});
