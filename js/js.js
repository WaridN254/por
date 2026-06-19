const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const scrollPortrait = document.querySelector(".scroll-portrait");
const sections = document.querySelectorAll(".scroll-section");
const sectionLinks = [...document.querySelectorAll(".nav-link")];

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", hamburger.classList.contains("active"));
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  toggleSwitch.checked = theme === "dark";
  localStorage.setItem("theme", theme);
}

toggleSwitch.addEventListener("change", (event) => {
  applyTheme(event.target.checked ? "dark" : "light");
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) applyTheme(savedTheme);

document.querySelector("#datee").textContent = new Date().getFullYear();

const revealSections = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.15 }
);

sections.forEach((section) => revealSections.observe(section));

const navigationSections = [...document.querySelectorAll("#About, #Services, #Projects, #contact")];
const updateCurrentLink = new IntersectionObserver(
  (entries) => {
    const currentSection = entries.find((entry) => entry.isIntersecting);
    if (!currentSection) return;

    sectionLinks.forEach((link) => {
      link.classList.toggle("is-current", link.getAttribute("href") === `#${currentSection.target.id}`);
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
);

navigationSections.forEach((section) => updateCurrentLink.observe(section));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateScrollPortrait() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

  scrollPortrait.style.setProperty("--scroll-progress", progress.toFixed(4));
  scrollPortrait.classList.toggle("is-active", window.scrollY > window.innerHeight * 0.25);
}

if (!reduceMotion) {
  window.addEventListener("scroll", updateScrollPortrait, { passive: true });
  window.addEventListener("resize", updateScrollPortrait);
  updateScrollPortrait();
}
