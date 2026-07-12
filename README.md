# Muktar Metal Work — Business Website

A modern, responsive, trilingual marketing website for **Muktar Metal Work**, a metal
fabrication company that manufactures and installs modern gates, doors, windows, security
grills, railings and custom steel/metal structures.

Built with plain **HTML, CSS and JavaScript** — no build step, no dependencies.

## Features

- Responsive design (mobile, tablet, desktop) with an industrial/steel visual theme.
- **Trilingual language toggle** — English (EN), Amharic (አማ) and Afaan Oromoo (OM).
  Selection persists via `localStorage`.
- Sections: sticky header + top bar, hero with stats, services, filterable products/gallery,
  process steps, about, why-us, testimonials, CTA banner, contact form and footer.
- Interactive: mobile nav, scroll-spy active links, gallery category filter, **gallery
  lightbox** (keyboard + prev/next), **testimonials carousel**, per-product/service
  "Request a Quote" buttons that pre-fill the form, scroll-reveal animations, back-to-top
  and client-side contact-form validation.
- **Quote form**: name, phone, email, service, location, dimensions/specs and a reference
  image upload — with a "Send via WhatsApp" option that composes the enquiry in the current
  language.
- **Click-to-contact**: click-to-call, click-to-WhatsApp and click-to-Telegram (including
  floating buttons and a Telegram-bot note).
- **Embedded Google Map** in the contact section.
- **SEO**: semantic HTML, meta description/keywords, Open Graph + Twitter cards,
  JSON-LD `LocalBusiness`, `sitemap.xml` and `robots.txt`.
- **Fast images**: WebP via `<picture>` (with JPG fallback), lazy loading, `fetchpriority`
  and intrinsic dimensions.
- Accessible: semantic HTML, ARIA labels, keyboard support, focus outlines, skip link and
  `prefers-reduced-motion`.

## Project structure

```
muktar-metal-work/
├── index.html            # Markup + all sections
├── css/styles.css        # Design system & responsive styles
├── js/
│   ├── translations.js   # EN / AM / OM strings (keyed by data-i18n)
│   └── main.js           # Language toggle, nav, gallery, form, etc.
└── assets/img/favicon.svg
```

## Run locally

No build required — just open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Placeholders to replace with real details

The site ships with clearly-marked placeholders. Search & replace these before going live:

- **Phone / click-to-call:** `tel:+251000000000` and the `topbar.phone` key in
  `js/translations.js` (top bar, contact section, footer).
- **WhatsApp:** the number `251000000000` (country code + number, **no `+`**) appears in
  `index.html` (`wa.me/...` links, floating button) and as `WA_NUMBER` at the top of
  `js/main.js` (used by the "Send via WhatsApp" button).
- **Telegram:** `https://t.me/MuktarMetalWork` in `index.html` (top bar, contact, footer,
  floating button) and in the JSON-LD `sameAs` array — swap for your real bot/channel.
- **Email:** `info@muktarmetalwork.com` (top bar, contact, footer, JSON-LD).
- **Address & map:** `topbar.address` in `js/translations.js`, plus the Google Maps
  `<iframe src>` in the contact section — change the `q=` query to your exact location.
- **Facebook / Instagram:** the `href="#"` social links in the top bar and footer.
- **Domain / SEO:** replace `https://muktarmetalwork.com/` in the canonical, Open Graph,
  Twitter, JSON-LD tags, `sitemap.xml` and `robots.txt`.

## Customization

- **Text / translations:** all copy is in `js/translations.js`. Each element uses a
  `data-i18n="key"` attribute (`data-i18n-ph` for placeholders, `data-i18n-al` for
  aria-labels); add or edit keys across the `en`, `am` and `om` objects (keep the key sets
  identical — there are currently 166 keys per language).
- **Colors / theme:** CSS custom properties at the top of `css/styles.css` (`--fire`,
  `--steel-900`, etc.).
- **Gallery / hero images:** real photos live in `assets/img/` as `.webp` (served via
  `<picture>`) with `.jpg` fallbacks — replace the files with your own project photos.

## Contact form

The form validates on the client and shows a success message. Two ways to actually receive
submissions:

1. **WhatsApp (no backend):** the "Send via WhatsApp" button composes the enquiry (in the
   selected language) and opens `wa.me` — just set `WA_NUMBER` in `js/main.js`.
2. **Email/backend:** wire the `submit` handler in `js/main.js` to a service such as
   Formspree, Netlify Forms, Telegram Bot API, or your own endpoint.
