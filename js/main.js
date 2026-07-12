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
  var WA_NUMBER = "251000000000"; // TODO: replace with real WhatsApp number (country code + number, no +)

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

    // aria-labels
    document.querySelectorAll("[data-i18n-al]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n-al"));
      if (val != null) el.setAttribute("aria-label", val);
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

    function field(n) { return form.elements[n] ? form.elements[n].value.trim() : ""; }

    function buildWaText() {
      var L = function (k) { return t(lang(), k); };
      var sel = form.elements.service;
      var svcTxt = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : field("service");
      var parts = [L("form.waIntro")];
      parts.push(L("form.name") + ": " + field("name"));
      parts.push(L("form.phone") + ": " + field("phone"));
      if (field("email")) parts.push(L("form.email") + ": " + field("email"));
      parts.push(L("form.service") + ": " + svcTxt);
      if (field("location")) parts.push(L("form.location") + ": " + field("location"));
      if (field("dimensions")) parts.push(L("form.dimensions") + ": " + field("dimensions"));
      parts.push(L("form.message") + ": " + field("message"));
      return parts.join("\n");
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

    var wa = document.getElementById("waSend");
    if (wa) {
      wa.addEventListener("click", function () {
        if (status) { status.textContent = ""; status.className = "form__status"; }
        if (!validate()) return;
        var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(buildWaText());
        window.open(url, "_blank", "noopener");
        if (status) {
          status.textContent = t(lang(), "form.waOpened");
          status.classList.add("is-ok");
        }
      });
    }

    form.querySelectorAll("input, textarea").forEach(function (el) {
      el.addEventListener("input", function () { clearError(el); });
    });
  }

  /* ---------- Request-a-quote buttons (prefill + scroll) ---------- */
  function initQuoteButtons() {
    var select = document.getElementById("service");
    document.querySelectorAll("button[data-service]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var svc = btn.getAttribute("data-service");
        if (select && svc) select.value = svc;
        var contact = document.getElementById("contact");
        if (contact) contact.scrollIntoView({ behavior: "smooth" });
        var name = document.getElementById("name");
        if (name) setTimeout(function () { name.focus(); }, 500);
      });
    });
  }

  /* ---------- Gallery lightbox ---------- */
  function initLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    if (!img || !triggers.length) return;

    var list = [];
    var current = 0;
    var lastFocus = null;

    function visibleTriggers() {
      return triggers.filter(function (b) {
        var fig = b.closest(".gallery__item");
        return !fig || !fig.classList.contains("is-hidden");
      });
    }
    function render(idx) {
      if (!list.length) return;
      current = (idx + list.length) % list.length;
      var btn = list[current];
      var im = btn.querySelector("img");
      var fig = btn.closest(".gallery__item");
      var name = fig ? fig.querySelector(".gallery__name") : null;
      img.src = im ? (im.currentSrc || im.src) : "";
      img.alt = im ? im.alt : "";
      cap.textContent = name ? name.textContent : (im ? im.alt : "");
    }
    function open(btn) {
      list = visibleTriggers();
      var idx = list.indexOf(btn);
      lastFocus = document.activeElement;
      render(idx < 0 ? 0 : idx);
      lb.hidden = false;
      document.body.classList.add("no-scroll");
      var closeBtn = lb.querySelector("[data-lightbox-close]");
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      lb.hidden = true;
      document.body.classList.remove("no-scroll");
      img.src = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    triggers.forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn); });
    });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    var closeEl = lb.querySelector("[data-lightbox-close]");
    var prevEl = lb.querySelector("[data-lightbox-prev]");
    var nextEl = lb.querySelector("[data-lightbox-next]");
    if (closeEl) closeEl.addEventListener("click", close);
    if (prevEl) prevEl.addEventListener("click", function () { render(current - 1); });
    if (nextEl) nextEl.addEventListener("click", function () { render(current + 1); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") render(current - 1);
      else if (e.key === "ArrowRight") render(current + 1);
    });
  }

  /* ---------- Testimonials carousel ---------- */
  function initCarousel() {
    var root = document.getElementById("testimonialCarousel");
    if (!root) return;
    var track = root.querySelector("[data-carousel-track]");
    var slides = Array.prototype.slice.call(root.querySelectorAll(".carousel__slide"));
    var dotsWrap = root.querySelector("[data-carousel-dots]");
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    if (!track || slides.length < 2) return;

    var index = 0;
    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var d = document.createElement("button");
        d.type = "button";
        d.className = "carousel__dot";
        d.setAttribute("aria-label", "Slide " + (i + 1));
        d.addEventListener("click", function () { go(i); });
        dotsWrap.appendChild(d);
        dots.push(d);
      });
    }
    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-index * 100) + "%)";
      dots.forEach(function (d, di) { d.classList.toggle("is-active", di === index); });
    }
    if (prev) prev.addEventListener("click", function () { go(index - 1); });
    if (next) next.addEventListener("click", function () { go(index + 1); });
    go(0);

    var timer = setInterval(function () { go(index + 1); }, 6000);
    root.addEventListener("mouseenter", function () { clearInterval(timer); });
    root.addEventListener("focusin", function () { clearInterval(timer); });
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
    initQuoteButtons();
    initLightbox();
    initCarousel();
    initYear();
  });
})();
