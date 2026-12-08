// Connect JavaScript to the HTML elements

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

// Select and return a random item from an array

function randomValueFromArray(array) {
    const random = Math.floor(Math.random() * array.length);
    return array[random];
}

// Arrays containing possible characters, places, and events

const characters = [
    "Willy the Goblin",
    "Big Daddy",
    "Father Christmas"
];

const places = [
    "the soup kitchen",
    "Disneyland",
    "the White House"
];

const events = [
    "spontaneously combusted",
    "melted into a puddle on the sidewalk",
    "turned into a slug and crawled away"
];

// Generate a random story using the arrays

function returnRandomStoryString() {

    const randomCharacter = randomValueFromArray(characters);
    const randomPlace = randomValueFromArray(places);
    const randomEvent = randomValueFromArray(events);

    let newStory = `It was 94 Fahrenheit outside, so ${randomCharacter} went for a walk. When they got to ${randomPlace}, they stared in horror for a few moments, then ${randomEvent}. Bob saw the whole thing, but was not surprised — Bob weighs 300 pounds and it was a hot day.`;

    newStory = newStory.replace(":insertx:", randomCharacter);
    newStory = newStory.replace(":inserty:", randomPlace);
    newStory = newStory.replace(":insertz:", randomEvent);

    return newStory;
}

// Generate and display the story

function generateStory() {

    let newStory = returnRandomStoryString();

    // Replace Bob with the custom name if one was entered
    if (customName.value !== "") {
        newStory = newStory.replaceAll("Bob", customName.value);
    }

    // Convert measurements when the UK option is selected
    if (document.getElementById("uk").checked) {

        const weight = Math.round(300 / 14) + " stone";
        const temperature = Math.round((94 - 32) * 5 / 9) + " centigrade";

        newStory = newStory.replace("300 pounds", weight);
        newStory = newStory.replace("94 Fahrenheit", temperature);
    }

    // Display the generated story
    story.textContent = newStory;

    // Make the story visible
    story.style.display = "block";
}

// Generate a new story when the button is clicked

generateBtn.addEventListener("click", generateStory);