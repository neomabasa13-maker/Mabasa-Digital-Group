/* Mabasa Digital Group: site behaviour. Business details live in js/config.js */
(function () {
  const C = window.MABASA;
  const $ = (s, r = document) => r.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const ICONS = {
    globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    layout: "M3 4h18v16H3zM3 9h18M9 9v11", target: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z",
    cart: "M3 4h2l2 11h10l2-8H6M9 20h.01M17 20h.01", refresh: "M20 11a8 8 0 10-2 6M20 4v7h-7",
    wrench: "M14.7 6.3a4 4 0 005 5L10 21a2 2 0 01-3-3z", mobile: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2",
    business: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z", api: "M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01", code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14", zap: "M13 2L4 14h7l-1 8 9-12h-7z"
  };
  // Safe element builder: text goes in as textContent, never as HTML.
  function el(tag, props = {}, kids = []) {
    const n = document.createElement(tag);
    for (const k in props) k === "text" ? (n.textContent = props[k]) : n.setAttribute(k, props[k]);
    [].concat(kids).forEach(c => n.append(c));
    return n;
  }
  function icon(name) {
    const s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ico"); s.setAttribute("aria-hidden", "true");
    p.setAttribute("d", ICONS[name] || ICONS.globe); s.append(p); return s;
  }
  const money = n => C.currency + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const wa = C.whatsapp.replace(/\D/g, "");
  const waUrl = wa ? "https://wa.me/" + wa + "?text=" + encodeURIComponent(C.whatsappMessage) : "";

  ["#services-grid", "#pricing-grid", "#price-filters", "#support-grid", "#filters", "#work-grid", "#faq-list", "#process-list", "#why-list", "#tech-list", "#ind-list", "#service", "#province", "#industry", "#budget", "#timeline"].forEach(s => $(s).replaceChildren());
  // Fill a <select> from a list
  const fill = (sel, first, list) => { sel.append(el("option", { value: "", text: first })); list.forEach(v => sel.append(el("option", { value: v, text: v }))); };
  const chips = (id, list) => list.forEach(t => $(id).append(el("li", { text: t })));
  const deptTitle = id => (C.departments.find(d => d.id === id) || {}).title || "";
  // Reusable filter-button group: calls onPick(category) and marks the pressed button
  function filterBar(box, cats, onPick, start = 0) {
    cats.forEach(([label, val], i) => {
      const b = el("button", { type: "button", "aria-pressed": i === start ? "true" : "false", text: label });
      b.addEventListener("click", () => { [...box.children].forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); onPick(val); });
      box.append(b);
    });
  }
  const quoteBtn = (service, label, cls = "btn btn-line") => el("a", { class: cls, href: "#contact", "data-quote": "", "data-service": service, text: label });

  // Departments + service dropdown
  const select = $("#service");
  select.append(el("option", { value: "", text: "Choose a service" }));
  C.departments.forEach(d => {
    const card = el("article", { class: "card dept" + (d.main ? " featured" : "") }, [icon(d.icon)]);
    if (d.main) card.append(el("p", { class: "tag", text: "Our main speciality" }));
    card.append(el("h3", { text: d.title }), el("p", { text: d.text }), el("ul", { class: "svc" }, d.services.map(x => el("li", { text: x }))),
      el("p", { class: "tech", text: "Technology: " + d.tech.join(", ") }), el("p", { class: "tech", text: d.note }), quoteBtn(d.title, "Request a Quote"));
    $("#services-grid").append(card);
    select.append(el("option", { value: d.title, text: d.title }));
  });
  ["Maintenance and support for existing software", "Not sure yet"].forEach(v => select.append(el("option", { value: v, text: v })));
  fill($("#province"), "Choose a province", C.provinces); fill($("#industry"), "Choose an industry", C.industries);
  fill($("#budget"), "Choose a budget range", C.budgets); fill($("#timeline"), "Choose a timeline", C.timelines);
  chips("#tech-list", C.techStack); chips("#ind-list", C.industriesServed);
  C.process.forEach(([h, t]) => $("#process-list").append(el("li", {}, [el("h3", { text: h }), el("p", { text: t })])));
  C.whyUs.forEach(([h, t]) => $("#why-list").append(el("li", {}, [el("h3", { text: h }), el("p", { text: t })])));

  // Pricing with department filter
  $("#pricing-note").textContent = C.pricingNote;
  const pgrid = $("#pricing-grid");
  function showPrices(dept) {
    pgrid.replaceChildren();
    C.pricing.filter(p => dept === "all" || p.dept === dept).forEach(p => pgrid.append(el("article", { class: "card pcard" }, [
      el("p", { class: "tag", text: deptTitle(p.dept) }), el("h3", { text: p.name }),
      el("div", { class: "price", text: p.price == null ? "Request a Quote" : "From " + money(p.price) }),
      quoteBtn(deptTitle(p.dept), "Get a Quote")])));
  }
  filterBar($("#price-filters"), [["All", "all"]].concat(C.departments.map(d => [d.short, d.id])), showPrices, 1);
  showPrices(C.departments[0].id);

  // Maintenance and support: free for products we built, custom quote for external projects
  $("#support-intro").textContent = C.support.intro; $("#support-note").textContent = C.supportNote;
  [C.support.built, C.support.external].forEach((p, i) => $("#support-grid").append(el("article", { class: "card" + (i === 0 ? " featured" : "") }, [
    el("h3", { text: p.title }), el("div", { class: "price", text: p.price }), el("p", { class: "tech", text: p.note }),
    el("ul", {}, p.features.map(f => el("li", { text: f }))), quoteBtn(p.service, p.cta, i === 0 ? "btn btn-amber" : "btn btn-line")])));

  // Portfolio with filters
  const cats = ["Mobile Applications", "Business Software", "Websites", "E-commerce", "Automation", "Dashboards"];
  const grid = $("#work-grid");
  function showWork(cat) {
    grid.replaceChildren();
    const list = C.projects.filter(p => cat === "All" || p.category === cat);
    if (!list.length) grid.append(el("p", { class: "empty", text: "No projects in this category yet." }));
    list.forEach(p => {
      const pic = el("img", { class: "shot", src: p.img, width: "800", height: "500", loading: "lazy", decoding: "async", alt: "Illustrated preview of " + p.title.replace("Concept: ", "").toLowerCase() + ", with sample data" });
      const card = el("article", { class: "card proj" }, [pic, el("p", { class: "tag", text: p.category + (p.url ? " (concept demo)" : " (conceptual preview, sample data)") }),
        el("h3", { text: p.title }), el("p", { text: p.desc }), el("p", { class: "tech", text: "Built with " + p.tech.join(", ") })]);
      card.append(p.url ? el("a", { class: "btn btn-line", href: p.url, target: "_blank", rel: "noopener", text: "View Project" }) : quoteBtn(p.service, "Request something similar"));
      grid.append(card);
    });
  }
  filterBar($("#filters"), [["All", "All"]].concat(cats.map(c => [c, c])), showWork);
  showWork("All");

  // FAQ (native details/summary is keyboard accessible)
  C.faq.forEach(([q, a]) => $("#faq-list").append(el("details", {}, [el("summary", { text: q }), el("p", { text: a })])));

  // Contact + footer links: unconfigured ones are simply omitted
  const IC = {
    wa: "M3 21l1.6-4.7A9 9 0 1112 21a9 9 0 01-4.4-1.2L3 21z",
    tel: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z", mail: "M3 5h18v14H3zM3 7l9 6 9-6"
  };
  function ib(kind, label, href, ext) {
    const a = el("a", { class: "ic " + kind, href, "aria-label": label, title: label }, [icon("globe"), el("span", { text: label })]);
    a.querySelector("path").setAttribute("d", IC[kind]);
    if (kind === "wa") { // white handset: its bounding box centre (12,12) = the bubble's centre
      const h = document.createElementNS(NS, "path");
      h.setAttribute("d", "M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.9.6 2.8.7a2 2 0 011.7 2z");
      h.setAttribute("transform", "translate(12 12) scale(.4) translate(-12 -12)"); h.setAttribute("fill", "#fff"); h.setAttribute("stroke", "none");
      a.querySelector("svg").append(h);
    } if (ext) { a.target = "_blank"; a.rel = "noopener"; } return a;
  }
  const subj = encodeURIComponent("Project enquiry"), body = encodeURIComponent("Hello Mabasa Digital Group,\n\nI would like to discuss a project.\n");
  const links = [];
  if (waUrl) links.push(ib("wa", "WhatsApp", waUrl, true));
  if (C.phone) links.push(ib("tel", "Call", "tel:" + C.phone.replace(/[^\d+]/g, "")));
  if (C.email) links.push(ib("mail", "Email", "mailto:" + C.email + "?subject=" + subj + "&body=" + body));
  links.forEach(l => $("#contact-links").append(l));
  const formLive = !!C.form.accessKey;
  if (!formLive) {
    const n = $("#form-notice"); n.hidden = false;
    n.textContent = "The enquiry form is not live yet. " + (links.length ? "Please use the contact options above." : "Contact details have not been configured yet.");
  }
  if (C.siteUrl) { const cl = document.querySelector("link[rel=canonical]"); if (cl) cl.href = C.siteUrl.replace(/\/?$/, "/"); }

  // Mobile menu
  const burger = $(".burger"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });

  // Landing pages link here as index.html?service=...#contact
  try { const q = new URLSearchParams(location.search).get("service"); if (q && [...select.options].some(o => o.value === q)) select.value = q; } catch (_) { }
  // Quote buttons preselect the service
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-quote]"); if (!a) return;
    if (a.dataset.service) select.value = a.dataset.service;
  });

  // Scroll reveals + active nav
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach(n => io ? io.observe(n) : n.classList.add("in"));
  if (io) {
    const nio = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) document.querySelectorAll(".nav a:not(.btn)").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
    ["top", "services", "pricing", "portfolio", "about", "faq", "contact"].forEach(id => nio.observe(document.getElementById(id)));
  }

  // Form: validation + real submission
  const form = $("#quote-form"), status = $("#form-status"), btn = $("button[type=submit]", form);
  const rules = {
    name: v => v.trim() ? "" : "Enter your full name.", email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.",
    service: v => v ? "" : "Choose a service.", message: v => v.trim().length >= 10 ? "" : "Describe your project in at least a sentence."
  };
  function validate() {
    let first = null;
    Object.keys(rules).concat("consent").forEach(k => {
      const f = form.elements[k], msg = k === "consent" ? (f.checked ? "" : "Please tick this box to continue.") : rules[k](f.value);
      $("#e-" + k).textContent = msg; f.setAttribute("aria-invalid", !!msg); if (f.id) f.setAttribute("aria-describedby", "e-" + k);
      if (msg && !first) first = f;
    });
    if (first) first.focus(); return !first;
  }
  form.addEventListener("submit", async e => {
    e.preventDefault(); status.className = ""; status.textContent = "";
    if (!validate()) return;
    if (!formLive) { status.className = "bad"; status.textContent = "The form is not live yet, so nothing was sent. Please use WhatsApp or email instead."; return; }
    btn.disabled = true; btn.textContent = "Sending...";
    const d = Object.fromEntries(new FormData(form)); d.access_key = C.form.accessKey; d.subject = "New enquiry: " + d.service; d.from_name = C.name;
    try {
      const r = await fetch(C.form.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      const j = await r.json();
      if (!r.ok || !j.success) throw new Error();
      form.replaceChildren(el("h3", { text: "Enquiry sent" }), el("p", { text: "Thank you. Your enquiry has been submitted and will be reviewed." }));
      form.setAttribute("tabindex", "-1"); form.focus();
    } catch (_) {
      status.className = "bad"; status.textContent = "Your enquiry could not be sent. Please try again, or contact us by WhatsApp or email.";
      btn.disabled = false; btn.textContent = "Send enquiry";
    }
  });
})();
