
// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem("theme", isLight ? "light" : "dark");

    themeToggle.innerHTML = isLight
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    lucide.createIcons();

});


// LOAD SAVED THEME

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");

    themeToggle.innerHTML = '<i data-lucide="sun"></i>';

}


// TYPING ANIMATION

const roles = [
    "Java Developer",
    "Web Developer",
    "Problem Solver",
    "Computer Science Student"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typingEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1300;

    } else if (deleting && characterIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typingEffect, speed);

}

typingEffect();


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

    });

});


// ICONS

lucide.createIcons();
