# Mabasa Digital Group website

Plain HTML, CSS and JavaScript. No framework, no build needed to host it.

## Run locally
Open `index.html` in a browser, or use VS Code with the "Live Server" extension.

## What is in the folder
- `index.html`: home page (all sections, SEO metadata, structured data)
- `website-development-south-africa.html`, `mobile-app-development-south-africa.html`, `custom-software-development-south-africa.html`, `business-automation-south-africa.html`, `software-developers-limpopo.html`: keyword landing pages (Limpopo page also covers Giyani)
- `legal.html`: Privacy Policy and Terms (starter draft: replace every `[OWNER: ...]` note)
- `404.html`, `sitemap.xml`, `robots.txt`, `_headers` (security and caching headers for Cloudflare Pages / Netlify)
- `js/config.js`: ALL content: services, prices, support, portfolio, FAQ, contact details, Web3Forms key
- `js/main.js` renders the home page from config.js; `js/footer.js` wires the footer on every page
- `assets/images/projects/`: illustrated project pictures (SVG, sample data). Replace with real screenshots at the same file names, or change `img` in config.js
- `demos/`: the six concept demos
- `tools/build.js`: optional SEO build script (see below)

## BEFORE YOU PUBLISH: set your domain (important for SEO)
Canonical links, sitemap, Open Graph and structured data currently contain `REPLACE-WITH-YOUR-DOMAIN`. Run once:
```
npm install jsdom
node tools/build.js https://www.yourdomain.co.za
```
This swaps in your domain everywhere, sets `siteUrl` in config.js, rebuilds the sitemap and structured data, and refreshes the pre-rendered HTML. Without Node, use find and replace for `https://REPLACE-WITH-YOUR-DOMAIN/` across the folder. Then submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Editing content
Edit `js/config.js`. The page updates immediately in the browser. To refresh the static HTML that search engines read, run `node tools/build.js` (add your domain as above) after changing prices, services, FAQ or projects.
- Prices: `pricing[].price` is a number ("From R1,500") or `null` ("Request a Quote")
- Support policy: `support` (free for products we built, custom quote for external projects)
- Projects: `projects` (items with `url` show "View Project", others are conceptual previews)

## Contact form (Web3Forms)
The live access key from the published site is kept in `form.accessKey`. Quote buttons and the landing pages preselect the service (`index.html?service=...#contact`).

## SEO included
Keyword-focused titles and descriptions, canonical and hreflang (en-ZA), Open Graph and Twitter cards, JSON-LD (Organization/ProfessionalService with offers and indicative ZAR prices, WebSite, WebPage, FAQPage, per-page Service, BreadcrumbList), five landing pages, pre-rendered content so crawlers do not depend on JavaScript, sitemap with lastmod, robots.txt, lazy-loaded described images, 404 page, security and cache headers. No physical address is published.
Replace `assets/images/og-image.png` with a branded 1200x630 image if you like.

## Free hosting
Cloudflare Pages, Netlify or GitHub Pages serve this as-is. Confirm each host's current free-plan and commercial-use terms.

## Not included
Real client work and testimonials (none are invented), photographs, and legal review of `legal.html`.
