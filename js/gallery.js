document.addEventListener("DOMContentLoaded", () => {
initLightbox();
initFaqAccordion();
});

function initLightbox() {
const modal = document.getElementById("lightbox-modal");
const triggers = Array.from(document.querySelectorAll(".lightbox-trigger"));
if (!modal || triggers.length === 0) return;

const imgEl = document.getElementById("lightbox-image");
const captionEl = document.getElementById("lightbox-caption");
const closeBtn = modal.querySelector(".lightbox-close");
const prevBtn = modal.querySelector(".lightbox-prev");
const nextBtn = modal.querySelector(".lightbox-next");
const backdrop = modal.querySelector(".lightbox-backdrop");

let currentIndex = 0;
let lastFocused = null;

function openAt(index) {
currentIndex = (index + triggers.length) % triggers.length;
const trigger = triggers[currentIndex];
const thumb = trigger.querySelector("img");

imgEl.src = trigger.dataset.full || (thumb ? thumb.getAttribute("src") : "");
imgEl.alt = thumb ? thumb.alt : "Expanded gallery image";
captionEl.textContent = trigger.dataset.caption || (thumb ? thumb.alt : "");

lastFocused = document.activeElement;
modal.hidden = false;
document.body.style.overflow = "hidden";
closeBtn?.focus();
}

function closeModal() {
modal.hidden = true;
document.body.style.overflow = "";
imgEl.src = "";
if (lastFocused && typeof lastFocused.focus === "function") {
lastFocused.focus();
}
}

triggers.forEach((btn, idx) => {
btn.addEventListener("click", () => openAt(idx));
});

closeBtn?.addEventListener("click", closeModal);
backdrop?.addEventListener("click", closeModal);
prevBtn?.addEventListener("click", () => openAt(currentIndex - 1));
nextBtn?.addEventListener("click", () => openAt(currentIndex + 1));

document.addEventListener("keydown", (e) => {
if (modal.hidden) return;
if (e.key === "Escape") closeModal();
if (e.key === "ArrowLeft") openAt(currentIndex - 1);
if (e.key === "ArrowRight") openAt(currentIndex + 1);
});
}

function initFaqAccordion() {
const buttons = document.querySelectorAll(".faq-trigger");
if (buttons.length === 0) return;

buttons.forEach((btn) => {
const panelId = btn.getAttribute("aria-controls");
const panel = panelId ? document.getElementById(panelId) : null;
if (!panel) return;

btn.addEventListener("click", () => {
  const expanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!expanded));
  panel.hidden = expanded;
});
});
}