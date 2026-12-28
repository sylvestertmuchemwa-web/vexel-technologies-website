# Vexel Technologies

A responsive static website for Vexel Technologies, with demonstration websites, pricing information and a WhatsApp enquiry form.

## Preview locally

From this directory, run `python -m http.server 8000` and open `http://localhost:8000/`. The site uses HTML, CSS and JavaScript without a build step.

## Update the site

- Edit `index.html` for services, prices, contact details and page descriptions.
- Edit `assets/site.css` and `assets/site.js` for layout and enquiry behaviour.
- Edit the pages in `demos/` and `assets/demo.css` for portfolio concepts.
- Review `privacy.html` whenever enquiry handling or hosting changes.
- Keep the canonical URL and `sitemap.xml` aligned with the published address.

The form prepares a WhatsApp link in the visitor's browser. The visitor reviews and sends the message in WhatsApp. The site has no form database or live chat service.

## Publish

GitHub Pages serves the `main` branch from the repository root. After pushing changes, check the Pages deployment and open the public site.

## Search Console

Add the published site as a URL-prefix property in Google Search Console, complete Google's ownership verification, then submit the full URL of `sitemap.xml` under Sitemaps. Use URL Inspection to request indexing of the home page. Indexing is controlled by Google and can take time.
