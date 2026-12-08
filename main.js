/**
 * G.T. College (優才書院) — Main Client Script
 * Handles:
 *  1. GTM / GA4 dataLayer tracking (whatsapp_click)
 *  2. Hero Explore Slider (gtcollege.edu.hk style)
 *  3. Mobile navigation & dropdown menus
 *  4. FAQ accordions, Subject/News filters, Forms, and Scroll-to-Top
 */

(function () {
  "use strict";

  window.dataLayer = window.dataLayer || [];

  /* 1. GTM / GA4 Event: whatsapp_click */
  function initWhatsAppTracking() {
    var waLinks = document.querySelectorAll('a[href*="wa.me"], [data-track="whatsapp"]');
    waLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var locationLabel = link.getAttribute("data-wa-location") || "general_whatsapp_link";
        window.dataLayer.push({
          event: "whatsapp_click",
          event_category: "engagement",
          event_label: locationLabel,
          whatsapp_number: "852-6542xxxx",
          link_url: link.getAttribute("href") || "",
          page_path: window.location.pathname,
          page_title: document.title
        });
      });
    });
  }

  /* 2. Hero Explore Slider */
  function initHeroSlider() {
    var slides = document.querySelectorAll(".hero-slide");
    var dots = document.querySelectorAll(".slider-dot");
    var prevBtn = document.querySelector("[data-slider-prev]");
    var nextBtn = document.querySelector("[data-slider-next]");
    if (!slides.length) return;

    var current = 0;
    function showSlide(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === current); });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === current); });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { showSlide(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showSlide(current + 1); });
    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { showSlide(i); });
    });

    setInterval(function () { showSlide(current + 1); }, 6500);
  }

  /* 3. Mobile Navigation & Dropdowns */
  function initNavigation() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    var dropdownParents = document.querySelectorAll(".nav-item.has-dropdown > .nav-link");
    dropdownParents.forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        if (window.innerWidth <= 860) {
          e.preventDefault();
          trigger.parentElement.classList.toggle("open");
        }
      });
    });
  }

  /* 4. FAQ Accordion */
  function initAccordions() {
    document.querySelectorAll(".faq-question").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        var sign = btn.querySelector(".faq-sign");
        if (sign) sign.textContent = isOpen ? "−" : "+";
      });
    });
  }

  /* 5. Category Filters */
  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
      var items = document.querySelectorAll(bar.getAttribute("data-filter-group"));
      var buttons = bar.querySelectorAll(".filter-btn");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          var filter = btn.getAttribute("data-filter");
          items.forEach(function (item) {
            var cat = item.getAttribute("data-category") || "";
            item.style.display = (filter === "all" || cat.indexOf(filter) !== -1) ? "" : "none";
          });
        });
      });
    });
  }

  /* 6. Static Form Handler */
  function initForms() {
    document.querySelectorAll("form[data-static-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var status = form.querySelector(".form-status");
        window.dataLayer.push({
          event: "form_submit_attempt",
          form_name: form.getAttribute("data-static-form") || "enquiry_form",
          page_path: window.location.pathname
        });
        if (status) {
          status.className = "form-status success";
          status.textContent =
            "Thank you. Your submission has been received by our Admissions & General Office. For urgent enquiries, please message us on WhatsApp (852-6542xxxx).";
        }
        form.reset();
      });
    });
  }

  /* 7. Scroll to Top */
  function initScrollTop() {
    var btn = document.querySelector(".scroll-top-btn");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("visible", window.scrollY > 320);
    });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppTracking();
    initHeroSlider();
    initNavigation();
    initAccordions();
    initFilters();
    initForms();
    initScrollTop();
  });
})();
