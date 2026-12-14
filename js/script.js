// CONTACT FORM FUNCTIONALITY
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        formMessage.textContent =
        "Thank you for contacting PRAAKRITHI! We will get back to you soon.";
        contactForm.reset();

});