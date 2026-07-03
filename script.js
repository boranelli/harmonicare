// Menu mobile
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

// Header sólido ao rolar
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.style.background = window.scrollY > 40
    ? "rgba(4, 4, 4, 0.92)"
    : "rgba(4, 4, 4, 0.72)";
});

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => observer.observe(el));

// Slider de comparação antes/depois
document.querySelectorAll(".ba-slider").forEach((slider) => {
  const before = slider.querySelector(".ba-before");
  const divider = slider.querySelector(".ba-divider");
  const range = slider.querySelector(".ba-range");

  const update = (value) => {
    before.style.width = value + "%";
    divider.style.left = value + "%";
  };

  range.addEventListener("input", (e) => update(e.target.value));
  update(range.value);
});
