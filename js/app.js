import { initI18n, t } from "./i18n.js";
import { initEnvelope } from "./envelope.js";
import { initAnimations } from "./animations.js";
import { initRSVP } from "./rsvp.js";
import { initClipboard } from "./clipboard.js";
import { initHeroVideo } from "./hero-video.js";

if (history.scrollRestoration) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {
  initI18n();
  initEnvelope();
  initAnimations();
  initRSVP();
  initClipboard();
  initHeroVideo();
  initMobileMenu();
  initNavbarScroll();
  initCountdown();
  initFAQ();
  initContributionAccordion();
  initFlipCards();
});

function initMobileMenu() {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }
}

function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

function initCountdown() {
  const countdownDate = new Date("June 26, 2027 18:30:00").getTime();
  const countdownEl = document.getElementById("countdown");

  if (!countdownEl) return;

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
            <div class="countdown-item"><span>${days}</span> ${t("countdown.days")}</div>
            <div class="countdown-item"><span>${hours}</span> ${t("countdown.hours")}</div>
            <div class="countdown-item"><span>${minutes}</span> ${t("countdown.minutes")}</div>
            <div class="countdown-item"><span>${seconds}</span> ${t("countdown.seconds")}</div>
        `;

    if (distance < 0) {
      clearInterval(timer);
      countdownEl.textContent = t("countdown.weddingDay");
    }
  };

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown();
  document.addEventListener("languagechange", updateCountdown);
}

function initFlipCards() {
  document.querySelectorAll(".flip-card").forEach((card) => {
    const toggle = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      toggle();
    });
    card.addEventListener("keydown", (event) => {
      if (event.target !== card) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
}

function initFAQ() {
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.parentElement;
      item.classList.toggle("active");
      const span = trigger.querySelector(".faq-icon");
      if (span) {
        span.textContent = item.classList.contains("active") ? "-" : "+";
      }
    });
  });
}

function initContributionAccordion() {
  const contributionTriggers = document.querySelectorAll(".contribution-trigger");
  contributionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".contribution-item");
      item.classList.toggle("active");
      const icon = trigger.querySelector(".contribution-icon");
      if (icon) {
        icon.textContent = item.classList.contains("active") ? "−" : "+";
      }
    });
  });
}
