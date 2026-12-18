
const story = {

    start: {
        character: "Alex",
        expression: "brightness(1.15) saturate(1.2)",
        text: "I found a mysterious letter. Should we visit the old library?",
        background: "library.jpg",
        choices: [
            {
                text: "Visit the library",
                next: "library"
            },
            {
                text: "Ignore the letter",
                next: "home"
            },
            {
                text: "Ask Maya for advice",
                next: "mayaAdvice"
            }
        ]
    },

    library: {
        character: "Maya",
        text: "We have arrived at the old library!",
        background: "library.jpg",
        choices: []
    },

    home: {
        character: "Alex",
        expression: "brightness(0.9) saturate(0.7)",
        text: "We decided to stay home.",
        background: "home.jpg",
        choices: []
    },

    mayaAdvice: {
        character: "Maya",
        text: "I think we should investigate the letter!",
        background: "library.jpg",
        choices: []
    }

};

const dialogueText = document.getElementById("dialogueText");
const characterName = document.getElementById("characterName");
const choicesContainer = document.getElementById("choices");
const backgroundElement = document.querySelector(".background");
const characterElement = document.getElementById("character");

function showScene(sceneName) {

    const scene = story[sceneName];

    backgroundElement.style.backgroundImage =
        `url("${scene.background}")`;

    characterName.textContent = scene.character;
    if (scene.character === "Maya") {
    characterElement.src = "maya-transparent.png";
    characterElement.style.left = "auto";
    characterElement.style.right = "100px";
} else {
    characterElement.src = "alex-transparent.png";
    characterElement.style.right = "auto";
    characterElement.style.left = "100px";
}

    characterElement.style.animation = "none";
    characterElement.offsetHeight;
    if (scene.character === "Maya") {
    characterElement.style.animation = "mayaEnter 1s ease forwards";
} else {
    characterElement.style.animation = "alexEnter 1s ease forwards";
}

    characterElement.style.filter = scene.expression || "none";

    dialogueText.textContent = scene.text;

    choicesContainer.innerHTML = "";

    scene.choices.forEach(function(choice) {

        const button = document.createElement("button");

        button.textContent = choice.text;

        button.addEventListener("click", function() {
            showScene(choice.next);
        });

        choicesContainer.appendChild(button);

    });

}

showScene("start");
