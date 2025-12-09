// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
    }
  });
}

// Highlight active nav link based on current path
const currentPath = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPath || (href === "index.html" && currentPath === "")) {
    link.classList.add("active");
  }
});

// Fade-in on scroll
const fades = document.querySelectorAll(".fade");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

fades.forEach((el) => observer.observe(el));

// Hero intro animation on page load
const heroBlocks = document.querySelectorAll(".hero-animate");
if (heroBlocks.length) {
  heroBlocks.forEach((block, index) => {
    block.style.transitionDelay = `${index * 80}ms`;
    requestAnimationFrame(() => {
      block.classList.add("ready");
    });
  });
}

// Simple form handler placeholder
const contactForm = document.querySelector("form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! We will respond shortly.");
  });
}
