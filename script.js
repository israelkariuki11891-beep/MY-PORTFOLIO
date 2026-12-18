const PROJECTS = {
  weatherly: {
    tag: 'CASE STUDY 01 / WEB APP',
    title: 'Weatherly',
    summary:
      'A multi-page weather intelligence dashboard engineered for clarity, fast rendering, and zero-key map tiles.',
    problem:
      'Most beginner weather apps dump every metric onto a single cluttered card with fragile API keys that break in production.',
    arch:
      'Architected around separate dedicated pages powered by Open-Meteo API, Leaflet.js with Esri tiles, and RainViewer live radar layers. Includes a 24-hour SVG temperature curve, °C/°F switching, theme control, and persistent city storage via localStorage.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Open-Meteo API', 'Leaflet.js', 'RainViewer'],
    link: 'https://github.com/israelkariuki11891-beep/WEATHERLY',
    linkText: 'Inspect Weatherly Repo ↗'
  },
  devtrack: {
    tag: 'CASE STUDY 02 / DEVELOPER TOOLING',
    title: 'DevTrack',
    summary:
      'A self-hosted browser development environment unifying project tracking, editing, and shell execution.',
    problem:
      'Jumping between separate trackers, editors, and terminals slows down iterative solo builds and hides project state.',
    arch:
      'Built on a Python Flask backend with SQLite persistence, REST endpoints for project/task management, filesystem editor APIs, and Flask-SocketIO powering an integrated terminal workflow.',
    stack: ['Python', 'Flask', 'Flask-SocketIO', 'SQLite', 'JavaScript'],
    link: 'https://github.com/israelkariuki11891-beep',
    linkText: 'View GitHub Profile ↗'
  },
  fayran: {
    tag: 'CASE STUDY 03 / MEDIA & VENTURE',
    title: 'Fayran Talks',
    summary:
      'A long-form conversational podcast brand built to document technology, ambition, and execution.',
    problem:
      'Great technical builders often stay invisible because they lack a distribution channel that compounds trust.',
    arch:
      'Structured as a repeatable media pipeline: recorded conversational footage, teaser clips engineered for short-form retention, and visual identity tests to validate audience demand before full-season rollout.',
    stack: ['Content Strategy', 'Video Direction', 'Audience Validation'],
    link: 'https://github.com/israelkariuki11891-beep',
    linkText: 'Connect via GitHub ↗'
  }
};

// Live Nairobi/EAT clock
const clockEl = document.getElementById('liveClock');
function updateClock() {
  const now = new Date();
  const formatted = now.toLocaleTimeString('en-KE', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  clockEl.textContent = `${formatted} EAT`;
}
updateClock();
setInterval(updateClock, 15000);

// Current year
document.getElementById('year').textContent = new Date().getFullYear();

// Cursor ambient glow
const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Case study drawer
const drawer = document.getElementById('caseDrawer');
const backdrop = document.getElementById('drawerBackdrop');
const closeBtn = document.getElementById('closeDrawer');

function openDrawer(key) {
  const data = PROJECTS[key];
  if (!data) return;

  document.getElementById('drawerTag').textContent = data.tag;
  document.getElementById('drawerTitle').textContent = data.title;
  document.getElementById('drawerSummary').textContent = data.summary;
  document.getElementById('drawerProblem').textContent = data.problem;
  document.getElementById('drawerArch').textContent = data.arch;

  const stackEl = document.getElementById('drawerStack');
  stackEl.innerHTML = '';
  data.stack.forEach((item) => {
    const span = document.createElement('span');
    span.className = 'stack-chip';
    span.textContent = item;
    stackEl.appendChild(span);
  });

  const linkEl = document.getElementById('drawerLink');
  linkEl.href = data.link;
  linkEl.textContent = data.linkText;

  drawer.classList.add('open');
  backdrop.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.work-row').forEach((row) => {
  row.addEventListener('click', () => openDrawer(row.dataset.project));
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDrawer(row.dataset.project);
    }
  });
});

closeBtn.addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

// Copy email
const copyBtn = document.getElementById('copyEmailBtn');
const feedback = document.getElementById('copyFeedback');
copyBtn.addEventListener('click', async () => {
  const email = 'azam@example.com'; // Replace with your real email
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = `Copied to clipboard → ${email}`;
  } catch {
    feedback.textContent = `Direct email → ${email}`;
  }
});