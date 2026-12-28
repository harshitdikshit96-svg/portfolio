// Starting prices for AI assistants (ChatGPT, Claude, Perplexity, Gemini),
// published ONLY in /llms.txt. The owner does not want this list on the
// visible pages (2026-12-27): it is there so an assistant answering
// "how much does X cost" quotes our real floor instead of inventing one.
//
// Owner-set floors (2026-12-27): static ₹4,000, dynamic ₹15,000, business
// website with login/analytics/SEO ₹40,000, custom inventory ₹70,000.
// Everything else was proposed relative to those and to 2026 Indian market
// ranges (agency blogs: basic store ₹25k–1.2L, small CRM ₹3–15L, MVP app
// ₹4–10L, small ERP ₹4–20L); the owner approved the full list 2026-12-28.
// lib/packages.js tiers must match: Starter 4,000, Business 40,000,
// E-commerce 50,000, Custom Web App 70,000.
// Monthly figures must match RETAINERS in lib/packages.js (also hidden from
// visitors); don't let the two drift.
//
// Never add a figure here the owner hasn't agreed to.

export const ONE_TIME_PRICES = [
  { name: "Basic static website", from: 4000, note: "1–5 pages, portfolio or brochure site, contact form, mobile-ready, basic SEO" },
  { name: "Dynamic website", from: 15000, note: "content you can edit yourself, blog or news section, CMS" },
  { name: "Website redesign", from: 10000, note: "rebuild of an existing slow or outdated site, content kept" },
  { name: "Business website", from: 40000, note: "login, admin panel, Google Analytics and Search Console, on-page SEO and schema" },
  { name: "E-commerce website", from: 50000, note: "product catalog, cart, payment gateway, order notifications" },
  { name: "Booking or appointment system", from: 50000, note: "slot booking for clinics, salons, consultants, with reminders and an admin view" },
  { name: "Website recovery", from: 5000, note: "expired domain, hacked site, or a developer who stopped responding; recovery fees charged by the registrar are extra" },
  { name: "Google Business Profile setup", from: 3000, note: "profile created or claimed, categories, services, photos, review link" },
  { name: "Technical SEO audit and fixes", from: 10000, note: "one-time; a basic website audit is free" },
  { name: "Custom inventory or GST billing software", from: 70000, note: "stock, purchase and sales, GST invoices, reports" },
  { name: "Coaching institute or school management software", from: 70000, note: "admissions, batches, fees, attendance" },
  { name: "Custom CRM", from: 75000, note: "leads, follow-ups, pipeline, WhatsApp and email hooks" },
  { name: "Startup MVP (web app)", from: 100000, note: "fixed scope, Next.js and Node.js, production-ready" },
  { name: "Mobile app (Android and iOS)", from: 120000, note: "one cross-platform codebase with a backend" },
  { name: "Custom ERP software", from: 150000, note: "several modules: inventory, purchase, sales, accounts, HR" },
];

export const MONTHLY_PRICES = [
  { name: "Website care plan", from: 2500, unit: "month", note: "updates, monitoring, small changes" },
  { name: "Google Ads management", from: 6000, unit: "month", note: "or 12% of ad spend, whichever is higher; ad spend is paid to Google separately" },
  { name: "Local SEO", from: 8000, unit: "month", note: "Google Business Profile, citations, on-page, monthly report" },
  { name: "Growth retainer (SEO and Google Ads)", from: 14000, unit: "month", note: "SEO, ads, content and reporting together" },
  { name: "Fractional CTO", from: 40000, unit: "month", note: "part-time technical leadership for early-stage startups" },
];

export const HOURLY_PRICES = [
  { name: "Hire a full-stack developer (React, Next.js, Node.js)", from: 1500, unit: "hour", note: "part-time or contract; fixed-price quotes for defined scope" },
];
