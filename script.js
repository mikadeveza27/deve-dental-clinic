
const appointmentForm = document.getElementById("appointmentForm");
const feedback = document.getElementById("feedback");
const dateInput = document.getElementById("date");

// Prevent selecting a past appointment date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Listen for form submission
appointmentForm.addEventListener("submit", function(event) {

    // Prevent page from reloading
    event.preventDefault();

    // Get the entered information
    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const dentist = document.getElementById("dentist").value;
    const date = document.getElementById("date").value;
    const time = document.querySelector('input[name="time"]:checked');
    const message = document.getElementById("message").value.trim();

    // Check if the appointment date is valid
    if (date < localToday) {
        feedback.innerHTML = `
            <div class="error-message">
                <strong>Invalid Appointment Date!</strong>
                <p>Please select today or a future date.</p>
            </div>
        `;
        return;
    }

    // Check if a time was selected
    if (!time) {
        feedback.innerHTML = `
            <div class="error-message">
                <strong>Missing Appointment Time!</strong>
                <p>Please select your preferred appointment time.</p>
            </div>
        `;
        return;
    }

    // Display successful confirmation
    feedback.innerHTML = `
        <div class="success-message">
            <h3>✓ Appointment Request Submitted!</h3>
            <p>Thank you, ${escapeHTML(fullname)}!</p>
            <p><strong>Contact Number:</strong> ${escapeHTML(phone)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Dental Service:</strong> ${escapeHTML(service)}</p>
            <p><strong>Preferred Dentist:</strong> ${escapeHTML(dentist)}</p>
            <p><strong>Appointment Date:</strong> ${escapeHTML(date)}</p>
            <p><strong>Appointment Time:</strong> ${escapeHTML(time.value)}</p>
            <p><strong>Additional Message:</strong> ${escapeHTML(message || "None")}</p>
            <p>We look forward to seeing you at DEVÉ Dental Clinic!</p>
            <small>This is a reservation request, not a confirmed clinic booking.</small>
        </div>
    `;

    // Clear the form after successful submission
    appointmentForm.reset();

    // Restore the minimum date
    dateInput.min = localToday;

});

// Safely display user-entered text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}
