// Mobile navigation toggle for small screens
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const preloader = document.getElementById("preloader");
const brandLetters = document.querySelectorAll(".brand-letter");

// Quick cinematic preloader at page start
window.addEventListener("load", () => {
  document.body.classList.remove("is-loading");
  document.body.classList.add("is-loaded");

  if (preloader) {
    setTimeout(() => {
      preloader.remove();
    }, 650);
  }
});

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  // Close mobile menu after selecting a section
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}

// Demo feedback form: no backend, only visual confirmation
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Сообщение отправлено");
    feedbackForm.reset();
  });
}

// Reveal animation when blocks enter the viewport
const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

// Slight 3D parallax effect for hero floating cards
const heroVisual = document.getElementById("heroVisual");

if (heroVisual) {
  const floatingCards = heroVisual.querySelectorAll(".hero-float");

  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    floatingCards.forEach((card, index) => {
      const intensity = (index + 1) * 6;
      const rotateY = x * intensity;
      const rotateX = -y * intensity;
      card.style.transform = `translateY(0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  });

  heroVisual.addEventListener("mouseleave", () => {
    floatingCards.forEach((card) => {
      card.style.transform = "";
    });
  });
}

// Dynamic logo letters: color/style and glyph swap loop
if (brandLetters.length > 0) {
  const styleClasses = ["style-neon", "style-solid", "style-outline", "style-glow"];
  const altMap = {
    P: ["P", "Р"],
    R: ["R", "Я"],
    O: ["O", "0", "О"],
    M: ["M", "М"],
    T: ["T", "Т", "7"],
    A: ["A", "А", "Λ"],
  };

  setInterval(() => {
    brandLetters.forEach((letter, index) => {
      const nextClass = styleClasses[(Math.floor(Math.random() * styleClasses.length) + index) % styleClasses.length];
      styleClasses.forEach((className) => letter.classList.remove(className));
      letter.classList.add(nextClass, "is-pulse");

      const base = letter.dataset.alt ? letter.dataset.alt.toUpperCase() : letter.textContent.trim().toUpperCase();
      const variants = altMap[base] || [base];
      letter.textContent = variants[Math.floor(Math.random() * variants.length)];

      setTimeout(() => letter.classList.remove("is-pulse"), 520);
    });
  }, 900);
}
