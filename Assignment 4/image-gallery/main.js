// Connect JavaScript to the HTML elements

const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");
const btn = document.querySelector(".dark");
const overlay = document.querySelector(".overlay");

// Store the gallery image information in an array

const images = [
    {
        filename: "pic1.jpg",
        alt: "Closeup of a human eye"
    },
    {
        filename: "pic2.jpg",
        alt: "Rock that looks like a wave"
    },
    {
        filename: "pic3.jpg",
        alt: "Purple and white pansies"
    },
    {
        filename: "pic4.jpg",
        alt: "Section of wall from a pharaoh's tomb"
    },
    {
        filename: "pic5.jpg",
        alt: "Large moth on a leaf"
    }
];

// Create thumbnail images from the image array

for (const image of images) {

    // Create a new image element
    const newImage = document.createElement("img");

    // Set the thumbnail image source
    newImage.setAttribute("src", "images/" + image.filename);

    // Set the alternative text
    newImage.setAttribute("alt", image.alt);

    // Allow keyboard navigation
    newImage.setAttribute("tabindex", "0");

    // Add the thumbnail to the thumbnail container
    thumbBar.appendChild(newImage);
}

