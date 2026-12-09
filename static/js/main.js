// Portfolio ke chhote kaam: theme, menu, scroll animation, saal, email copy.

// ----- Theme (dark / light) — pasand yaad rehti hai -----
var savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}
document.querySelectorAll(".theme-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-theme");
    var next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
});

// ----- Footer me current year -----
document.getElementById("year").textContent = new Date().getFullYear();

// ----- Mobile menu kholna / band karna -----
var menuBtn = document.getElementById("menu-btn");
var navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// ----- Scroll par fade-in animation -----
var revealItems = document.querySelectorAll(".reveal");
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Ek saath aane wale cards thodi-thodi der se dikhen (stagger)
var groups = {};
revealItems.forEach(function (el) {
  var parent = el.parentElement;
  var key = parent ? parent.className : "root";
  groups[key] = (groups[key] || 0) + 1;
  el.style.transitionDelay = ((groups[key] - 1) % 4) * 80 + "ms";
  observer.observe(el);
});

// ----- Email copy button -----
var copyBtn = document.querySelector(".copy-email");
if (copyBtn) {
  copyBtn.addEventListener("click", function () {
    var email = copyBtn.getAttribute("data-email");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(function () {
        copyBtn.setAttribute("aria-label", "Copy ho gaya");
        setTimeout(function () { copyBtn.setAttribute("aria-label", "Email copy karo"); }, 1500);
      });
    }
  });
}
