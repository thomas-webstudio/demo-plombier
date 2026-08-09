const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

// Menu mobile
const menuBtn = $(".menu-btn");
const mobileMenu = $(".mobile-menu");

menuBtn?.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

$$(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

// Animations discrètes
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(el => observer.observe(el));

// Slider d'avis
const reviews = $$(".review");
let reviewIndex = 0;

function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;

  reviews.forEach((review, i) => {
    review.classList.toggle("active", i === reviewIndex);
  });

  $(".review-index").textContent = `${reviewIndex + 1} / ${reviews.length}`;
}

$(".prev-review")?.addEventListener("click", () => showReview(reviewIndex - 1));
$(".next-review")?.addEventListener("click", () => showReview(reviewIndex + 1));

// Modal devis
const modal = $(".quote-modal");
const quoteButtons = $$(".open-quote");
let selectedService = "";

function openModal(service = "") {
  selectedService = service;

  $$(".modal-services button").forEach(button => {
    button.classList.toggle("selected", button.dataset.value === service);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

quoteButtons.forEach(btn => btn.addEventListener("click", () => openModal()));

$$("[data-service]").forEach(btn => {
  btn.addEventListener("click", () => openModal(btn.dataset.service));
});

$(".close-modal")?.addEventListener("click", closeModal);
$(".modal-backdrop")?.addEventListener("click", closeModal);

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

$$(".modal-services button").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedService = btn.dataset.value;
    $$(".modal-services button").forEach(other => other.classList.remove("selected"));
    btn.classList.add("selected");
  });
});

$(".submit-quote")?.addEventListener("click", () => {
  const name = $("#quoteName").value.trim();
  const phone = $("#quotePhone").value.trim();

  if (!name || !phone) {
    alert("Pour la démo, remplis au moins le nom et le téléphone.");
    return;
  }

  alert(`Démo : demande reçue pour "${selectedService || "Autre besoin"}". Sur un vrai site, elle serait envoyée à l’artisan.`);
  closeModal();
});

// Formulaire principal
$("#contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Démo uniquement : sur un vrai site, cette demande serait envoyée à l’artisan.");
  e.target.reset();
});
