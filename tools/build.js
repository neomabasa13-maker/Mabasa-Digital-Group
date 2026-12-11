/* Optional SEO build step. Run from the project folder:  node tools/build.js https://www.yourdomain.co.za
   Needs Node 18+ and `npm install jsdom` (development only; the website itself needs no build or dependencies).
   It (1) writes the keyword landing pages, (2) rebuilds JSON-LD structured data, (3) pre-renders the JavaScript-generated
   sections into static HTML so crawlers and link previews see them, (4) refreshes the shared footer, sitemap and robots.txt,
   and (5) swaps REPLACE-WITH-YOUR-DOMAIN for your real domain. Safe to re-run. */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const PH = "https://REPLACE-WITH-YOUR-DOMAIN/";
const arg = process.argv[2] || process.env.SITE_URL || "";
const BASE = arg ? arg.replace(/\/?$/, "/") : PH;
const TODAY = new Date().toISOString().slice(0, 10);
global.window = {}; eval(fs.readFileSync(path.join(root, "js/config.js"), "utf8")); const C = window.MABASA;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = n => "R" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const dept = id => C.departments.find(d => d.id === id);
const MARK = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="0 0 96 96"><rect x="4" y="4" width="88" height="88" rx="20" fill="#0B3D3A"/><circle cx="22" cy="22" r="4" fill="#F2A33A"/><circle cx="35" cy="22" r="4" fill="#F2A33A" opacity=".7"/><circle cx="48" cy="22" r="4" fill="#F2A33A" opacity=".4"/><path d="M24 74V44l24 20 24-20v30" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>';
const BRAND = (href, cls = "brand") => `<a class="${cls}" href="${href}" aria-label="Mabasa Digital Group home"><svg width="42" height="42" aria-hidden="true"><use href="#mark"/></svg><span><b>Mabasa</b><small>Digital Group</small></span></a>`;

