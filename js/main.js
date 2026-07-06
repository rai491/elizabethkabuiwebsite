(() => {
  "use strict";

  // Sticky header: transparent at top, solid after scrolling
  const header = document.getElementById("site-header");
  const setHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMobile = document.getElementById("nav-mobile");
  navToggle.addEventListener("click", () => {
    const isOpen = navMobile.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  navMobile.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMobile.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    });
  });

  // Fade-in on scroll
  const fadeEls = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    fadeEls.forEach((el) => observer.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Services accordion
  const serviceToggles = document.querySelectorAll(".service-row");
  serviceToggles.forEach((toggle) => {
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = isOpen ? "0px" : `${panel.scrollHeight}px`;
    });
  });
  window.addEventListener("resize", () => {
    serviceToggles.forEach((toggle) => {
      if (toggle.getAttribute("aria-expanded") === "true") {
        const panel = document.getElementById(toggle.getAttribute("aria-controls"));
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // Contact form — prototype only, no real submission (not present on every page)
  const contactForm = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      formNote.textContent = "Thank you — this is a prototype form, so no message was actually sent.";
      formNote.classList.add("success");
      contactForm.reset();
    });
  }

  // Newsletter form — prototype only, no real submission
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      newsletterForm.reset();
    });
  }
})();
