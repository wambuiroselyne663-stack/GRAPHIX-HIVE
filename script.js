// ==========================
// DOM READY
// ==========================
document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // SMOOTH SCROLL
    // ==========================
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

            // Close mobile menu after click
            document.querySelector("nav").classList.remove("show");
        });
    });

    // ==========================
    // ACTIVE NAV LINK ON SCROLL
    // ==========================
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href").includes(currentSection)) {
                link.classList.add("active");
            }
        });
    });

    // ==========================
    // MOBILE MENU TOGGLE
    // ==========================
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("show");
    });

    // ==========================
    // HEADER SHADOW ON SCROLL
    // ==========================
    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.6)";
        } else {
            header.style.boxShadow = "none";
        }
    });

    // ==========================
    // SCROLL REVEAL ANIMATION
    // ==========================
    const revealElements = document.querySelectorAll(".card, #about p, #contact form");

    // Initial state
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all 0.6s ease";
    });

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);

    // ==========================
    // CONTACT FORM HANDLER
    // ==========================
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Simple feedback (frontend only)
        alert("✅ Message sent successfully!");

        // Reset form
        form.reset();
    });

});

// ==========================
// GLOBAL FUNCTION (BUTTON)
// ==========================
function scrollToSection(id) {
    const section = document.getElementById(id);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Make accessible globally
window.scrollToSection = scrollToSection;
// PROFILE SCROLL ANIMATION
const profileCard = document.querySelector(".profile-card");

if (profileCard) {
    profileCard.style.opacity = "0";
    profileCard.style.transform = "translateY(40px)";
    profileCard.style.transition = "all 0.6s ease";

    const revealProfile = () => {
        const position = profileCard.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight * 0.85) {
            profileCard.style.opacity = "1";
            profileCard.style.transform = "translateY(0)";
        }
    };

    window.addEventListener("scroll", revealProfile);
    window.addEventListener("load", revealProfile);
}const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    if(!form.email.value || !form.message.value){
        e.preventDefault();
        alert("Please fill in all fields");
    } else {
        alert("Message sent!");
    }
});