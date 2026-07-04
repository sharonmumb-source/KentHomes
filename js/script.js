/*====================================================
KENT HOMES
Premium JavaScript
Part 1
Navigation & Navbar
Designed for Mumbi Digital Solutions
====================================================*/


//====================================================
// MOBILE NAVIGATION
//====================================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (icon.classList.contains("fa-bars")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");

        } else {

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

}


//====================================================
// CLOSE MOBILE MENU WHEN LINK IS CLICKED
//====================================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks.classList.contains("active")) {

            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

});


//====================================================
// STICKY NAVBAR
//====================================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


//====================================================
// SMOOTH SCROLLING
//====================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});
//====================================================
// SCROLL REVEAL ANIMATION
//====================================================

const revealElements = document.querySelectorAll(
    ".property-card, .feature-card, .about, .step-card, .location-card, .testimonial-card, .office-info, .office-map, .contact-info, .contact-form"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


//====================================================
// FAVOURITE PROPERTY BUTTON
//====================================================

document.querySelectorAll(".favorite").forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        icon.classList.toggle("far");
        icon.classList.toggle("fas");

    });

});


//====================================================
// BACK TO TOP BUTTON
//====================================================

const backTop = document.querySelector(".back-top");

window.addEventListener("scroll", () => {

    if (!backTop) return;

    if (window.scrollY > 500) {

        backTop.classList.add("active");

    } else {

        backTop.classList.remove("active");

    }

});

if (backTop) {

    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


//====================================================
// CURRENT YEAR
//====================================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


//====================================================
// PAGE LOADED
//====================================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});