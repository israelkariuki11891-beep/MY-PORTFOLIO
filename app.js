/* =========================================
   1. Project Case-Study Data
   ========================================= */
const PROJECTS = {
  devtrack: {
    title: "DevTrack Studio",
    badge: "Full-Stack",
    badgeClass: "badge-violet",
    summary:
      "A local-first developer workspace built to manage projects, edit source code, and run live terminal commands from a single browser-based studio.",
    highlights: [
      "Flask + SQLite backend managing user authentication, projects, and file schemas.",
      "Integrated Monaco Editor for in-browser code editing with multi-theme support.",
      "Standalone live PowerShell terminal powered by Socket.IO.",
      "Working SMTP email-based password reset flow with token validation.",
    ],
    tags: ["Python", "Flask", "SQLite", "Monaco Editor", "Socket.IO", "Git"],
    links: [
      {
        label: "View on GitHub →",
        url: "https://github.com/israelkariuki11891-beep",
        primary: true,
      },
    ],
  },
  weatherly: {
    title: "Weatherly",
    badge: "Frontend",
    badgeClass: "badge-cyan",
    summary:
      "A zero-build, multi-page weather telemetry and live precipitation radar dashboard powered entirely by keyless public APIs.",
    highlights: [
      "Four-view SPA with hash routing: Dashboard, Current & Hourly, 7-Day Forecast, and Live Radar Map.",
      "24-hour cubic-bezier SVG temperature curve overlaid with precipitation probability bars.",
      "Leaflet.js map with Esri ArcGIS dark/light basemaps and RainViewer live radar (maxNativeZoom: 7).",
      "Dynamic weather-reactive ambient backgrounds, °C/°F unit persistence, and browser geolocation.",
    ],
    tags: ["HTML5", "CSS3", "Vanilla JS", "Leaflet.js", "Open-Meteo", "RainViewer"],
    links: [
      {
        label: "Weatherly Repo →",
        url: "https://github.com/israelkariuki11891-beep/WEATHERLY",
        primary: true,
      },
    ],
  },
  dental: {
    title: "Dental Clinic Manager",
    badge: "Full-Stack",
    badgeClass: "badge-amber",
    summary:
      "A containerized clinic management web application designed for a real dental practice to organize patient records, schedules, and daily operations.",
    highlights: [
      "Containerized development and runtime workflow using Docker Desktop and WSL 2.",
      "Structured around real-world clinic needs for simple, reliable daily operations.",
      "Iterative version-controlled builds tracked in Git and VS Code.",
    ],
    tags: ["Docker", "WSL 2", "Web App", "Git", "VS Code"],
    links: [
      {
        label: "View GitHub Profile →",
        url: "https://github.com/israelkariuki11891-beep",
        primary: false,
      },
    ],
  },
  fayran: {
    title: "Fayran Talks",
    badge: "Media",
    badgeClass: "badge-pink",
    summary:
      "A collaborative podcast and short-form video concept built around candid recorded conversations, sharp teasers, and AI-assisted visuals.",
    highlights: [
      "Recorded episode concepts under Fayran Show / Fayran Talks.",
      "Short-form teaser clips formatted for TikTok and Instagram reach.",
      "Experimentation with AI-generated video and visual storytelling workflows.",
    ],
    tags: ["Podcast", "Short-Form Video", "AI Media", "Content Production"],
    links: [],
  },
};

/* =========================================
   2. DOM References
   ========================================= */
const dom = {
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  navLinks: document.querySelector(".nav-links"),
  filterButtons: document.querySelectorAll(".filter-btn"),
  projectCards: document.querySelectorAll(".project-card"),
  openModalButtons: document.querySelectorAll("[data-open-modal]"),
  spotlightCards: document.querySelectorAll(".spotlight-card"),
  revealSections: document.querySelectorAll(".reveal"),

  modal: document.getElementById("projectModal"),
  modalClose: document.getElementById("modalClose"),
  modalBadge: document.getElementById("modalBadge"),
  modalTitle: document.getElementById("modalTitle"),
  modalSummary: document.getElementById("modalSummary"),
  modalHighlights: document.getElementById("modalHighlights"),
  modalTags: document.getElementById("modalTags"),
  modalActions: document.getElementById("modalActions"),
};

/* =========================================
   3. Mobile Menu Toggle
   ========================================= */
if (dom.mobileMenuBtn && dom.navLinks) {
  dom.mobileMenuBtn.addEventListener("click", () => {
    dom.navLinks.classList.toggle("open");
  });

  dom.navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      dom.navLinks.classList.remove("open");
    });
  });
}

/* =========================================
   4. Project Filter Tabs
   ========================================= */
dom.filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    dom.filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    dom.projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden-card", !matches);
    });
  });
});

/* =========================================
   5. Interactive Case-Study Modal
   ========================================= */
function openProjectModal(projectKey) {
  const project = PROJECTS[projectKey];
  if (!project) return;

  dom.modalBadge.textContent = project.badge;
  dom.modalBadge.className = `project-badge ${project.badgeClass}`;
  dom.modalTitle.textContent = project.title;
  dom.modalSummary.textContent = project.summary;

  dom.modalHighlights.innerHTML = "";
  project.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    dom.modalHighlights.appendChild(li);
  });

  dom.modalTags.innerHTML = "";
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    dom.modalTags.appendChild(span);
  });

  dom.modalActions.innerHTML = "";
  project.links.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.className = link.primary ? "btn-primary" : "btn-secondary";
    a.textContent = link.label;
    dom.modalActions.appendChild(a);
  });

  dom.modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  dom.modal.classList.add("hidden");
  document.body.style.overflow = "";
}

dom.openModalButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    openProjectModal(btn.dataset.openModal);
  });
});

dom.modalClose.addEventListener("click", closeProjectModal);

dom.modal.addEventListener("click", (e) => {
  if (e.target === dom.modal) closeProjectModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !dom.modal.classList.contains("hidden")) {
    closeProjectModal();
  }
});

/* =========================================
   6. Spotlight Mouse Tracking
   ========================================= */
dom.spotlightCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

/* =========================================
   7. Scroll Reveal Animations
   ========================================= */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  dom.revealSections.forEach((section) => observer.observe(section));
} else {
  dom.revealSections.forEach((section) => section.classList.add("visible"));
}
