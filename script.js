
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navlinks");

menuToggle.addEventListener("click", function () {

    // Show or hide the navigation links
    navLinks.classList.toggle("active");

    // Update the accessibility state
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close the mobile menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// 2. DARK AND LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");

// Check whether a theme was previously selected
const savedTheme = localStorage.getItem("portfolioTheme");

// Apply the saved theme
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}


// Change the theme when the button is clicked

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    // Check the current theme
    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {

        themeToggle.textContent = "☾";

        localStorage.setItem("portfolioTheme", "light");

    } else {

        themeToggle.textContent = "☀";

        localStorage.setItem("portfolioTheme", "dark");

    }

});


// =====================================
// 3. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the information entered by the visitor
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check whether all fields contain information
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all the fields.";

        return;

    }


    // Display a successful validation message
    formMessage.textContent =
        "Thank you, " + name +
        "! Your message has been recorded in this demo form.";


    // Clear the form after submission
    contactForm.reset();

});


// =====================================
// 4. AUTOMATIC COPYRIGHT YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();
