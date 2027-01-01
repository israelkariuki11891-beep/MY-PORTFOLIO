const FLOW_DATA = [
  { endpoint: 'POST /api/workspace/file', status: '200 OK' },
  { endpoint: 'POST /api/auth/reset', status: '202 ACCEPTED' },
  { endpoint: 'GET /api/projects', status: '200 OK' },
  { endpoint: 'WS /terminal/stream', status: '101 SWITCHING' }
];

const CASES = {
  devtrack: {
    badge: 'Desktop & Browser IDE',
    title: 'DevTrack Studio',
    summary: 'Self-hosted Python, Flask, Socket.IO, and pywebview development environment combining project tracking, code editing, and a live PowerShell terminal.',
    highlights: [
      'Integrated Monaco code editor with clean workspace path resolution.',
      'Real-time PowerShell terminal streaming over Flask-SocketIO and xterm.js.',
      'SQLite persistence (devtrack.db) with SMTP email password-reset flows.'
    ],
    tags: ['Python', 'Flask', 'Flask-SocketIO', 'SQLite', 'pywebview', 'Monaco'],
    link: 'https://github.com/israelkariuki11891-beep'
  },
  dental: {
    badge: 'Docker + PostgreSQL',
    title: 'Dental Clinic App',
    summary: 'Containerized operational web application for a real dental practice, backed by PostgreSQL with persistent pgdata volumes.',
    highlights: [
      'Multi-container Docker Compose setup running on Windows + WSL 2.',
      'PostgreSQL (postgres:16-alpine) configured with persistent volume storage.',
      'Structured for phased rollout from backend schema to patient UI.'
    ],
    tags: ['Docker', 'Docker Compose', 'PostgreSQL', 'WSL 2', 'Python'],
    link: 'https://github.com/israelkariuki11891-beep'
  },
  weatherly: {
    badge: 'Live on GitHub',
    title: 'Weatherly',
    summary: 'Multi-page weather dashboard consuming Open-Meteo API, Leaflet.js basemaps, and RainViewer live radar layers.',
    highlights: [
      '24-hour SVG temperature & precipitation curve with °C/°F unit conversion.',
      'Dynamic weather-reactive themes and persistent city preferences in localStorage.',
      'Clean zero-framework Vanilla JS architecture pushed to GitHub.'
    ],
    tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Open-Meteo', 'Leaflet.js', 'RainViewer'],
    link: 'https://github.com/israelkariuki11891-beep/WEATHERLY'
  },
  dukatrack: {
    badge: 'University Proposal',
    title: 'DukaTrack',
    summary: 'Offline-first credit ledger and dead-stock alert system designed for micro-retailers.',
    highlights: [
      'Tracks customer credit balances and overdue payments reliably.',
      'Flags slow-moving inventory to free up working capital.',
      'Prepared as a university IT project proposal.'
    ],
    tags: ['Offline-First', 'SQL', 'System Design', 'Retail Tech'],
    link: 'https://github.com/israelkariuki11891-beep'
  },
  kikuyu: {
    badge: 'In active development',
    title: 'Kikuyu Trainer',
    summary: 'Lightweight three-file web application supporting daily structured Kikuyu language practice.',
    highlights: [
      'Zero-dependency HTML, CSS, and JavaScript architecture.',
      'Focused daily lesson flow with upgraded visual styling.'
    ],
    tags: ['HTML5', 'CSS3', 'Vanilla JS', 'EdTech'],
    link: 'https://github.com/israelkariuki11891-beep'
  }
};

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Interactive hero request flow stepper
const flowSteps = document.querySelectorAll('.flow-step');
const flowEndpoint = document.getElementById('flowEndpoint');
const flowStatus = document.getElementById('flowStatus');
let currentStep = 0;

function setFlowStep(index) {
  currentStep = index;
  flowSteps.forEach((el, i) => el.classList.toggle('active', i === index));
  flowEndpoint.textContent = FLOW_DATA[index].endpoint;
  flowStatus.textContent = FLOW_DATA[index].status;
}

flowSteps.forEach((btn) => {
  btn.addEventListener('click', () => setFlowStep(Number(btn.dataset.step)));
});

setInterval(() => {
  setFlowStep((currentStep + 1) % FLOW_DATA.length);
}, 3200);

// Case study modal
const modal = document.getElementById('caseModal');
const modalClose = document.getElementById('modalClose');

function openModal(key) {
  const data = CASES[key];
  if (!data) return;

  document.getElementById('modalBadge').innerHTML = `<span class="green-dot"></span> ${data.badge}`;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalSummary').textContent = data.summary;

  const list = document.getElementById('modalHighlights');
  list.innerHTML = '';
  data.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });

  const tags = document.getElementById('modalTags');
  tags.innerHTML = '';
  data.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.textContent = tag;
    tags.appendChild(span);
  });

  document.getElementById('modalLink').href = data.link;
  modal.classList.remove('hidden');
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.openModal));
});

modalClose.addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modal.classList.add('hidden');
});

// Copy email & contact form mailto
const feedback = document.getElementById('formFeedback');
document.getElementById('copyEmailBtn').addEventListener('click', async () => {
  const email = 'israelkariuki11891@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = `Copied: ${email}`;
  } catch {
    feedback.textContent = `Email: ${email}`;
  }
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const company = document.getElementById('senderCompany').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const type = document.getElementById('projectType').value;
  const details = document.getElementById('projectDetails').value.trim();

  const subject = encodeURIComponent(`[${type}] Inquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nCompany: ${company || 'N/A'}\nEmail: ${email}\nType: ${type}\n\n${details}`
  );
  window.location.href = `mailto:israelkariuki11891@gmail.com?subject=${subject}&body=${body}`;
  feedback.textContent = 'Opening your email client...';
});