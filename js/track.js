// track.js - Handles courier tracking logic

// Wait for the DOM to load before attaching event listeners
// This ensures all HTML elements are available before we try to access them
document.addEventListener('DOMContentLoaded', function() {
    // Get references to the form and status display element
    // We use getElementById to select elements by their id attribute
    const trackForm = document.getElementById('trackForm');
    const statusDisplay = document.getElementById('statusDisplay');

    // Add event listener for form submission
    // 'submit' event fires when the form is submitted (button clicked or enter pressed)
    trackForm.addEventListener('submit', function(event) {
        // Prevent the default form submission behavior
        // This stops the page from reloading, allowing us to handle it with JavaScript
        event.preventDefault();

        // Get the courier ID from the input field
        // .value gets the text entered, .trim() removes leading/trailing whitespace
        const courierId = document.getElementById('courierId').value.trim();

        // Simulate tracking by checking against hardcoded courier statuses
        // In a real app, this would fetch data from a backend API using fetch() or XMLHttpRequest
        // We use a simple if-else chain to mimic a database lookup
        let status = '';
        if (courierId === '12345') {
            // Courier 12345 is in transit via air
            status = 'In Transit (Air)';
        } else if (courierId === '67890') {
            // Courier 67890 has been delivered
            status = 'Delivered';
        } else if (courierId === '11111') {
            // Courier 11111 is in transit via road
            status = 'In Transit (Road)';
        } else {
            // If the ID doesn't match any known couriers, it's invalid
            status = 'Invalid Courier ID';
        }

        // Display the status in the statusDisplay div
        // Use template literals (`) to insert the status variable into the string
        statusDisplay.textContent = `Courier Status: ${status}`;
        // Change the text color based on the status
        // Ternary operator: condition ? true_value : false_value
        statusDisplay.style.color = status === 'Invalid Courier ID' ? 'red' : 'green';
    });
});