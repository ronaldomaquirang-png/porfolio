// Mobile navigation
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Subtle entrance animations
const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => revealObserver.observe(item));

// Highlight the navigation section currently in view
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// Open featured project images in a simple local preview
const projectModal = document.querySelector("#project-modal");
const projectModalImage = projectModal.querySelector("img");
const projectModalTitle = projectModal.querySelector("#project-modal-title");
const projectModalClose = projectModal.querySelector(".project-modal-close");

function openProjectPreview(card) {
  const image = card.querySelector("img");
  projectModalImage.src = image.src;
  projectModalImage.alt = image.alt;
  projectModalTitle.textContent = card.dataset.projectTitle;
  projectModal.hidden = false;
  projectModalClose.focus();
}

function closeProjectPreview() {
  projectModal.hidden = true;
  projectModalImage.src = "";
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => openProjectPreview(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectPreview(card);
    }
  });
});

projectModalClose.addEventListener("click", closeProjectPreview);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProjectPreview();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !projectModal.hidden) closeProjectPreview();
});
