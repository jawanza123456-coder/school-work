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