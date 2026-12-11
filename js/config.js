/* ===== MABASA DIGITAL GROUP: EDIT YOUR BUSINESS DETAILS HERE =====
   Empty values ("") are hidden on the site. Never put secret keys in this file. */
window.MABASA = {
  name: "Mabasa Digital Group",
  slogan: "Building Digital Excellence.",
  email: "neomabasa16@gmail.com",            // REPLACE: e.g. "hello@yourdomain.co.za"
  whatsapp: "27716650107",         // REPLACE: international format, digits only, e.g. "27XXXXXXXXX"
  phone: "+27716650107",            // REPLACE: e.g. "+27XXXXXXXXX" (optional)
  siteUrl: "https://mabasadigitalgroup.vercel.app",          // REPLACE once live: e.g. "https://www.yourdomain.co.za"
  social: { LinkedIn: "", Facebook: "", Instagram: "", X: "" },
  currency: "R",
  whatsappMessage: "Hello Mabasa Digital Group! I would like to discuss a software or digital project. Could we talk?",
  // Contact form: Web3Forms (free). Get a public access key at web3forms.com and paste it below.
  form: { endpoint: "https://api.web3forms.com/submit", accessKey: "d3df3cc9-f335-482f-9ce0-82b2087115e4" },

  // ---- SIX DEPARTMENTS (services section, quote form dropdown, pricing filters) ----
  // icon: mobile|business|zap|globe|api|code
  departments: [
    {
      id: "mobile", short: "Mobile apps", icon: "mobile", main: true, title: "Mobile Application Development",
      text: "Custom Android and iOS apps for businesses, schools and organisations. Mobile is our main speciality.",
      services: ["Android application development", "iOS application development", "Cross-platform application development", "Custom business mobile applications", "Customer booking applications", "E-commerce mobile applications", "Delivery and logistics applications", "Loyalty and rewards applications", "Employee applications", "School and educational applications", "Mobile application maintenance and upgrades"],
      tech: ["React Native", "JavaScript", "Supabase", "Firebase", "Custom APIs"],
      note: "Every app is scoped to your requirements. App-store accounts, subscriptions and publishing fees are separate."
    },
    {
      id: "business", short: "Business software", icon: "business", title: "Business Management Software",
      text: "Software that runs the daily work of retailers, wholesalers, restaurants, contractors and service businesses.",
      services: ["Inventory management systems", "Point-of-sale (POS) systems", "Customer relationship management (CRM)", "Employee management systems", "Sales and expense management", "Invoice and quotation generators", "Business analytics dashboards", "Supplier management systems", "Custom business management platforms"],
      tech: ["JavaScript", "Node.js", "PostgreSQL", "Supabase"], note: "Built around how your business actually works."
    },
    {
      id: "automation", short: "Automation", icon: "zap", title: "Business Automation",
      text: "Remove repetitive manual work and keep customers informed automatically.",
      services: ["Workflow automation", "Automated customer notifications", "Booking reminders", "Automated invoice generation", "Customer enquiry automation", "Email automation", "Customer follow-up systems", "API-based integrations", "Custom business process automation"],
      tech: ["Python", "Node.js", "REST APIs", "Firebase"], note: "Messaging and email providers may charge their own fees."
    },
    {
      id: "web", short: "Websites", icon: "globe", title: "Website Development",
      text: "Fast, responsive websites that build credibility and bring in enquiries.",
      services: ["Professional business websites", "Custom website design", "Landing pages", "E-commerce websites", "Website redesigns", "Booking websites", "Web applications", "Website maintenance", "SEO implementation"],
      tech: ["HTML", "CSS", "JavaScript", "React", "PHP"], note: "Hosting, domains and payment gateway fees are quoted separately."
    },
    {
      id: "api", short: "API and backend", icon: "api", title: "API and Backend Development",
      text: "The server side that powers apps and software: secure, documented and ready to grow.",
      services: ["Custom REST API development", "Backend development", "Database design and development", "Third-party API integrations", "Authentication systems", "Database management", "Cloud backend solutions", "Existing software integrations"],
      tech: ["Python", "Node.js", "PHP", "Java", "C#", "PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"], note: "Cloud hosting and database subscriptions are billed by the provider."
    },
    {
      id: "custom", short: "Custom software", icon: "code", title: "Custom Software Development",
      text: "Software developed to your individual requirements. The examples below are solutions we can build for you, not ready-made products.",
      services: ["School management systems", "Transport management systems", "Booking management platforms", "Delivery management systems", "Customer portals", "Administrative platforms", "Industry-specific software"],
      tech: ["React", "Node.js", "Python", "C#", "Java", "PostgreSQL"], note: "Scope, timeline and price are confirmed after a discovery conversation."
    }
  ],

  // Indicative starting prices in rand. price: number shows "From R1,500"; null shows "Request a Quote".
  pricing: [
    { dept: "web", name: "Starter website", price: 1500 }, { dept: "web", name: "Professional website", price: 2500 },
    { dept: "web", name: "E-commerce website", price: 5000 }, { dept: "web", name: "Booking website", price: 3500 },
    { dept: "mobile", name: "Business information app", price: 4500 }, { dept: "mobile", name: "Booking application", price: 7500 },
    { dept: "mobile", name: "Loyalty application", price: 8000 }, { dept: "mobile", name: "E-commerce application", price: 12000 },
    { dept: "mobile", name: "Delivery application", price: 15000 }, { dept: "mobile", name: "Custom mobile application", price: null },
    { dept: "business", name: "Invoice generator", price: 1500 }, { dept: "business", name: "Inventory management", price: 3500 },
    { dept: "business", name: "Customer management", price: 4000 }, { dept: "business", name: "POS system", price: 5000 },
    { dept: "business", name: "Custom management software", price: null },
    { dept: "automation", name: "Basic automation", price: 750 }, { dept: "automation", name: "Customer enquiry automation", price: 1500 },
    { dept: "automation", name: "Booking automation", price: 1500 }, { dept: "automation", name: "Advanced automation", price: null },
    { dept: "api", name: "API development", price: 2000 }, { dept: "api", name: "Database setup", price: 1500 },
    { dept: "api", name: "API integration", price: 1500 }, { dept: "api", name: "Custom backend development", price: 3500 },
    { dept: "custom", name: "Custom software development", price: null }
  ],
  pricingNote: "These are indicative starting prices, not guaranteed final quotations. Your quote depends on scope, features and timeline. Third-party subscriptions, hosting, domains, payment gateway fees, app-store fees and other external expenses are disclosed separately.",

  // Maintenance and support: free for life on software built by Mabasa Digital Group; custom quote for projects built by others.
  support: {
    intro: "Software we build stays supported. Maintenance and support on products built by Mabasa Digital Group is free, for as long as you use them. Projects built by other developers are supported under a custom quote.",
    built: {
      title: "Products built by Mabasa Digital Group", price: "Free, forever", note: "Applies to websites, apps and software that we built and delivered.",
      features: ["Fixes for faults in the work we delivered", "Maintenance updates to keep it running and compatible", "Security and dependency updates", "Technical support by WhatsApp, phone or email"], cta: "Request a Quote", service: "Not sure yet"
    },
    external: {
      title: "Projects built by someone else", price: "Custom quote", note: "A quote is required because we first need to review what was built.",
      features: ["We review your existing website, app or system", "Quote based on its size, technology and the support you need", "Fixes, updates, security checks and improvements", "Agreed scope and response times in writing"], cta: "Request a Support Quote", service: "Maintenance and support for existing software"
    }
  },
  supportNote: "Major new features and extensive new development are quoted separately. Hosting, domains, app-store accounts, subscriptions and other third-party costs are paid to those providers and disclosed in your quote.",

  // ---- LISTS ----
  provinces: ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "North West", "Northern Cape", "Western Cape"],
  industries: ["Retail", "Wholesale and distribution", "Restaurants and food", "Construction and contractors", "Education and schools", "Transport and logistics", "Health and wellness", "Beauty and salons", "Professional services", "Non-profit and community", "Other"],
  budgets: ["Under R2,000", "R2,000 to R5,000", "R5,000 to R15,000", "R15,000 to R50,000", "Above R50,000", "Not sure yet"],
  timelines: ["As soon as possible", "Within 1 month", "1 to 3 months", "3 months or more", "Flexible"],
  techStack: ["React Native", "React", "JavaScript", "Python", "Node.js", "PHP", "Java", "C#", "Supabase", "Firebase", "PostgreSQL", "MySQL", "MongoDB"],
  industriesServed: ["Retailers", "Wholesalers", "Restaurants", "Contractors", "Service businesses", "Schools and institutions", "Transport and delivery operators", "Entrepreneurs and start-ups", "Non-profit organisations"],
  process: [
    ["Discovery", "We learn about your business, goals, users and requirements."],
    ["Scoping and quotation", "You receive a clear scope, timeline and price, including what is billed by third parties."],
    ["Design and prototyping", "Screens and flows are agreed before heavy development starts."],
    ["Development and testing", "Your solution is built, tested on real devices and refined with your feedback."],
    ["Launch and support", "We help you go live, then support and improve it under an agreed plan."]
  ],
  whyUs: [
    ["Software, not just websites", "Mobile apps, business systems, automation and backends under one roof."],
    ["Built around your business", "Scoped to your requirements rather than forced into a template."],
    ["Direct communication", "You talk to the people building your solution, with no account managers in between."],
    ["Clear scope and pricing", "Indicative prices are published, and external costs are disclosed before work starts."],
    ["Made for South African businesses", "Priced in rand and designed for local needs, from small shops to schools."],
    ["Free support for life", "Maintenance and support on everything we build is free, forever."]
  ],

  // Existing demos plus conceptual previews. Concepts have no url: they show sample data only.
  // Categories: Mobile Applications, Business Software, Websites, E-commerce, Automation, Dashboards
  projects: [
    { img: "assets/images/projects/construction.svg", title: "Concept: Local construction company", category: "Websites", tone: "#0B3D3A", desc: "A trustworthy brochure site with services, project gallery and quote request.", tech: ["HTML", "CSS", "JavaScript"], url: "demos/construction.html", service: "Website Development" },
    { img: "assets/images/projects/restaurant.svg", title: "Concept: Premium restaurant", category: "Websites", tone: "#8A5A10", desc: "Menu, reservations call to action and a layout led by mood.", tech: ["HTML", "CSS", "JavaScript"], url: "demos/restaurant.html", service: "Website Development" },
    { img: "assets/images/projects/consulting.svg", title: "Concept: Consulting company", category: "Websites", tone: "#1F2D3D", desc: "Clean pages that put credibility first, for a professional services firm.", tech: ["HTML", "CSS"], url: "demos/consulting.html", service: "Website Development" },
    { img: "assets/images/projects/store.svg", title: "Concept: Small online retail store", category: "E-commerce", tone: "#7A3E2B", desc: "Product catalogue, cart and checkout flow concept.", tech: ["HTML", "CSS", "JavaScript"], url: "demos/store.html", service: "Website Development" },
    { img: "assets/images/projects/startup.svg", title: "Concept: Technology startup", category: "Websites", tone: "#2B3F7A", desc: "A focused landing page built to collect early sign ups.", tech: ["HTML", "CSS", "JavaScript"], url: "demos/startup.html", service: "Website Development" },
    { img: "assets/images/projects/dashboard.svg", title: "Concept: Booking dashboard", category: "Dashboards", tone: "#3E5A3A", desc: "A tool that runs in the browser for managing appointments.", tech: ["JavaScript", "HTML", "CSS"], url: "demos/dashboard.html", service: "Business Management Software" },
    { img: "assets/images/projects/salon-app.svg", title: "Concept: Salon booking app", category: "Mobile Applications", tone: "#0B3D3A", desc: "Customers pick a service and time slot and get a reminder.", tech: ["React Native", "Supabase"], service: "Mobile Application Development" },
    { img: "assets/images/projects/loyalty-app.svg", title: "Concept: Coffee shop loyalty app", category: "Mobile Applications", tone: "#8A5A10", desc: "Stamp-card rewards and offers on the customer's phone.", tech: ["React Native", "Firebase"], service: "Mobile Application Development" },
    { img: "assets/images/projects/delivery-app.svg", title: "Concept: Delivery driver app", category: "Mobile Applications", tone: "#2B3F7A", desc: "Drivers see assigned drops and mark them delivered.", tech: ["React Native", "Custom API"], service: "Mobile Application Development" },
    { img: "assets/images/projects/pos.svg", title: "Concept: Retail POS and inventory", category: "Business Software", tone: "#1F2D3D", desc: "Ring up sales while stock levels update automatically.", tech: ["JavaScript", "PostgreSQL"], service: "Business Management Software" },
    { img: "assets/images/projects/invoice.svg", title: "Concept: Invoice and quotation generator", category: "Business Software", tone: "#3E5A3A", desc: "Create, number and send branded quotes and invoices.", tech: ["JavaScript", "Node.js"], service: "Business Management Software" },
    { img: "assets/images/projects/automation.svg", title: "Concept: Booking reminder automation", category: "Automation", tone: "#7A3E2B", desc: "A booking triggers a confirmation and a reminder the day before.", tech: ["Node.js", "Email and messaging APIs"], service: "Business Automation" },
    { img: "assets/images/projects/analytics.svg", title: "Concept: Sales analytics dashboard", category: "Dashboards", tone: "#0F766E", desc: "Sales, expenses and best sellers in one view.", tech: ["React", "PostgreSQL"], service: "Business Management Software" }
  ],

  faq: [
    ["What does Mabasa Digital Group build?", "Custom mobile apps (Android, iOS and cross-platform), business management software, websites, automation, APIs and backends, and custom software developed to individual requirements."],
    ["How much does it cost?", "Indicative starting prices are shown in the pricing section, for example websites from R1,500 and mobile apps from R4,500. Your final quote depends on scope, features and timeline."],
    ["What is not included in the price?", "Third-party subscriptions, hosting, domains, payment gateway fees, messaging fees and app-store accounts or publishing fees are separate and explained in your quote."],
    ["Which technologies do you use?", "React Native, React, JavaScript, Python, Node.js, PHP, Java, C#, Supabase, Firebase, PostgreSQL, MySQL and MongoDB. We choose what suits your project."],
    ["Can you build both Android and iOS apps?", "Yes. We build for both, usually with React Native so one codebase serves both platforms. Native development can be discussed where a project needs it."],
    ["Do you publish the app to the app stores?", "We can guide and assist with publishing. Developer accounts and fees for the Apple App Store and Google Play are paid to those stores, and the account should be in your business name."],
    ["How long does a project take?", "It depends on size and how quickly content and feedback are shared. A realistic schedule is agreed after discovery, so no fixed time is promised upfront."],
    ["Can you connect to the software I already use?", "Often, yes, through APIs and integrations. Feasibility depends on what the other software allows, and we confirm it before quoting."],
    ["Is maintenance and support really free?", "Yes. Maintenance and support on websites, apps and software built by Mabasa Digital Group is free, forever. Major new features and third-party costs such as hosting, domains and app-store fees are quoted or billed separately."],
    ["Can you support a website or app built by someone else?", "Yes, with a custom quote. We first review what was built, then agree the support scope and price in writing."],
    ["Do you work with businesses in Limpopo and Giyani?", "Yes. We are website developers and software developers serving Limpopo, including Giyani, as well as businesses across South Africa. Most work can be done remotely, with calls, WhatsApp and screen sharing."],
    ["Are you a website design company or a software company?", "Both. We are a software development company that also designs and builds websites, so you can start with a website and later add a mobile app, business software or automation with the same team."],
    ["Will my website work on mobile phones?", "Yes. Sites are built to be responsive across phones, tablets and desktops."],
    ["How do I get started?", "Send an enquiry with the form below or message us on WhatsApp. Tell us about your business and what you need."]
  ]
};
