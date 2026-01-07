// login.js - Handles login form validation and redirection

// Wait for the DOM to load before attaching event listeners
// This ensures all HTML elements are available before we try to access them
document.addEventListener('DOMContentLoaded', function() {
    // Get references to the form and error message element
    // We use getElementById to select elements by their id attribute
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // Add event listener for form submission
    // 'submit' event fires when the form is submitted (button clicked or enter pressed)
    loginForm.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior
        // This stops the page from reloading, allowing us to handle it with JavaScript
        event.preventDefault();

        // Get the values from the input fields
        // .value gets the text entered, .trim() removes leading/trailing whitespace
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Simple validation: Check if username and password match hardcoded values
        // In a real app, this would be checked against a backend server via API call
        // For demo purposes, we use hardcoded credentials: admin/password
        if (username === 'admin' && password === 'password') {
            // If credentials are correct, redirect to the tracking page
            // window.location.href changes the current page URL
            window.location.href = 'track.html';
        } else {
            // If credentials are incorrect, display an error message
            // Set the textContent of the error div to show the message
            errorMessage.textContent = 'Invalid username or password. Please try again.';
        }
    });
});