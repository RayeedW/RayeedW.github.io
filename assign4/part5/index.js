/*
Name: Rayeed Wadud
File: index.js
Date: 7 December 2026
Handles the feedback form: stops the page reloading and says thank you.
*/

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});
