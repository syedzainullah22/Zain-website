// ==================================
// 1. TYPING ANIMATION
// ==================================

const typingElement = document.getElementById("typing");

const roles = [
  "Aspiring AI Engineer",
  "Python Developer",
  "Technology Enthusiast",
  "Data Science Explorer",
  "Future Entrepreneur"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeText() {
  const current = roles[roleIndex];

  charIndex += deleting ? -1 : 1;

  typingElement.textContent = current.substring(0, charIndex);

  let delay = deleting ? 45 : 90;

  if (!deleting && charIndex === current.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeText, delay);
}

if (typingElement) typeText();


// ==================================
// 2. MOBILE NAVIGATION
// ==================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", opened);
  menuBtn.textContent = opened ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});


// ==================================
// 3. LIGHT / DARK THEME
// ==================================

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeBtn.textContent = theme === "light" ? "☾" : "☀";
  themeBtn.setAttribute(
    "aria-label",
    theme === "light" ? "Switch to dark theme" : "Switch to light theme"
  );
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {}

applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light")
    ? "dark"
    : "light";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {}
});


// ==================================
// 4. SCROLL PROGRESS
// ==================================

const progressBar = document.getElementById("progressBar");
const topBtn = document.getElementById("topBtn");

function updateScroll() {
  const totalHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = totalHeight > 0
    ? (window.scrollY / totalHeight) * 100
    : 0;

  progressBar.style.width = progress + "%";

  topBtn.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", updateScroll, {
  passive: true
});

updateScroll();

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ==================================
// 5. SCROLL REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("show");
  });
}


// ==================================
// 6. PROJECT DETAILS POPUPS
// ==================================

const projectData = {
  zenta: {
    title: "Zenta AI",
    description:
      "Zenta AI is an AI software project focused on intelligent assistance, business productivity and useful digital tools. The vision is to make everyday digital tasks easier through AI.",
    tags: ["Artificial Intelligence", "Software", "Productivity"]
  },

  jarvius: {
    title: "JARVIUS AI",
    description:
      "JARVIUS AI is a personal desktop assistant project. Its development explores voice interaction, AI-powered responses and desktop automation.",
    tags: ["Python", "AI", "Voice", "Automation"]
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalClose = document.getElementById("modalClose");

let lastFocusedElement = null;

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll(".details-btn").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];

    if (!project) return;

    lastFocusedElement = button;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalTags.replaceChildren();

    project.tags.forEach(tag => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose.focus();
  });
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});


// ==================================
// 7. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

// Replace this with your public contact email.
const contactEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  if (contactEmail === "YOUR_EMAIL@example.com") {
    formNote.textContent =
      "Please configure your contact email in script.js first.";
    return;
  }

  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  const subject = encodeURIComponent(
    "Portfolio message from " + name
  );

  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\n\nMessage:\n" + message
  );

  formNote.textContent = "Opening your email application...";

  window.location.href =
    `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});


// ==================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ==================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ==================================
// 9. INTERACTIVE PARTICLE BACKGROUND
// ==================================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame;
let width = 0;
let height = 0;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = reducedMotion
    ? 0
    : Math.min(75, Math.floor(width / 18));

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 0.5,
    speedX: (Math.random() - 0.5) * 0.4,
    speedY: (Math.random() - 0.5) * 0.4
  }));

  drawParticles();
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);

  const light = document.body.classList.contains("light");

  particles.forEach((particle, index) => {
    particle.x += particle.speedX;
    particle.y += particle.speedY;

    if (particle.x < 0 || particle.x > width) {
      particle.speedX *= -1;
    }

    if (particle.y < 0 || particle.y > height) {
      particle.speedY *= -1;
    }

    ctx.beginPath();
    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = light
      ? "rgba(0,120,200,0.35)"
      : "rgba(0,183,255,0.65)";

    ctx.fill();

    for (let j = index + 1; j < particles.length; j++) {
      const other = particles[j];

      const dx = particle.x - other.x;
      const dy = particle.y - other.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 105) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);

        ctx.strokeStyle = light
          ? `rgba(0,120,200,${0.13 * (1 - distance / 105)})`
          : `rgba(0,183,255,${0.2 * (1 - distance / 105)})`;

        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  });

  if (!reducedMotion) {
    animationFrame = requestAnimationFrame(drawParticles);
  }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();


// ==================================
// 10. ACTIVE NAVIGATION
// ==================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}