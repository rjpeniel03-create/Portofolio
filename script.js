// ===== Terminal typing effect (hero signature element) =====
const typedLine = document.getElementById("typedLine");
const roles = ["développeur.web()", "curieux(true)", "disponible = oui"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typedLine) return;
  const current = roles[roleIndex];

  if (!deleting) {
    typedLine.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    typedLine.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

// ===== Mobile menu toggle =====
const burger = document.getElementById("navBurger");
const navLinks = document.querySelector(".nav-links");
const navCta = document.querySelector(".nav-cta");

if (burger) {
  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!isOpen));
    navLinks.style.display = isOpen ? "none" : "flex";
    navCta.style.display = isOpen ? "none" : "inline-block";
    if (!isOpen) {
      navLinks.style.flexDirection = "column";
      navLinks.style.position = "absolute";
      navLinks.style.top = "64px";
      navLinks.style.left = "0";
      navLinks.style.right = "0";
      navLinks.style.background = "#F6F7FA";
      navLinks.style.padding = "24px 32px";
      navLinks.style.gap = "16px";
      navLinks.style.borderBottom = "1px solid #E1E4EA";
    }
  });

  // Close mobile menu after clicking a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 720) {
        navLinks.style.display = "none";
        navCta.style.display = "none";
        burger.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// ===== Contact form (front-end only placeholder) =====
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // TODO: brancher un vrai service d'envoi (Formspree, EmailJS, backend...)
    status.textContent = "Message prêt à être envoyé — branchez un service d'envoi pour l'activer.";
    form.reset();
  });
}