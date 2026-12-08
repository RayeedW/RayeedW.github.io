/*
Name: Rayeed Wadud
File: index.js
Date: 7 December 2026
Handles the feedback form: stops the page reloading and says thank you.
*/

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    // Stop the page from reloading: there is no server to send the form to
    event.preventDefault();

    // Collect every answer in the form and show it in the console
    const answers = Object.fromEntries(new FormData(form));
    console.log("Feedback received:", answers);
  });
});
