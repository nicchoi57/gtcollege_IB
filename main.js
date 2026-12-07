/**
 * G.T. College (優才書院) — Main Client Script
 * Handles:
 *  1. Mobile navigation & dropdown menus
 *  2. GA4 / GTM dataLayer tracking (whatsapp_click)
 *  3. FAQ accordions, Subject/News filters, and Form submissions
 */

(function () {
  "use strict";

  // Ensure dataLayer exists for Google Tag Manager
  window.dataLayer = window.dataLayer || [];

  /* ------------------------------------------------------------------------
     1. GTM / GA4 Event: whatsapp_click
     Tracks every click on wa.me links or [data-track="whatsapp"] elements
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     2. Mobile Navigation & Dropdowns
     ------------------------------------------------------------------------ */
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
          var parent = trigger.parentElement;
          parent.classList.toggle("open");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. FAQ Accordion (admissions-faq.html)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    var questions = document.querySelectorAll(".faq-question");
    questions.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        var sign = btn.querySelector(".faq-sign");
        if (sign) sign.textContent = isOpen ? "−" : "+";
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Category Filter (subject-choices.html, news-events.html, school-calendar.html)
     ------------------------------------------------------------------------ */
  function initFilters() {
    var filterBars = document.querySelectorAll("[data-filter-group]");
    filterBars.forEach(function (bar) {
      var targetSelector = bar.getAttribute("data-filter-group");
      var buttons = bar.querySelectorAll(".filter-btn");
      var items = document.querySelectorAll(targetSelector);

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          var filter = btn.getAttribute("data-filter");

          items.forEach(function (item) {
            var cat = item.getAttribute("data-category") || "";
            if (filter === "all" || cat.indexOf(filter) !== -1) {
              item.style.display = "";
            } else {
              item.style.display = "none";
            }
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Static Form Handler (info-sessions.html & contact.html)
     ------------------------------------------------------------------------ */
  function initForms() {
    var forms = document.querySelectorAll("form[data-static-form]");
    forms.forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var status = form.querySelector(".form-status");
        var formName = form.getAttribute("data-static-form") || "enquiry_form";

        window.dataLayer.push({
          event: "form_submit_attempt",
          form_name: formName,
          page_path: window.location.pathname
        });

        if (status) {
          status.className = "form-status success";
          status.textContent =
            "Thank you. Your submission has been received by our Admissions & General Office. For urgent enquiries, please message us directly on WhatsApp (852-6542xxxx).";
        }
        form.reset();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppTracking();
    initNavigation();
    initAccordions();
    initFilters();
    initForms();
  });
})();
