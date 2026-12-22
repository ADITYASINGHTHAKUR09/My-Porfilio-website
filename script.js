const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  const closeNav = () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeNav();
  });
}

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Active navigation highlight on scroll
const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']:not(.nav-contact)"));
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length > 0) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = `#${entry.target.id}`;
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  sections.forEach(section => navObserver.observe(section));
}

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(btn => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
      if (matches) card.classList.add("visible");
    });
  });
});

// Expandable full certifications drawer
const certToggle = document.getElementById("cert-toggle");
const allCertsPanel = document.getElementById("all-certs-panel");

if (certToggle && allCertsPanel) {
  certToggle.addEventListener("click", () => {
    const expanded = certToggle.getAttribute("aria-expanded") === "true";
    const nextState = !expanded;
    certToggle.setAttribute("aria-expanded", String(nextState));
    allCertsPanel.hidden = !nextState;
    certToggle.innerHTML = nextState
      ? 'Hide full certification list <span>↓</span>'
      : 'View all 33 certifications <span>↓</span>';
  });
}

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Contact form mailto preparation
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get("subject"));
    const body = encodeURIComponent(
      `Hello Aditya,\n\n${form.get("message")}\n\nFrom: ${form.get("name")}\nReply email: ${form.get("email")}`
    );
    window.location.href = `mailto:adityathakuruk2026@gmail.com?subject=${subject}&body=${body}`;
  });
}
