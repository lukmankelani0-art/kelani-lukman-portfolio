"use strict";

// Mobile navigation
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", function () {
  var isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
}); // Close the mobile menu after choosing a section

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
}); // Current year in the footer

document.getElementById("year").textContent = new Date().getFullYear(); // Reveal cards as they enter the viewport

var revealElements = document.querySelectorAll(".skill-card, .project-card, .contact-card, .education-card, .about-grid");

if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(function (entries, currentObserver) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });
  revealElements.forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
  });
}
//# sourceMappingURL=script.dev.js.map
