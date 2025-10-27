document.addEventListener("DOMContentLoaded", () => {
  // AOS animation
  AOS.init({ duration: 800, once: true });

  // Typed.js animation
  new Typed("#typedText", {
    strings: [
      "I’m a Front-End Developer 💻",
      "I build modern, fast UIs ⚡",
      "I love Tailwind CSS 💙",
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
  });

  // === Theme Toggle ===
const themeToggle = document.querySelector(".theme-toggle");
const html = document.documentElement;

// Keep last mode
if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.removeItem("theme");
  }
});


  // Mobile menu toggle
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});