/* ---------- landing pages (one per keyword group) ---------- */
const FAQ_COMMON = ["Is maintenance and support free?", "Yes. Maintenance and support on everything built by Mabasa Digital Group is free, forever. Major new features and third-party costs such as hosting, domains and app-store fees are quoted or billed separately. Support for projects built by others needs a custom quote."];
const PAGES = [
  {
    slug: "website-development-south-africa", dept: "web", service: "Website Development", crumb: "Website development",
    title: "Website Developers & Web Design South Africa | Mabasa", h1: "Website developers and web development company in South Africa",
    desc: "Website developers and website design in South Africa: business, e-commerce and booking websites from R1,500. Free support on every site.",
    lead: "Mabasa Digital Group designs and develops fast, mobile-friendly websites for small businesses, entrepreneurs, schools and organisations across South Africa.",
    paras: ["As a web development company, we build websites around your business goals rather than forcing you into a template. That includes professional business websites, landing pages, online stores, booking websites and web applications, plus redesigns of sites that look dated or do not work well on phones.", "Because we are a software development company, your website can grow with you. When you are ready, we can add a mobile app, business management software or automation that connects to the same data."],
    extra: [["Website design that works on every screen", ["Every site is responsive, so it reads well on phones, tablets and desktops. We set up the basics of search engine optimisation (SEO) for South African searches, including page titles, descriptions, structured data and fast loading."]], ["What affects the price of a website", ["Price depends on the number of pages, features such as online payments or bookings, and how ready your content is. Hosting, domains and payment gateway fees are paid to those providers and shown separately in your quote."]]],
    faq: [["How much do website developers charge in South Africa?", "Our indicative starting prices are R1,500 for a starter website, R2,500 for a professional website, R3,500 for a booking website and R5,000 for an e-commerce website. Your quote depends on scope."], ["Can you redesign my existing website?", "Yes. Redesigns focus on presentation, mobile responsiveness, navigation and usability."], FAQ_COMMON], related: ["mobile-app-development-south-africa", "software-developers-limpopo", "business-automation-south-africa"]
  },
  {
    slug: "mobile-app-development-south-africa", dept: "mobile", service: "Mobile Application Development", crumb: "Mobile app development",
    title: "Mobile App Development South Africa | Android & iOS | Mabasa", h1: "Mobile app development in South Africa for Android and iOS",
    desc: "Mobile app development South Africa: Android and iOS apps built with React Native. Booking, loyalty, delivery and e-commerce apps from R4,500.",
    lead: "Mobile applications are our main speciality. We build Android and iOS apps for businesses, schools and organisations, scoped to your requirements.",
    paras: ["Most of our apps are built with React Native, so one codebase can serve both Android and iOS, which keeps cost and maintenance down. We connect apps to a backend using Supabase, Firebase or a custom API, depending on what suits the project.", "Typical projects include customer booking apps, loyalty and rewards apps, e-commerce apps, delivery and logistics apps, employee apps and school apps, as well as upgrades to existing apps."],
    extra: [["From idea to app store", ["We agree the scope, design the screens with you, build and test on real devices, and help you publish. Apple and Google developer accounts, subscriptions and publishing fees are paid to those stores and are separate from our development price."]]],
    faq: [["How much does a mobile app cost in South Africa?", "Indicative starting prices: business information app from R4,500, booking app from R7,500, loyalty app from R8,000, e-commerce app from R12,000 and delivery app from R15,000. Custom apps are quoted."], ["Do you build Android and iOS apps?", "Yes. We build for both, usually with React Native, and can discuss native development where a project needs it."], FAQ_COMMON], related: ["custom-software-development-south-africa", "business-automation-south-africa", "website-development-south-africa"]
  },
  {
    slug: "custom-software-development-south-africa", dept: "custom", dept2: "business", service: "Custom Software Development", crumb: "Custom software development",
    title: "Custom Software Development South Africa | Mabasa", h1: "Custom software development company in South Africa",
    desc: "Custom software development South Africa: business management software, POS, inventory, CRM and customer portals built to your requirements.",
    lead: "We develop software around the way your business actually works, from point-of-sale and inventory systems to school, transport and booking management platforms.",
    paras: ["Off-the-shelf software often forces you to change how you work. Custom software is built to fit your processes, your reports and your staff. We start with a discovery conversation, agree a clear scope and price, and build in stages so you can see progress.", "The examples we list, such as school management, transport management, booking platforms, delivery management and customer portals, are solutions we can develop for you. They are not ready-made products."],
    extra: [["Business management software", ["For retailers, wholesalers, restaurants, contractors and service businesses we build inventory management, point-of-sale, customer relationship management (CRM), employee management, sales and expense tracking, invoice and quotation generators, supplier management and analytics dashboards."]]],
    faq: [["How much does custom software cost?", "Indicative starting prices: invoice generator from R1,500, inventory management from R3,500, customer management from R4,000 and POS from R5,000. Custom management software is quoted."], ["Can you integrate with software I already use?", "Often, yes, through APIs and integrations. We confirm feasibility before quoting."], FAQ_COMMON], related: ["mobile-app-development-south-africa", "business-automation-south-africa", "software-developers-limpopo"]
  },
  {
    slug: "business-automation-south-africa", dept: "automation", service: "Business Automation", crumb: "Business automation",
    title: "Business Automation South Africa | Workflow Automation | Mabasa", h1: "Business automation solutions in South Africa",
    desc: "Business automation South Africa: booking reminders, customer notifications, automated invoices, enquiry automation and API integrations from R750.",
    lead: "We remove repetitive manual work so your team spends time on customers instead of admin: reminders, notifications, invoices, follow-ups and integrations.",
    paras: ["Automation connects the tools you already use. A new booking can trigger a confirmation, a reminder the day before and a follow-up message. A completed job can generate an invoice. A website enquiry can reach the right person immediately and send the customer an acknowledgement.", "We build automations with Python, Node.js and APIs, and explain clearly which parts depend on third-party services, because messaging and email providers may charge their own fees."],
    extra: [["Where to start", ["Most businesses begin with one painful, repeated task. We map it, automate it, and measure the time saved before moving to the next process."]]],
    faq: [["How much does business automation cost?", "Indicative starting prices: basic automation from R750, customer enquiry automation from R1,500 and booking automation from R1,500. Advanced automation is quoted."], ["Do automations send WhatsApp or SMS messages?", "They can, where the provider allows it. Messaging providers charge their own fees, which are disclosed in your quote."], FAQ_COMMON], related: ["custom-software-development-south-africa", "website-development-south-africa", "mobile-app-development-south-africa"]
  },
  {
    slug: "software-developers-limpopo", dept: "web", dept2: "mobile", service: "Not sure yet", crumb: "Limpopo and Giyani",
    title: "Software Developers & Website Design Limpopo and Giyani | Mabasa", h1: "Software developers, website developers and website design in Limpopo and Giyani",
    desc: "Software developers in Limpopo: website developers, website design in Giyani, mobile apps and custom software. Free support on all we build.",
    lead: "Mabasa Digital Group serves businesses in Limpopo, including Giyani, with websites, mobile apps, business software and automation, and works with clients across South Africa.",
    paras: ["We do not publish an office address. We work with you by phone, WhatsApp, email and screen sharing, so you get the same service wherever your business is in Limpopo or the rest of South Africa."],
    extra: [["Website developers in Limpopo", ["Local shops, contractors, schools, churches, guesthouses and service businesses need a professional website that works on a phone. We build business websites, landing pages, booking sites and online stores, and keep them supported for free."]], ["Website design in Giyani", ["If you run a business in Giyani and want to be found online, we design a clear, fast website with your services, contact options and WhatsApp link, and set up the basics of SEO so customers searching locally can find you."]], ["Software developers in Limpopo", ["Beyond websites, we build mobile apps, point-of-sale and inventory systems, school and transport management software, and automation for Limpopo businesses that want to save time and run more smoothly."]]],
    faq: [["Do you work with businesses in Giyani and Limpopo?", "Yes. We serve Giyani, the rest of Limpopo and businesses across South Africa, working remotely."], ["Do I need to travel to meet you?", "No. We work by phone, WhatsApp, email and screen sharing."], FAQ_COMMON], related: ["website-development-south-africa", "mobile-app-development-south-africa", "custom-software-development-south-africa"]
  }
];

