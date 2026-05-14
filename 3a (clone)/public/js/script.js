// Wait Until Page Loads
document.addEventListener("DOMContentLoaded", () => {

    console.log("Website Loaded Successfully!");

    // Select Button
    const button = document.querySelector("button");

    // Button Click Event
    button.addEventListener("click", () => {

        alert("Welcome to Node.js Static Website!");
    });

});