/* =========================================================================
   ONE-PAGE COACHING TEMPLATE — main.js  (the engine)
   Reads window.SITE_CONFIG (from config.js) and renders the entire page.
   You should NOT need to edit this file per client — only config.js.
   Empty config sections automatically hide.
   ========================================================================= */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};

  /* ----------------------------- helpers ----------------------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(v) {
    if (v == null) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "string") return v.trim().length > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }
  function digits(s) { return String(s || "").replace(/[^\d]/g, ""); }

  function telLink() {
    var p = (C.contact && (C.contact.phone || C.contact.phoneDisplay)) || "";
    return "tel:" + (p.charAt(0) === "+" ? "+" : "") + digits(p);
  }
  function waLink(customText) {
    var ct = C.contact || {};
    var num = digits(ct.whatsapp || ct.phone || ct.phoneDisplay);
    var msg = customText || ct.whatsappMessage || ("Hi, I would like to know more about " + (C.brand && C.brand.name ? C.brand.name : "your classes") + ".");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  // SVG icons (inline so the site has zero external dependencies)
  var ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.06 24l1.7-6.16a11.86 11.86 0 1 1 4.43 4.36zM6.6 20.2l.37.22a9.86 9.86 0 1 0-3.3-3.25l.24.38-1 3.6zM17.4 14.3c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12s-.62.78-.76.94-.28.18-.52.06a8.06 8.06 0 0 1-2.37-1.46 8.9 8.9 0 0 1-1.64-2.04c-.17-.3 0-.45.13-.6.11-.12.24-.3.36-.46.12-.16.16-.27.24-.45.08-.18.04-.34-.02-.46s-.54-1.3-.74-1.78c-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.5.58.19 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>',
    star: "★",
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.86s0 3.6-.07 4.86c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.9.07s-3.6 0-4.86-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.86c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5 0-4.74.07-.9.04-1.38.19-1.7.31-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.32-.27.8-.31 1.7C3.43 8.5 3.42 8.85 3.42 12s0 3.5.07 4.74c.04.9.19 1.38.31 1.7.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.12.8.27 1.7.31 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c.9-.04 1.38-.19 1.7-.31.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.32.27-.8.31-1.7.07-1.24.07-1.59.07-4.74s0-3.5-.07-4.74c-.04-.9-.19-1.38-.31-1.7a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.32-.12-.8-.27-1.7-.31C15.5 4 15.15 4 12 4zm0 3.06A4.94 4.94 0 1 1 12 17a4.94 4.94 0 0 1 0-9.88zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zM17.1 6.3a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.45 2.9h-2.35v7A10 10 0 0 0 22 12z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5zM9.8 15.3V8.7l5.7 3.3z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.6 4 2.3-1 1.7-5-2.9V7h2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7L4.5 6.5h15z"/></svg>'
  };

  // Deterministic colour from a string (for initials avatars / gallery tiles)
  function colorFrom(str) {
    var palette = ["#0d6efd","#6610f2","#d63384","#dc3545","#fd7e14","#198754","#0dcaf0","#6f42c1","#20c997","#e83e8c","#fd9843","#0aa2c0"];
    var h = 0, s = String(str || "x");
    for (var i = 0; i < s.length; i++) h = s.charCodeAt(i) + ((h << 5) - h);
    return palette[Math.abs(h) % palette.length];
  }
  function initials(name) {
    var p = String(name || "").trim().split(/\s+/);
    return ((p[0] ? p[0][0] : "") + (p[1] ? p[1][0] : "")).toUpperCase() || "★";
  }
  function avatar(person, cls) {
    cls = cls || "avatar";
    if (person && person.photo) {
      return '<img class="' + cls + '" src="' + esc(person.photo) + '" alt="' + esc(person.name || "") + '" loading="lazy">';
    }
    var name = (person && person.name) || "";
    return '<div class="' + cls + '" style="background:' + colorFrom(name) + '">' + esc(initials(name)) + "</div>";
  }
  function stars(n) {
    n = n || 5; var out = "";
    for (var i = 0; i < 5; i++) out += i < n ? ICON.star : "☆";
    return out;
  }

  /* ----------------------------- theme + SEO ----------------------------- */
  function applyTheme() {
    var t = C.theme || {};
    var root = document.documentElement.style;
    if (t.primary) root.setProperty("--primary", t.primary);
    if (t.primaryDark) root.setProperty("--primary-dark", t.primaryDark);
    if (t.accent) root.setProperty("--accent", t.accent);
    if (t.bgAlt) root.setProperty("--bg-alt", t.bgAlt);
    var m = document.getElementById("meta-theme-color");
    if (m && t.primary) m.setAttribute("content", t.primary);
  }

  function setSEO() {
    var seo = C.seo || {};
    var brand = C.brand || {};
    var title = seo.title || ((brand.name || "Coaching Institute") + (brand.tagline ? " — " + brand.tagline : ""));
    var desc = seo.description || (C.hero && C.hero.subheadline) || "";
    document.title = title;
    function set(id, attr, val) { var e = document.getElementById(id); if (e && val) e.setAttribute(attr, val); }
    set("meta-description", "content", desc);
    set("og-title", "content", title);
    set("og-description", "content", desc);
    set("og-image", "content", seo.ogImage || "");
    set("og-url", "content", seo.url || "");

    // LocalBusiness / EducationalOrganization schema for "near me" search
    var ct = C.contact || {};
    var schema = {
      "@context": "https://schema.org",
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "name": brand.name || "",
      "description": desc,
      "telephone": ct.phone || ct.phoneDisplay || "",
      "url": seo.url || "",
      "image": seo.ogImage || "",
      "address": { "@type": "PostalAddress", "streetAddress": ct.address || "" },
      "openingHours": ct.hours || ""
    };
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(schema);
    document.head.appendChild(s);
  }

  /* ----------------------------- sections ----------------------------- */
  function sectionHead(eyebrow, title, sub) {
    return '<div class="section-head">' +
      (eyebrow ? '<span class="eyebrow">' + esc(eyebrow) + "</span>" : "") +
      "<h2>" + esc(title) + "</h2>" +
      (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div>";
  }

  function buildHeader() {
    var brand = C.brand || {};
    var nav = (C._nav || []).map(function (n) {
      return '<a href="#' + n.id + '">' + esc(n.label) + "</a>";
    }).join("");

    var logo = brand.logoImage
      ? '<img class="brand-logo" src="' + esc(brand.logoImage) + '" alt="' + esc(brand.name) + '">'
      : '<span class="brand-badge">' + esc(initials(brand.name)) + "</span>";

    document.getElementById("site-header").innerHTML =
      '<div class="header-inner">' +
        '<a class="brand" href="#top">' + logo +
          '<span class="brand-name">' + esc(brand.name || "Your Institute") +
            (brand.tagline ? '<span class="brand-sub">' + esc(brand.tagline) + "</span>" : "") +
          "</span>" +
        "</a>" +
        '<nav class="main-nav">' + nav + "</nav>" +
        '<div class="header-cta">' +
          '<a class="btn btn-call btn-sm" href="' + telLink() + '">' + ICON.phone + " Call</a>" +
          '<a class="btn btn-wa btn-sm" href="' + waLink() + '" target="_blank" rel="noopener">' + ICON.wa + " WhatsApp</a>" +
          '<a class="icon-btn" href="' + telLink() + '" aria-label="Call">' + ICON.phone + "</a>" +
          '<a class="icon-btn wa" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.wa + "</a>" +
        "</div>" +
      "</div>";
  }

  function heroHTML() {
    var h = C.hero || {}, brand = C.brand || {};
    var style = h.image ? ' style="background-image:linear-gradient(140deg,rgba(0,0,0,.6),rgba(0,0,0,.35)),url(\'' + esc(h.image) + "');\"" : "";
    var trust = (h.trustStrip || []).map(function (t) {
      return '<div class="ts"><b>' + esc(t.number) + "</b><span>" + esc(t.label) + "</span></div>";
    }).join("");
    return '<section class="hero' + (h.image ? " has-image" : "") + '" id="top"' + style + ">" +
      '<div class="hero-inner">' +
        (h.eyebrow ? '<span class="eyebrow"><span class="dot"></span>' + esc(h.eyebrow) + "</span>" : "") +
        "<h1>" + esc(h.headline || brand.name || "Admissions Open") + "</h1>" +
        (h.subheadline ? '<p class="sub">' + esc(h.subheadline) + "</p>" : "") +
        (h.outcome ? '<span class="outcome">' + esc(h.outcome) + "</span>" : "") +
        '<div class="hero-cta">' +
          '<a class="btn btn-wa" href="' + waLink(h.ctaMessage) + '" target="_blank" rel="noopener">' + ICON.wa + " " + esc(h.ctaWhatsappLabel || "WhatsApp Us") + "</a>" +
          '<a class="btn btn-call" href="' + telLink() + '">' + ICON.phone + " " + esc(h.ctaCallLabel || "Call Now") + "</a>" +
        "</div>" +
        (trust ? '<div class="trust-strip">' + trust + "</div>" : "") +
      "</div>" +
    "</section>";
  }

  function coursesHTML() {
    if (!has(C.courses)) return "";
    var cards = C.courses.map(function (c) {
      var meta = [];
      if (c.batch) meta.push('<span class="tag">' + esc(c.batch) + "</span>");
      if (c.duration) meta.push('<span class="tag alt">' + esc(c.duration) + "</span>");
      return '<div class="card">' +
        (c.icon ? '<div class="ic">' + esc(c.icon) + "</div>" : "") +
        "<h3>" + esc(c.name) + "</h3>" +
        (c.description ? "<p>" + esc(c.description) + "</p>" : "") +
        (meta.length ? '<div class="meta">' + meta.join("") + "</div>" : "") +
      "</div>";
    }).join("");
    return '<section class="block" id="courses"><div class="container">' +
      sectionHead(C.coursesEyebrow || "Courses & Batches", C.coursesTitle || "What We Teach", C.coursesSub || "") +
      '<div class="grid grid-3">' + cards + "</div></div></section>";
  }

  function resultsHTML() {
    var r = C.results;
    if (!has(r) || (!has(r.stats) && !has(r.toppers))) return "";
    var statsBand = has(r.stats) ? '<div class="stats-band">' + r.stats.map(function (s) {
      return '<div class="stat"><b>' + esc(s.number) + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("") + "</div>" : "";
    var toppers = has(r.toppers) ? '<div class="toppers">' + r.toppers.map(function (t) {
      return '<div class="topper">' +
        (t.rank ? '<span class="rank">' + esc(t.rank) + "</span>" : "") +
        avatar(t) +
        "<h4>" + esc(t.name) + "</h4>" +
        (t.score ? '<div class="score">' + esc(t.score) + "</div>" : "") +
        (t.exam ? '<div class="exam">' + esc(t.exam) + "</div>" : "") +
      "</div>";
    }).join("") + "</div>" : "";
    return '<section class="block alt" id="results"><div class="container">' +
      sectionHead(r.eyebrow || "Our Results", r.heading || "Toppers Who Made Us Proud", r.subheading || "") +
      statsBand + toppers + "</div></section>";
  }

  function whyHTML() {
    if (!has(C.why)) return "";
    var cards = C.why.map(function (w) {
      return '<div class="card">' +
        (w.icon ? '<div class="ic">' + esc(w.icon) + "</div>" : "") +
        "<h3>" + esc(w.title) + "</h3>" +
        (w.description ? "<p>" + esc(w.description) + "</p>" : "") +
      "</div>";
    }).join("");
    return '<section class="block" id="why"><div class="container">' +
      sectionHead(C.whyEyebrow || "Why Choose Us", C.whyTitle || "Why Parents & Students Trust Us", C.whySub || "") +
      '<div class="grid grid-3">' + cards + "</div></div></section>";
  }

  function facultyHTML() {
    if (!has(C.faculty)) return "";
    var cards = C.faculty.map(function (f) {
      return '<div class="card faculty-card">' + avatar(f) +
        "<h4>" + esc(f.name) + "</h4>" +
        (f.subject ? '<div class="role">' + esc(f.subject) + "</div>" : "") +
        (f.qualification ? '<div class="qual">' + esc(f.qualification) + "</div>" : "") +
        (f.experience ? '<div class="qual">' + esc(f.experience) + "</div>" : "") +
      "</div>";
    }).join("");
    return '<section class="block alt" id="faculty"><div class="container">' +
      sectionHead(C.facultyEyebrow || "Our Faculty", C.facultyTitle || "Learn From The Best", C.facultySub || "") +
      '<div class="grid grid-4">' + cards + "</div></div></section>";
  }

  function galleryHTML() {
    if (!has(C.gallery)) return "";
    var tiles = C.gallery.map(function (g, i) {
      if (typeof g === "string" && g) {
        return '<div class="g-tile"><img src="' + esc(g) + '" alt="Gallery ' + (i + 1) + '" loading="lazy"></div>';
      }
      var label = (g && g.label) || ["Classroom","Library","Lab","Faculty Room","Seminar","Campus"][i % 6];
      return '<div class="g-tile" style="background:linear-gradient(135deg,' + colorFrom(label + i) + ',' + colorFrom(label) + ')"><span>' + esc(label) + "</span></div>";
    }).join("");
    return '<section class="block" id="gallery"><div class="container">' +
      sectionHead(C.galleryEyebrow || "Gallery", C.galleryTitle || "Inside Our Campus", C.gallerySub || "") +
      '<div class="gallery">' + tiles + "</div></div></section>";
  }

  function testimonialsHTML() {
    if (!has(C.testimonials)) return "";
    var cards = C.testimonials.map(function (t) {
      return '<div class="testi">' +
        '<div class="stars">' + stars(t.rating) + "</div>" +
        "<p>“" + esc(t.text) + "”</p>" +
        '<div class="who">' + avatar(t) +
          "<div><b>" + esc(t.name) + "</b>" + (t.role ? "<span>" + esc(t.role) + "</span>" : "") + "</div>" +
        "</div></div>";
    }).join("");
    return '<section class="block alt" id="testimonials"><div class="container">' +
      sectionHead(C.testimonialsEyebrow || "Reviews", C.testimonialsTitle || "What Parents & Students Say", C.testimonialsSub || "") +
      '<div class="grid grid-3">' + cards + "</div></div></section>";
  }

  function ctaBandHTML() {
    var cta = C.ctaBand || {};
    return '<section class="cta-band" id="enquire"><div class="container">' +
      "<h2>" + esc(cta.title || "Book a Free Demo Class Today") + "</h2>" +
      "<p>" + esc(cta.subtitle || "Seats fill fast every admission season. Message us now and we'll reserve a free demo class for your child.") + "</p>" +
      '<div class="hero-cta">' +
        '<a class="btn btn-wa" href="' + waLink(cta.whatsappMessage || ("Hi, I want to book a FREE demo class at " + (C.brand && C.brand.name ? C.brand.name : "your institute") + ".")) + '" target="_blank" rel="noopener">' + ICON.wa + " " + esc(cta.whatsappLabel || "Book on WhatsApp") + "</a>" +
        '<a class="btn btn-call" href="' + telLink() + '">' + ICON.phone + " " + esc(cta.callLabel || "Call to Enquire") + "</a>" +
      "</div></div></section>";
  }

  function locationHTML() {
    var ct = C.contact || {};
    if (!has(ct.address) && !has(ct.mapEmbed) && !has(ct.hours)) return "";
    var rows = "";
    if (ct.address) rows += '<div class="row"><div class="ic">' + ICON.pin + '</div><div><b>Address</b><span>' + esc(ct.address) + "</span></div></div>";
    if (ct.hours) rows += '<div class="row"><div class="ic">' + ICON.clock + '</div><div><b>Timings</b><span>' + esc(ct.hours) + "</span></div></div>";
    rows += '<div class="row"><div class="ic">' + ICON.phone + '</div><div><b>Phone</b><span>' + esc(ct.phoneDisplay || ct.phone || "") + "</span></div></div>";
    if (ct.email) rows += '<div class="row"><div class="ic">' + ICON.mail + '</div><div><b>Email</b><span>' + esc(ct.email) + "</span></div></div>";

    var mapSrc = ct.mapEmbed
      ? ct.mapEmbed
      : (ct.address ? "https://maps.google.com/maps?q=" + encodeURIComponent(ct.address) + "&z=15&output=embed" : "");
    var map = mapSrc ? '<div class="map-embed"><iframe src="' + esc(mapSrc) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe></div>' : "";

    return '<section class="block" id="contact"><div class="container">' +
      sectionHead(C.contactEyebrow || "Visit Us", C.contactTitle || "Find Us / Get In Touch", C.contactSub || "") +
      '<div class="loc-wrap"><div class="loc-info card">' + rows +
        '<div class="meta" style="margin-top:16px"><a class="btn btn-wa btn-sm" href="' + waLink() + '" target="_blank" rel="noopener">' + ICON.wa + ' WhatsApp</a>' +
        '<a class="btn btn-call btn-sm" href="' + telLink() + '">' + ICON.phone + " Call</a></div>" +
      "</div>" + map + "</div></div></section>";
  }

  function faqHTML() {
    if (!has(C.faq)) return "";
    var items = C.faq.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
    return '<section class="block alt" id="faq"><div class="container">' +
      sectionHead(C.faqEyebrow || "FAQ", C.faqTitle || "Common Questions", C.faqSub || "") +
      '<div class="faq">' + items + "</div></div></section>";
  }

  function buildFooter() {
    var brand = C.brand || {}, ct = C.contact || {}, soc = C.social || {};
    var quick = (C._nav || []).slice(0, 6).map(function (n) {
      return '<a href="#' + n.id + '">' + esc(n.label) + "</a>";
    }).join("");
    var socials = "";
    if (soc.instagram) socials += '<a href="' + esc(soc.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.instagram + "</a>";
    if (soc.facebook) socials += '<a href="' + esc(soc.facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + ICON.facebook + "</a>";
    if (soc.youtube) socials += '<a href="' + esc(soc.youtube) + '" target="_blank" rel="noopener" aria-label="YouTube">' + ICON.youtube + "</a>";

    var logo = brand.logoImage
      ? '<img class="brand-logo" src="' + esc(brand.logoImage) + '" alt="' + esc(brand.name) + '">'
      : '<span class="brand-badge">' + esc(initials(brand.name)) + "</span>";

    document.getElementById("site-footer").innerHTML =
      '<div class="container"><div class="footer-grid">' +
        '<div class="footer-col">' +
          '<a class="brand" href="#top">' + logo + '<span class="brand-name">' + esc(brand.name || "") + "</span></a>" +
          "<p style='margin-top:12px'>" + esc((C.hero && C.hero.subheadline) || brand.tagline || "") + "</p>" +
          (socials ? '<div class="socials">' + socials + "</div>" : "") +
        "</div>" +
        '<div class="footer-col"><h5>Quick Links</h5>' + quick + "</div>" +
        '<div class="footer-col"><h5>Contact</h5>' +
          (ct.phoneDisplay || ct.phone ? '<a href="' + telLink() + '">' + esc(ct.phoneDisplay || ct.phone) + "</a>" : "") +
          (ct.email ? '<a href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + "</a>" : "") +
          (ct.address ? "<p>" + esc(ct.address) + "</p>" : "") +
        "</div>" +
        '<div class="footer-col"><h5>Admissions Open</h5>' +
          "<p>" + esc((C.ctaBand && C.ctaBand.subtitle) || "Message us for fees, batch timings and a free demo class.") + "</p>" +
          '<a class="btn btn-wa btn-sm" href="' + waLink() + '" target="_blank" rel="noopener" style="margin-top:6px">' + ICON.wa + " Enquire Now</a>" +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + esc(brand.name || "") + ". All rights reserved.</span>" +
      "<span>" + esc(C.footerNote || "Admissions open · Free demo class available") + "</span></div></div>";
  }

  function buildFloating() {
    document.getElementById("floating-actions").innerHTML =
      '<a class="fab wa" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><span class="pulse"></span>' + ICON.wa + "</a>";

    document.getElementById("mobile-bar").innerHTML =
      '<a class="call" href="' + telLink() + '">' + ICON.phone + " Call Now</a>" +
      '<a class="wa" href="' + waLink() + '" target="_blank" rel="noopener">' + ICON.wa + " WhatsApp</a>";
    document.body.classList.add("has-mobile-bar");
  }

  /* ----------------------------- boot ----------------------------- */
  function buildNav() {
    var map = [
      ["courses", C.courses, C.navLabels && C.navLabels.courses || "Courses"],
      ["results", C.results && (has(C.results.stats) || has(C.results.toppers)) ? C.results : null, C.navLabels && C.navLabels.results || "Results"],
      ["faculty", C.faculty, C.navLabels && C.navLabels.faculty || "Faculty"],
      ["testimonials", C.testimonials, C.navLabels && C.navLabels.testimonials || "Reviews"],
      ["contact", (C.contact && (has(C.contact.address) || has(C.contact.mapEmbed))) ? C.contact : null, C.navLabels && C.navLabels.contact || "Contact"],
      ["faq", C.faq, C.navLabels && C.navLabels.faq || "FAQ"]
    ];
    C._nav = map.filter(function (m) { return has(m[1]); }).map(function (m) { return { id: m[0], label: m[2] }; });
  }

  function render() {
    applyTheme();
    buildNav();
    setSEO();
    buildHeader();

    document.getElementById("app").innerHTML =
      heroHTML() +
      coursesHTML() +
      resultsHTML() +
      whyHTML() +
      facultyHTML() +
      galleryHTML() +
      testimonialsHTML() +
      ctaBandHTML() +
      locationHTML() +
      faqHTML();

    buildFooter();
    buildFloating();

    // Header shadow on scroll
    var header = document.getElementById("site-header");
    function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
