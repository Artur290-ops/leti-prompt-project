// Mobile navigation toggle for small screens
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const preloader = document.getElementById("preloader");
const brandLetters = document.querySelectorAll(".brand-letter");
const scrollProgress = document.getElementById("scrollProgress");
const heroGrid = document.querySelector(".hero-grid");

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
  revealElements.forEach((element, index) => {
    const delay = (index % 6) * 70;
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  });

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

// Active menu state and top scroll progress line
const navLinks = mainNav ? [...mainNav.querySelectorAll("a[href^='#']")] : [];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const updateScrollEffects = () => {
  const doc = document.documentElement;
  const scrollable = doc.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }

  if (sections.length === 0 || navLinks.length === 0) return;

  if (heroGrid) {
    const heroShift = Math.min(26, window.scrollY * 0.06);
    heroGrid.style.setProperty("--hero-shift", `${heroShift}px`);
  }

  let currentId = sections[0].id;
  sections.forEach((section) => {
    const top = section.offsetTop - 130;
    if (window.scrollY >= top) currentId = section.id;
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", target === currentId);
  });
};

window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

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

// Magnetic hover for interactive elements
const magneticElements = document.querySelectorAll(".btn, .tool-chip, .nav a");

magneticElements.forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

// Rich entrance choreography for existing cards/steps only
const motionTargets = document.querySelectorAll(
  ".panel, .feature-card, .price-card, .team-card, .step, .grant-tile, .tool-chip"
);

if (motionTargets.length > 0) {
  const motionModes = ["motion-left", "motion-right", "motion-zoom"];
  motionTargets.forEach((element, index) => {
    element.classList.add("motion-item", motionModes[index % motionModes.length]);
    element.style.setProperty("--motion-delay", `${(index % 5) * 80}ms`);
  });

  const motionObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-in");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );

  motionTargets.forEach((element) => motionObserver.observe(element));
}

// Mouse-driven tilt for cards to create stylish "flip-like" motion
const tiltTargets = document.querySelectorAll(".feature-card, .price-card, .team-card, .panel, .step");

tiltTargets.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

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
