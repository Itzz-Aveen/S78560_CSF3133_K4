/* Progress bar for the sign-up form  */

// Get the elements we need
const form = document.getElementById("signupForm");
const fields = form.querySelectorAll("input, select");   // the 4 form fields
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Count the filled fields and update the bar (each field = 25%)
function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });

    const percent = filled * 25;
    bar.style.width = percent + "%";
    percentText.textContent = percent + "%";

    // Show the message only when every field is filled
    if (percent === 100) {
        message.textContent = "Ready to submit!";
    } else {
        message.textContent = "";
    }
}

// Re-check whenever the user types (input) or picks an option (change)
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// When the form is submitted: thank the user and clear the form
form.addEventListener("submit", function (event) {
    event.preventDefault();               // stop the page from reloading
    form.reset();
    updateProgress();
    message.textContent = "Thank you for joining KampusFit!";
});


/*  Contact button on the profile card  */
document.getElementById("contactBtn").addEventListener("click", function () {
    // Opens the user's e-mail app with the coach's address
    window.location.href = "mailto:coach@kampusfit.example";
});
