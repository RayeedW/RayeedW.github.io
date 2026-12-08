/*
Name: Rayeed Wadud
File: main.js
Date: 7 December 2026
Builds the thumbnail bar, shows clicked images at full size and darkens or lightens them.
*/

const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// The data for the gallery: each image has a file name and alt text

const images = [
  { filename: "pic1.jpg", alt: "Closeup of a human eye" },
  { filename: "pic2.jpg", alt: "Rock that looks like a wave" },
  { filename: "pic3.jpg", alt: "Purple and white pansies" },
  { filename: "pic4.jpg", alt: "Section of wall from a pharaoh's tomb" },
  { filename: "pic5.jpg", alt: "Large moth on a leaf" },
];

// Everything in the image address except the file name

const baseURL =
  "https://mdn.github.io/shared-assets/images/examples/learn/gallery/";

// Add a thumbnail to the thumbnail bar for every image

for (const image of images) {
  const newImage = document.createElement("img");
  newImage.src = `${baseURL}${image.filename}`;
  newImage.alt = image.alt;
  // tabIndex 0 lets keyboard users tab to the thumbnail
  newImage.tabIndex = 0;
  thumbBar.appendChild(newImage);
  // Show the thumbnail at full size when it is clicked
  newImage.addEventListener("click", updateDisplayedImage);
}

// Copy the clicked thumbnail's source and alt text to the large image

function updateDisplayedImage(e) {
  displayedImage.src = e.target.src;
  displayedImage.alt = e.target.alt;
}
