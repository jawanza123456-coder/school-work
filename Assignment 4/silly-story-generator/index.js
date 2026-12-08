// Connect JavaScript to the HTML elements

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

// Select and return a random item from an array

function randomValueFromArray(array) {
    const random = Math.floor(Math.random() * array.length);
    return array[random];
}