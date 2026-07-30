

const typingElement = document.querySelector(".typing");

const words = [
    "Data Scientist",
    "Full Stack Developer",
    "Python Programmer",
    "AI Enthusiast",
    "Computer Science Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// ===============================
// Project Modal
// ===============================

function openModal(id) {

    document.getElementById(id).style.display = "block";

    document.body.style.overflow = "hidden";

}

function closeModal(id) {

    document.getElementById(id).style.display = "none";

    document.body.style.overflow = "auto";

}

window.onclick = function (event) {

    const modals = document.querySelectorAll(".modal");

    modals.forEach((modal) => {

        if (event.target === modal) {

            modal.style.display = "none";

            document.body.style.overflow = "auto";

        }

    });

};


// ===============================
// Scroll To Top Button
// ===============================

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.style.display = "block";

    }

    else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===============================
// Mobile Menu
// ===============================

const menuBtn = document.querySelector(".menu-btn");

const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    }

    else {

        nav.style.display = "flex";

        nav.style.flexDirection = "column";

        nav.style.position = "absolute";

        nav.style.top = "80px";

        nav.style.right = "30px";

        nav.style.background = "#111b34";

        nav.style.padding = "20px";

        nav.style.borderRadius = "15px";

        nav.style.gap = "18px";

        nav.style.boxShadow = "0 0 20px rgba(0,229,255,.4)";

    }

});


// ===============================
// Close Menu After Clicking Link
// ===============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768) {

            nav.style.display = "none";

        }

    });

});


// ===============================
// Smooth Fade Animation
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(70px)";

    section.style.transition = "1s";

    observer.observe(section);

});


// ===============================
// Active Navbar Link
// ===============================

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        const height = section.clientHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ===============================
// Console Message
// ===============================

console.log("🚀 Portfolio Loaded Successfully!");