/* ---------- shared footer ---------- */
const FOOTER = `<footer class="ft"><div class="wrap">
<div class="ftcta"><div><h2>Ready to build your solution?</h2><p>Tell us about your project and let's get started.</p></div><a class="btn" href="index.html#contact">Request a Quote</a></div>
<div class="grid4">
<div>${BRAND("index.html", "brand light")}<p class="ftslogan">Building Digital Excellence.</p><p class="muted">Software development, mobile apps, websites and automation for businesses across South Africa, including Limpopo and Giyani.</p></div>
<div><h3>Explore</h3><a href="index.html#services">Services</a><a href="index.html#pricing">Pricing</a><a href="index.html#support">Free support</a><a href="index.html#portfolio">Portfolio</a><a href="index.html#about">About</a><a href="index.html#faq">FAQ</a><a href="index.html#contact">Contact</a></div>
<div><h3>Services</h3>${PAGES.map(p => `<a href="${p.slug}.html">${esc(p.crumb)}</a>`).join("")}</div>
<div><h3>Get in touch</h3><a data-mail href="index.html#contact"><span>Email</span></a><a data-tel href="index.html#contact"><span>Phone</span></a><a data-wa href="index.html#contact" rel="noopener">WhatsApp</a><a data-social="linkedin" href="index.html#contact" rel="noopener">LinkedIn</a><a data-social="facebook" href="index.html#contact" rel="noopener">Facebook</a><a data-social="instagram" href="index.html#contact" rel="noopener">Instagram</a></div>
<div><h3>Legal</h3><a href="legal.html#privacy">Privacy Policy</a><a href="legal.html#terms">Terms and Conditions</a></div>
</div><div class="copy"><span>&copy; <span data-year></span> Mabasa Digital Group. All rights reserved.</span><span class="orange">Building Digital Excellence.</span></div></div></footer>`;
const HEADER = `<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap bar">${BRAND("index.html")}<a class="btn btn-solid" href="index.html#contact">Request a Quote</a></div></header>`;
const HEAD = (title, desc, slug, extra = "") => `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><link rel="canonical" href="${BASE}${slug}">
<link rel="alternate" hreflang="en-ZA" href="${BASE}${slug}"><meta property="og:site_name" content="Mabasa Digital Group"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:locale" content="en_ZA"><meta property="og:url" content="${BASE}${slug}"><meta property="og:image" content="${BASE}assets/images/og-image.png"><meta property="og:image:alt" content="Mabasa Digital Group logo and slogan Building Digital Excellence."><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B3D3A">${extra}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Public+Sans:wght@400;500;600&display=swap">
<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="css/style.css">`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const ORG = { "@id": BASE + "#org" };
const AREA = [{ "@type": "Country", name: "South Africa" }, { "@type": "AdministrativeArea", name: "Limpopo" }, { "@type": "City", name: "Giyani" }];

