/* ==============================
   THEME TOGGLE
============================== */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme) {

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

} else {

    document.documentElement.setAttribute(
        "data-theme",
        "light"
    );

}


// Update button text
function updateThemeButton() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeToggle.textContent = "Light mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.textContent = "Dark mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Initial button state
updateThemeButton();


// Change theme when clicked
themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    // Remember theme choice
    localStorage.setItem(
        "portfolio-theme",
        newTheme
    );

    updateThemeButton();

});


/* ==============================
   MOBILE NAVIGATION
============================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close menu
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu when a link is clicked
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* ==============================
   FADE IN ON SCROLL
============================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


if (prefersReducedMotion) {

    // Show everything immediately
    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

} else {

    // Observe sections while scrolling
    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    // Animate only once
                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach((element) => {

        observer.observe(element);

    });

}


/* ==============================
   CURRENT YEAR
============================== */

// Keep copyright year updated
const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Gudla Kalyani. All rights reserved.`;

}