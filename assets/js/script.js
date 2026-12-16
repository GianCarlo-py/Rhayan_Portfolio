/* =====================================================
   PORTFOLIO SCRIPT
   1. Mobile menu
   2. Typing animation
   3. Scroll animation
   4. Footer year
   5. Contact form (EmailJS)
   ===================================================== */


/* ---------- 1. Mobile menu ---------- */
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

// Open / close the menu when the hamburger is clicked
hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close the menu after clicking a link
document.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});


/* ---------- 2. Typing animation (Home section) ---------- */
// TODO: change the words to whatever you want to show
if (typeof Typed !== "undefined") {
    new Typed(".auto-type", {
        strings: ["Web Developer", "Gamer", "Lifelong Learner"],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1500,
        loop: true
    });
}


/* ---------- 3. Scroll animation ---------- */
// When an element with the class "fade-in" enters the screen, we add "show"
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".fade-in").forEach(function (item) {
    observer.observe(item);
});


/* ---------- 4. Footer year ---------- */
document.querySelector("#year").textContent = new Date().getFullYear();


/* ---------- 5. Contact form (EmailJS) ---------- */
// HOW TO SET UP (free):
//   1. Make an account at https://www.emailjs.com
//   2. Add an Email Service  -> copy the Service ID
//   3. Create an Email Template that uses {{name}}, {{email}}, {{subject}}, {{message}}
//      -> copy the Template ID
//   4. Go to Account -> copy your Public Key
// TODO: paste your own keys below
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

const form = document.querySelector("#contact-form");
const statusText = document.querySelector("#form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    // If the keys are not filled in yet, tell the visitor kindly
    if (PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
        statusText.textContent = "The contact form is not set up yet. Please email me directly instead.";
        return;
    }

    statusText.textContent = "Sending...";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
        .then(function () {
            statusText.textContent = "Thank you! Your message has been sent.";
            form.reset();   // clear the form
        })
        .catch(function () {
            statusText.textContent = "Sorry, something went wrong. Please try again later.";
        });
});
