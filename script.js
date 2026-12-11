/**
 * Mark Francis Flores — Sample Static Portfolio Script
 *
 * How to customize:
 * 1. Update `FEATURED_PROJECTS` below with your exact builders, roles, and screenshots.
 * 2. Update or curate `ALL_CLIENT_SITES` as needed.
 */

const FEATURED_PROJECTS = [
  {
    id: "auscorp-finance",
    title: "Auscorp Finance",
    domain: "auscorpfinance.com.au",
    url: "https://auscorpfinance.com.au",
    category: "corporate",
    categoryLabel: "Corporate & Finance",
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
    shortDesc:
      "Sample entry: Commercial finance & brokerage website focused on lead generation, clear service hierarchy, and fast mobile performance.",
    tags: ["WordPress", "Sample: Update Builder", "Responsive UI"],
    promptsToFill: [
      "Which page builder or custom theme was used? (e.g., Bricks / Elementor / Oxygen)",
      "What was your main contribution? (Full build, mockup conversion, speed optimization, forms)",
      "Any measurable result or notable integration? (CRM, calculator, Cloudflare)"
    ]
  },
  {
    id: "ma-wealth",
    title: "MA Wealth",
    domain: "mawealth.com.au",
    url: "https://mawealth.com.au/",
    category: "corporate",
    categoryLabel: "Corporate & Finance",
    gradient: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    shortDesc:
      "Sample entry: Financial advisory web presence designed to communicate trust, structured service pages, and client inquiry flows.",
    tags: ["WordPress", "Sample: Update Stack", "Business Site"],
    promptsToFill: [
      "Builder or theme architecture used",
      "Custom post types, ACF fields, or interactive modules implemented",
      "Hosting & optimization setup (e.g., GridPane, Cloudflare)"
    ]
  },
  {
    id: "childrens-doctor",
    title: "The Children's Doctor",
    domain: "thechildrensdoctor.com.au",
    url: "https://thechildrensdoctor.com.au/",
    category: "health",
    categoryLabel: "Health & Coaching",
    gradient: "linear-gradient(135deg, #0d9488 0%, #0284c7 100%)",
    shortDesc:
      "Sample entry: Pediatric healthcare website prioritizing accessible typography, patient resources, and clear appointment pathways.",
    tags: ["WordPress", "Healthcare UI", "Accessibility"],
    promptsToFill: [
      "Builder/theme used and responsive design approach",
      "Booking/contact workflow or custom clinic pages built",
      "Ongoing maintenance or speed improvements handled"
    ]
  },
  {
    id: "chrysalis-health",
    title: "Chrysalis Health & Wellbeing",
    domain: "chrysalishealthandwellbeing.com.au",
    url: "https://chrysalishealthandwellbeing.com.au",
    category: "health",
    categoryLabel: "Health & Coaching",
    gradient: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    shortDesc:
      "Sample entry: Health and wellbeing platform tailored for calm visual presentation, practitioner profiles, and service discovery.",
    tags: ["WordPress", "Sample: Update Builder", "Mockup Conversion"],
    promptsToFill: [
      "Exact page builder or custom theme used",
      "Practitioner / service templates created",
      "Plugins or booking integrations configured"
    ]
  },
  {
    id: "jade-pools",
    title: "Jade Pools",
    domain: "jadepools.com.au",
    url: "https://jadepools.com.au/",
    category: "trades",
    categoryLabel: "Trades & Services",
    gradient: "linear-gradient(135deg, #0369a1 0%, #06b6d4 100%)",
    shortDesc:
      "Sample entry: Visual portfolio and quote-driven website showcasing completed pool builds with gallery layouts and mobile-first navigation.",
    tags: ["WordPress", "Gallery / Portfolio", "Lead Capture"],
    promptsToFill: [
      "How project galleries were structured (custom post types / builder loop)",
      "Image optimization & Core Web Vitals work done",
      "Quote request or CRM integration"
    ]
  },
  {
    id: "buzz-web-media",
    title: "Buzz Web Media",
    domain: "buzzwebmedia.com.au",
    url: "https://buzzwebmedia.com.au/",
    category: "creative",
    categoryLabel: "Agency & Creative",
    gradient: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    shortDesc:
      "Sample entry: Digital agency website showcasing web services and portfolio capabilities for Australian small-to-midsize businesses.",
    tags: ["WordPress", "Agency Site", "Performance"],
    promptsToFill: [
      "Your role as sole developer on the agency's flagship site",
      "Builder, custom CSS/JS animations, or conversion sections",
      "Hosting & security stack used"
    ]
  }
];

const ALL_CLIENT_SITES = [
  "https://catekemp.au/",
  "https://buzzwebmedia.com.au/",
  "https://focal.contact/",
  "https://theadviserbrand.com.au/",
  "https://irisgroupcoaching.com/",
  "https://leadinghumans.com.au/",
  "https://allfire.com.au",
  "https://allwestfs.com.au",
  "https://thechildrensdoctor.com.au/",
  "https://allfireflowcontrol.com.au",
  "https://qldfs.com.au",
  "https://foralexandsam.com/",
  "https://www.rachelmatthewsauthor.com/",
  "https://jadepools.com.au/",
  "https://chrysalishealthandwellbeing.com.au",
  "https://mawealth.com.au/",
  "https://auscorpfinance.com.au",
  "https://twlawless.com/"
];

// ==========================================================================
// Theme Management
// ==========================================================================
const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  rootEl.setAttribute("data-theme", initial);
}

