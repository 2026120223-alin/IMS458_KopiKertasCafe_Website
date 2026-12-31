const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("form-status");
const dateInput = document.getElementById("date");
const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (!name || !email || !phone || !subject || !date || !message) {
        formStatus.textContent = "Please complete all required fields.";
        return;
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
    }

    // Validate phone number
    const phonePattern = /^\+?[0-9]{9,11}$/;

    if (!phonePattern.test(phone)) {
        formStatus.textContent = "Please enter a valid phone number (9-11 digits).";
        return;
    }
    
    if (!date) {
        formStatus.textContent = "Please select a reservation date.";
        return;
    }

    // Validate date    
    if (date < localDate) {
    formStatus.textContent = "Please select today or a future date.";
    return;
    }


    if (!contactForm.checkValidity()) {
        formStatus.textContent = "Please fill out the form correctly.";
        return;
    }

    // Success message
    formStatus.textContent = "Thank you, " + name +
        "! Your message has been submitted successfully.";

    contactForm.reset();

});
