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
- Interactive: mobile nav, scroll-spy active links, gallery category filter, scroll-reveal
  animations, back-to-top button and client-side contact-form validation.
- Accessible: semantic HTML, ARIA labels, keyboard support and `prefers-reduced-motion`.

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

## Customization

- **Contact details / socials:** replace the placeholder phone, email, address and social
  links. They live in `index.html` (top bar, contact section, footer) and in the
  `topbar.phone` / `topbar.email` / `topbar.address` keys in `js/translations.js`.
- **Text / translations:** all copy is in `js/translations.js`. Each element uses a
  `data-i18n="key"` attribute; add or edit keys across the `en`, `am` and `om` objects
  (keep the key sets identical).
- **Colors / theme:** CSS custom properties at the top of `css/styles.css` (`--fire`,
  `--steel-900`, etc.).
- **Gallery images:** the gallery uses styled placeholders. To use real photos, replace the
  `.gallery__img` blocks with `<img>` tags pointing at files in `assets/img/`.

## Contact form

The form validates on the client and shows a success message. To actually receive
submissions, wire the `submit` handler in `js/main.js` to an email service or backend
endpoint (e.g. Formspree, Netlify Forms, or your own API).
