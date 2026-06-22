// JavaScript code for form validation

// Retrieve the form and input field
const form = document.getElementById("myForm");
const inputField = document.getElementById("inputField");

// Add a submit event listener
form.addEventListener("submit", function(event) {

    // Prevent form from submitting automatically
    event.preventDefault();

    // Retrieve the input field value
    const inputValue = inputField.value;

    // Regular expression pattern for alphanumeric input
    const alphaNumPattern = /^[a-zA-Z0-9]+$/;

    // Check if the input value matches the pattern
    if (alphaNumPattern.test(inputValue)) {

        // Valid input: display confirmation
        alert("Success! Form submitted successfully.");

    } else {

        // Invalid input: display error message
        alert("Error: Input must contain only letters and numbers.");
    }
});