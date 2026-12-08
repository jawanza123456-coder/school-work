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

// Change the main image when a thumbnail is selected

function updateDisplayedImage(image) {

    // Change the main image source
    displayedImage.setAttribute("src", image.getAttribute("src"));

    // Change the main image alternative text
    displayedImage.setAttribute("alt", image.getAttribute("alt"));
}

// Add click and keyboard events to each thumbnail

const thumbnails = thumbBar.querySelectorAll("img");

for (const thumbnail of thumbnails) {

    // Change the main image when clicked
    thumbnail.addEventListener("click", function () {
        updateDisplayedImage(thumbnail);
    });

    // Allow the Enter key to select a thumbnail
    thumbnail.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            updateDisplayedImage(thumbnail);
        }
    });
}


// Toggle the dark overlay when the button is clicked

btn.addEventListener("click", function () {

    const currentOpacity = overlay.style.opacity;

    if (currentOpacity === "0.5") {

        // Remove the dark overlay
        overlay.style.opacity = "0";
        btn.textContent = "Darken";

    } else {

        // Apply the dark overlay
        overlay.style.opacity = "0.5";
        btn.textContent = "Lighten";
    }
});