themeToggleBtn?.addEventListener("click", () => {
  const current = rootEl.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

initTheme();

// ==========================================================================
// Mobile Navigation
// ==========================================================================
const navToggleBtn = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

navToggleBtn?.addEventListener("click", () => {
  const isOpen = navToggleBtn.getAttribute("aria-expanded") === "true";
  navToggleBtn.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggleBtn?.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});

// ==========================================================================
// Featured Projects Rendering & Filtering
// ==========================================================================
const projectsGrid = document.getElementById("featured-projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function createTagList(tags) {
  const ul = document.createElement("ul");
  ul.className = "tag-list";
  tags.forEach((tag) => {
    const li = document.createElement("li");
    li.textContent = tag;
    ul.appendChild(li);
  });
  return ul;
}

function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = "";

  const filtered =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const preview = document.createElement("div");
    preview.className = "project-preview";

    const mockup = document.createElement("div");
    mockup.className = "browser-mockup";

    const bar = document.createElement("div");
    bar.className = "browser-bar";

    const dots = document.createElement("div");
    dots.className = "browser-dots";
    dots.setAttribute("aria-hidden", "true");
    dots.innerHTML = "<span></span><span></span><span></span>";

    const urlLabel = document.createElement("span");
    urlLabel.className = "browser-url";
    urlLabel.textContent = project.domain;

    bar.append(dots, urlLabel);

    const canvas = document.createElement("div");
    canvas.className = "browser-canvas";
    canvas.style.background = project.gradient;

    const badge = document.createElement("span");
    badge.className = "canvas-badge";
    badge.textContent = project.categoryLabel;

    const canvasTitle = document.createElement("div");
    canvasTitle.className = "canvas-title";
    canvasTitle.textContent = project.title;

    canvas.append(badge, canvasTitle);
    mockup.append(bar, canvas);
    preview.appendChild(mockup);

    const body = document.createElement("div");
    body.className = "project-body";

    const topRow = document.createElement("div");
    topRow.className = "project-top";

    const catSpan = document.createElement("span");
    catSpan.className = "project-category";
    catSpan.textContent = project.categoryLabel;

    const sampleTag = document.createElement("span");
    sampleTag.className = "sample-tag";
    sampleTag.textContent = "Sample Copy";

    topRow.append(catSpan, sampleTag);

    const h3 = document.createElement("h3");
    h3.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.shortDesc;

    const tagsEl = createTagList(project.tags);

    const actions = document.createElement("div");
    actions.className = "project-actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "link-btn";
    detailsBtn.textContent = "Case Study Template";
    detailsBtn.addEventListener("click", () => openProjectModal(project));

    const liveLink = document.createElement("a");
    liveLink.className = "live-link";
    liveLink.href = project.url;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.textContent = "Visit Site ↗";

    actions.append(detailsBtn, liveLink);
    body.append(topRow, h3, desc, tagsEl, actions);
    card.append(preview, body);
    projectsGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter || "all");
  });
});

renderProjects("all");

// ==========================================================================
// Client Website Archive Search
// ==========================================================================
const archiveList = document.getElementById("archive-list");
const archiveSearch = document.getElementById("archive-search");
const archiveCount = document.getElementById("archive-count");

function cleanDomain(url) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function renderArchive(query = "") {
  if (!archiveList) return;
  const normalized = query.trim().toLowerCase();
  const matches = ALL_CLIENT_SITES.filter((url) =>
    cleanDomain(url).toLowerCase().includes(normalized)
  );

  archiveList.innerHTML = "";
  if (archiveCount) {
    archiveCount.textContent = String(matches.length);
  }

  if (matches.length === 0) {
    const empty = document.createElement("li");
    empty.className = "archive-empty";
    empty.textContent = `No client domains matching "${query}".`;
    archiveList.appendChild(empty);
    return;
  }

  matches.forEach((url) => {
    const li = document.createElement("li");
    li.className = "archive-item";

    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const domainSpan = document.createElement("span");
    domainSpan.className = "archive-domain";
    domainSpan.textContent = cleanDomain(url);

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(domainSpan, arrow);
    li.appendChild(link);
    archiveList.appendChild(li);
  });
}

archiveSearch?.addEventListener("input", (event) => {
  renderArchive(event.target.value);
});

renderArchive();

// ==========================================================================
// Project Modal
// ==========================================================================
const modalBackdrop = document.getElementById("project-modal");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalHighlights = document.getElementById("modal-highlights");
const modalTags = document.getElementById("modal-tags");
const modalLiveLink = document.getElementById("modal-live-link");
const modalCloseTop = document.getElementById("modal-close");
const modalCloseBottom = document.getElementById("modal-close-btn");

let lastFocusedElement = null;

function openProjectModal(project) {
  if (!modalBackdrop) return;
  lastFocusedElement = document.activeElement;

  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.shortDesc;
  modalLiveLink.href = project.url;

  modalHighlights.innerHTML = "";
  project.promptsToFill.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalTags.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag-pill";
    span.textContent = tag;
    modalTags.appendChild(span);
  });

  modalBackdrop.hidden = false;
  modalCloseTop?.focus();
}

function closeProjectModal() {
  if (!modalBackdrop || modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

modalCloseTop?.addEventListener("click", closeProjectModal);
modalCloseBottom?.addEventListener("click", closeProjectModal);

modalBackdrop?.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
    closeProjectModal();
  }
});

// ==========================================================================
// Toast & Copy Email Helpers
// ==========================================================================
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function attachCopyHandler(buttonId) {
  const btn = document.getElementById(buttonId);
  btn?.addEventListener("click", async () => {
    const email = btn.dataset.email || "markfcflores@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

attachCopyHandler("copy-email-hero");
attachCopyHandler("copy-email-contact");

// ==========================================================================
// Contact Form (Static Mailto Fallback)
// ==========================================================================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  const email = document.getElementById("sender-email").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill out your name, email, and message.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:markfcflores@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email client with the pre-filled message...";
});

// ==========================================================================
// Footer Year
// ==========================================================================
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
