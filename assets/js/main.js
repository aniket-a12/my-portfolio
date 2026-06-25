/* ======================================
   ANIKETSEC CYBER PORTFOLIO JS
====================================== */


/* ============ NAVBAR SCROLL EFFECT ============ */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(0,0,0,0.95)";
        header.style.boxShadow = "0 0 20px rgba(0,255,153,0.1)";

    } else {

        header.style.background = "rgba(5,5,5,0.85)";
        header.style.boxShadow = "none";

    }

});



/* ============ SMOOTH SCROLL FIX ============ */

document.querySelectorAll("a[href^='#']").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



/* ============ SIMPLE TYPING EFFECT ============ */

const terminalText = [
    "Cybersecurity Enthusiast",
    "Penetration Tester",
    "Bug Bounty Hunter",
    "Red Team Learner"
];

let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

const heroSpan = document.querySelector(".hero h1 span");

function typeEffect() {

    if (!heroSpan) return;

    currentText = terminalText[i];

    if (isDeleting) {

        heroSpan.textContent = currentText.substring(0, j--);

    } else {

        heroSpan.textContent = currentText.substring(0, j++);

    }

    if (!isDeleting && j === currentText.length) {

        isDeleting = true;
        setTimeout(typeEffect, 1000);

        return;

    }

    if (isDeleting && j === 0) {

        isDeleting = false;
        i = (i + 1) % terminalText.length;

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();



/* ============ CARD ANIMATION ON SCROLL ============ */

const cards = document.querySelectorAll(".card, .tool, .blog-card");

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const rect = card.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

});



/* ============ INITIAL CARD STATE ============ */

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "0.6s ease";

});