/* ============================================================
   Muktar Metal Work — main.js
   Language toggle, mobile nav, gallery filter, form validation,
   scroll reveal, back-to-top, sticky header.
   ============================================================ */

(function () {
  "use strict";

  var I18N = window.I18N || {};
  var SUPPORTED = ["en", "am", "om"];
  var STORAGE_KEY = "mmw-lang";

  /* ---------- i18n ---------- */
  function t(lang, key) {
    var dict = I18N[lang] || I18N.en;
    if (dict && key in dict) return dict[key];
    if (I18N.en && key in I18N.en) return I18N.en[key];
    return null;
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";

    document.documentElement.setAttribute("lang", lang);

    // text content
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n"));
      if (val == null) return;
      if (el.tagName === "META") {
        el.setAttribute("content", val);
      } else {
        el.textContent = val;
      }
    });

    // placeholders
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n-ph"));
      if (val != null) el.setAttribute("placeholder", val);
    });

    // toggle active button
    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function initLanguage() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var lang = saved && SUPPORTED.indexOf(saved) !== -1 ? saved : "en";

    var sw = document.getElementById("langSwitch");
    if (sw) {
      sw.addEventListener("click", function (e) {
        var btn = e.target.closest(".lang-switch__btn");
        if (!btn) return;
        applyLanguage(btn.getAttribute("data-lang"));
      });
    }
    applyLanguage(lang);
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- Sticky header shadow ---------- */
  function initHeader() {
    var header = document.getElementById("header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Active nav link on scroll ---------- */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
    var sections = links
      .map(function (l) {
        var id = l.getAttribute("href");
        return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
      })
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { obs.observe(s); });
  }

  /* ---------- Gallery filter ---------- */
  function initGallery() {
    var filters = document.getElementById("filters");
    var items = document.querySelectorAll(".gallery__item");
    if (!filters || !items.length) return;

    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      var cat = btn.getAttribute("data-filter");

      filters.querySelectorAll(".filter").forEach(function (f) {
        f.classList.toggle("is-active", f === btn);
      });

      items.forEach(function (item) {
        var show = cat === "all" || item.getAttribute("data-cat") === cat;
        item.classList.toggle("is-hidden", !show);
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll(
      ".card, .step, .gallery__item, .feature, .quote, .about__frame, .contact__form, .section__head"
    );
    els.forEach(function (el) { el.classList.add("reveal"); });

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var obs = new IntersectionObserver(
      function (entries, o) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Back to top ---------- */
  function initToTop() {
    var btn = document.getElementById("toTop");
    if (!btn) return;
    var onScroll = function () {
      btn.classList.toggle("is-visible", window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Form validation ---------- */
  function initForm() {
    var form = document.getElementById("quoteForm");
    if (!form) return;
    var status = document.getElementById("formStatus");

    function lang() { return document.documentElement.getAttribute("lang") || "en"; }

    function setError(field, msgKey) {
      var wrap = field.closest(".field");
      var small = wrap ? wrap.querySelector(".error") : null;
      if (wrap) wrap.classList.add("has-error");
      if (small) small.textContent = msgKey ? t(lang(), msgKey) : "";
    }
    function clearError(field) {
      var wrap = field.closest(".field");
      var small = wrap ? wrap.querySelector(".error") : null;
      if (wrap) wrap.classList.remove("has-error");
      if (small) small.textContent = "";
    }

    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phoneRe = /^[+()\-\s0-9]{7,}$/;

    function validate() {
      var ok = true;
      var name = form.elements.name;
      var phone = form.elements.phone;
      var email = form.elements.email;
      var message = form.elements.message;

      [name, phone, email, message].forEach(clearError);

      if (!name.value.trim()) { setError(name, "form.errRequired"); ok = false; }
      if (!phone.value.trim()) { setError(phone, "form.errRequired"); ok = false; }
      else if (!phoneRe.test(phone.value.trim())) { setError(phone, "form.errPhone"); ok = false; }
      if (email.value.trim() && !emailRe.test(email.value.trim())) { setError(email, "form.errEmail"); ok = false; }
      if (!message.value.trim()) { setError(message, "form.errRequired"); ok = false; }

      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (status) { status.textContent = ""; status.className = "form__status"; }
      if (!validate()) return;

      if (status) {
        status.textContent = t(lang(), "form.success");
        status.classList.add("is-ok");
      }
      form.reset();
    });

    form.querySelectorAll("input, textarea").forEach(function (el) {
      el.addEventListener("input", function () { clearError(el); });
    });
  }

  /* ---------- Year ---------- */
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initNav();
    initHeader();
    initScrollSpy();
    initGallery();
    initReveal();
    initToTop();
    initForm();
    initYear();
  });
})();
