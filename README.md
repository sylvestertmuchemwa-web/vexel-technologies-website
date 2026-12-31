# Vexel Technologies website

A static, responsive website hosted with GitHub Pages.

## Preview

Run `python -m http.server 8000` from this directory and open `http://localhost:8000/`.

## Editing

- `index.html` contains the main content, services, pricing, portfolio and enquiry form.
- `assets/site.css` and `assets/v2.css` contain the styles.
- `assets/site.js` handles navigation and prepares WhatsApp messages locally.
- `demos/` contains the demonstration sites. Refresh the corresponding desktop and mobile preview images in `assets/` when a demo changes.
- Review `privacy.html`, `terms.html` and `agreement.html` against actual business practices before using them with clients. Agree payment, ownership, cancellation and hosting terms in writing for each project.
- Add a business email to the footer once one has been established. The current contact channel is WhatsApp.

## Publishing and search

Push changes to the main branch. Keep canonical URLs and `sitemap.xml` aligned with the published address. The project-level `robots.txt` is included for reference. Google reads robots rules from the host root, which is controlled separately on GitHub Pages. Verify the URL-prefix property in Google Search Console and submit the sitemap.

The form opens WhatsApp with a prepared message. Visitors choose when to send it. No enquiry database or client dashboard is included.
