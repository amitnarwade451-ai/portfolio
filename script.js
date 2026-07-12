// ===============================
// Smooth Scroll for Navigation
// ===============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });
});

// ===============================
// Hero Button
// ===============================

const heroBtn = document.querySelector(".hero button");

heroBtn.addEventListener("click", () => {

    const portfolio = document.querySelector("#projects");

    if (portfolio) {
        portfolio.scrollIntoView({
            behavior: "smooth"
        });
    }

});

// ===============================
// Header Shadow on Scroll
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(0,0,0,0.85)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.5)";

    } else {

        header.style.background = "rgba(0,0,0,.45)";
        header.style.boxShadow = "none";

    }

});

// ===============================
// Fade-in Animation
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(".hidden");

hiddenElements.forEach(el => observer.observe(el));

// ===============================
// Typing Effect
// ===============================

const text = "Creating Immersive Worlds with Blender.";

let index = 0;

const typing = document.createElement("h2");

typing.classList.add("typing");

document.querySelector(".hero-text").appendChild(typing);

function typeWriter() {

    if (index < text.length) {

        typing.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 70);

    }

}

typeWriter();





const buttons = document.querySelectorAll(".overlay button");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

const id=button.dataset.project;

window.open(`images/project${id}.jpg`);

});

});


// ===============================
// Contact Form
// ===============================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your message has been sent successfully.");

    contactForm.reset();

});