function pageHtml(p) {
  const d = dept(p.dept), d2 = p.dept2 && dept(p.dept2), q = encodeURIComponent(p.service);
  const services = d.services.concat(d2 ? d2.services : []);
  const prices = C.pricing.filter(x => x.dept === p.dept || x.dept === p.dept2);
  const card = x => `<article class="card pcard"><p class="tag">${esc(dept(x.dept).title)}</p><h3>${esc(x.name)}</h3><div class="price">${x.price == null ? "Request a Quote" : "From " + money(x.price)}</div><a class="btn btn-line" href="index.html?service=${encodeURIComponent(dept(x.dept).title)}#contact">Get a Quote</a></article>`;
  const rel = p.related.map(s => PAGES.find(x => x.slug === s)).map(x => `<li><a href="${x.slug}.html">${esc(x.h1)}</a></li>`).join("");
  const graph = [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE }, { "@type": "ListItem", position: 2, name: p.crumb, item: BASE + p.slug + ".html" }] },
  { "@type": "Service", name: p.h1, serviceType: d.title, provider: ORG, areaServed: AREA, description: p.desc, url: BASE + p.slug + ".html" },
  { "@type": "FAQPage", mainEntity: p.faq.map(([q2, a]) => ({ "@type": "Question", name: q2, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  return `<!doctype html><html lang="en-ZA"><head>${HEAD(p.title, p.desc, p.slug + ".html", ld({ "@context": "https://schema.org", "@graph": graph }))}</head><body>${MARK}${HEADER}<main id="main">
<section class="page-hero"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / ${esc(p.crumb)}</nav><h1>${esc(p.h1)}</h1><p class="lead">${esc(p.lead)}</p><div class="actions"><a class="btn btn-solid" href="index.html?service=${q}#contact">Request a Quote</a><a class="btn btn-line" href="index.html#pricing">See pricing</a></div></div></section>
<section class="sec"><div class="wrap two"><div class="prose"><h2>What we do</h2>${p.paras.map(x => `<p>${esc(x)}</p>`).join("")}${p.extra.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map(x => `<p>${esc(x)}</p>`).join("")}`).join("")}</div>
<div><h2>What we build</h2><ul class="tick">${services.map(s => `<li>${esc(s)}</li>`).join("")}</ul><p class="tech">Technology: ${esc(d.tech.join(", "))}</p></div></div></section>
<section class="sec alt"><div class="wrap"><h2>Indicative starting prices</h2><p class="sub">${esc(C.pricingNote)}</p><div class="grid pgrid static">${prices.map(card).join("")}</div></div></section>
<section class="sec"><div class="wrap two"><div class="callout"><h2>Free maintenance and support, forever</h2><p>${esc(C.support.built.title)}: maintenance and support are free for life. ${esc(C.support.external.title)}: custom quote.</p><a class="btn btn-amber" href="index.html#support">How support works</a></div>
<div><h2>Related services</h2><ul class="linklist">${rel}</ul></div></div></section>
<section class="sec alt"><div class="wrap narrow"><h2>Frequently asked questions</h2>${p.faq.map(([q2, a]) => `<details><summary>${esc(q2)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>
<section class="band"><div class="wrap"><h2>Tell us what you need</h2><p>Get a clear scope and quote from Mabasa Digital Group.</p><a class="btn btn-amber" href="index.html?service=${q}#contact">Request a Quote</a></div></section>
</main>${FOOTER}<script src="js/config.js"></script><script src="js/footer.js"></script></body></html>`;
}

/* ---------- JSON-LD for the home page ---------- */
function homeLd() {
  const catalog = C.departments.map(d => ({
    "@type": "OfferCatalog", name: d.title, itemListElement: C.pricing.filter(x => x.dept === d.id).map(x => {
      const o = { "@type": "Offer", itemOffered: { "@type": "Service", name: x.name, serviceType: d.title, areaServed: AREA[0] } };
      if (x.price != null) o.priceSpecification = { "@type": "PriceSpecification", minPrice: x.price, priceCurrency: "ZAR", description: "Indicative starting price, not a final quotation" };
      return o;
    })
  }));
  return ld({
    "@context": "https://schema.org", "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"], "@id": BASE + "#org", name: C.name, slogan: C.slogan, url: BASE, logo: BASE + "assets/images/favicon.svg", image: BASE + "assets/images/og-image.png",
        email: C.email, telephone: C.phone, areaServed: AREA, knowsAbout: ["Mobile app development", "Website development", "Custom software development", "Business management software", "Business automation", "API and backend development"],
        description: "Software development company in South Africa: mobile apps, websites, business management software, automation, APIs and custom software. Maintenance and support on everything we build is free.", hasOfferCatalog: { "@type": "OfferCatalog", name: "Software and digital services", itemListElement: catalog }
      },
      { "@type": "WebSite", "@id": BASE + "#website", url: BASE, name: C.name, inLanguage: "en-ZA", publisher: ORG },
      { "@type": "WebPage", "@id": BASE + "#webpage", url: BASE, name: "Software Developers South Africa | Mabasa Digital Group", isPartOf: { "@id": BASE + "#website" }, about: ORG, inLanguage: "en-ZA" },
      { "@type": "FAQPage", mainEntity: C.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]
  });
}

(async () => {
  // landing pages
  PAGES.forEach(p => fs.writeFileSync(path.join(root, p.slug + ".html"), pageHtml(p)));
  // shared footer in index + legal
  const swapFooter = f => { const fp = path.join(root, f); let h = fs.readFileSync(fp, "utf8"); h = h.replace(/<footer class="ft">[\s\S]*?<\/footer>/, FOOTER.replace(/\$/g, "$$$$")); fs.writeFileSync(fp, h); };
  swapFooter("index.html"); swapFooter("legal.html");
  // JSON-LD in index
  let idx = fs.readFileSync(path.join(root, "index.html"), "utf8");
  idx = idx.replace(/<!--LD-->\s*(<script type="application\/ld\+json">[\s\S]*?<\/script>)?/, () => "<!--LD-->\n" + homeLd());
  fs.writeFileSync(path.join(root, "index.html"), idx);
  // pre-render JS-built sections into static HTML
  let JSDOM; try { ({ JSDOM } = require("jsdom")); } catch (e) { console.log("jsdom not installed: skipped pre-render (npm install jsdom)"); }
  if (JSDOM) {
    const live = await JSDOM.fromFile(path.join(root, "index.html"), { runScripts: "dangerously", resources: "usable", pretendToBeVisual: true });
    await new Promise(r => setTimeout(r, 1200));
    const src = new JSDOM(fs.readFileSync(path.join(root, "index.html"), "utf8"));
    ["#services-grid", "#price-filters", "#pricing-grid", "#support-grid", "#filters", "#work-grid", "#faq-list", "#process-list", "#why-list", "#tech-list", "#ind-list", "#service", "#province", "#industry", "#budget", "#timeline"].forEach(s => { src.window.document.querySelector(s).innerHTML = live.window.document.querySelector(s).innerHTML; });
    ["#support-intro", "#support-note", "#pricing-note"].forEach(s => { src.window.document.querySelector(s).textContent = live.window.document.querySelector(s).textContent; });
    fs.writeFileSync(path.join(root, "index.html"), "<!doctype html>\n" + src.window.document.documentElement.outerHTML);
    live.window.close();
  }
  // sitemap + robots
  const urls = [["", "1.0"]].concat(PAGES.map(p => [p.slug + ".html", "0.8"]), [["legal.html", "0.3"]]);
  fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `  <url><loc>${BASE}${u}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>${pr}</priority></url>`).join("\n")}\n</urlset>\n`);
  fs.writeFileSync(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${BASE}sitemap.xml\n`);
  // real domain
  if (arg) {
    const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === "node_modules" ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
    walk(root).filter(f => /\.(html|xml|txt)$/.test(f)).forEach(f => { const t = fs.readFileSync(f, "utf8"); if (t.includes("REPLACE-WITH-YOUR-DOMAIN")) fs.writeFileSync(f, t.split("https://REPLACE-WITH-YOUR-DOMAIN/").join(BASE)); });
    const cf = path.join(root, "js/config.js"); fs.writeFileSync(cf, fs.readFileSync(cf, "utf8").replace(/siteUrl: "[^"]*"/, `siteUrl: "${BASE.replace(/\/$/, "")}"`));
  }
  console.log("Built", PAGES.length, "landing pages, JSON-LD, sitemap" + (JSDOM ? ", pre-rendered home page" : "") + (arg ? ", domain " + BASE : ", placeholder domain kept"));
})();
