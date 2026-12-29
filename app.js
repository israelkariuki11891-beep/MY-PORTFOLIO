const SPECS = {
  devtrack: {
    code: 'PRJ—01 / FULL-STACK IDE',
    title: 'DevTrack Studio',
    desc: 'Browser-based project management and coding workspace built to keep code, tasks, and terminal output in one local environment.',
    problem: 'Switching constantly between a task tracker, editor, and shell fragments focus during fast solo builds.',
    arch: 'Python/Flask backend with SQLite persistence (devtrack.db), authentication endpoints, Monaco Editor for file editing, and xterm.js connected to a live PowerShell session via Socket.IO.',
    stack: ['Python', 'Flask', 'SQLite', 'Monaco Editor', 'xterm.js', 'Socket.IO'],
    link: 'https://github.com/israelkariuki11891-beep',
    linkText: 'Open GitHub ↗'
  },
  dental: {
    code: 'PRJ—02 / DOCKERIZED CLIENT APP',
    title: 'Dental Clinic Management',
    desc: 'A containerized management system developed for a real dental practice with reproducible local and server deployment.',
    problem: 'Small clinics rely on disconnected spreadsheets or manual logs that break down as patient volume grows.',
    arch: 'Containerized using Docker Desktop and WSL 2 on Windows for clean environment parity across development and deployment.',
    stack: ['Docker', 'WSL 2', 'Python', 'SQL', 'Web UI'],
    link: 'https://github.com/israelkariuki11891-beep',
    linkText: 'Open GitHub ↗'
  },
  weatherly: {
    code: 'PRJ—03 / DATA & MAPPING',
    title: 'Weatherly',
    desc: 'Interactive multi-page weather dashboard featuring live radar layers, unit switching, and custom forecast visuals.',
    problem: 'Single-page weather clones often crowd every metric together and depend on fragile API keys.',
    arch: 'Multi-page Vanilla JS architecture consuming Open-Meteo API, Leaflet.js with OpenStreetMap/Esri tiles, RainViewer radar, and localStorage city persistence.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Open-Meteo', 'Leaflet.js', 'RainViewer'],
    link: 'https://github.com/israelkariuki11891-beep/WEATHERLY',
    linkText: 'Inspect Weatherly Repo ↗'
  },
  fayran: {
    code: 'PRJ—04 / MEDIA VENTURE',
    title: 'Fayran Talks',
    desc: 'Conversational podcast initiative covering technology, discipline, and building practical products in public.',
    problem: 'Technical skill alone stays unseen without a consistent channel for storytelling and audience trust.',
    arch: 'Recorded multi-angle conversations trimmed into short-form teasers to validate audience interest prior to full-season release.',
    stack: ['Brand Strategy', 'Video Direction', 'Distribution'],
    link: 'https://github.com/israelkariuki11891-beep',
    linkText: 'Connect via GitHub ↗'
  }
};

// Live East Africa Time clock
const liveTimeEl = document.getElementById('liveTime');
function tickClock() {
  const now = new Date();
  liveTimeEl.textContent = now.toLocaleTimeString('en-KE', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }) + ' EAT';
}
tickClock();
setInterval(tickClock, 1000);

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.style.display = visible ? 'flex' : 'none';
    });
  });
});

// Modal Spec Sheet
const overlay = document.getElementById('modalOverlay');
const closeBtn = document.getElementById('modalClose');

function openSpec(key) {
  const data = SPECS[key];
  if (!data) return;

  document.getElementById('modalCode').textContent = data.code;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDesc').textContent = data.desc;
  document.getElementById('modalProblem').textContent = data.problem;
  document.getElementById('modalArch').textContent = data.arch;

  const stackWrap = document.getElementById('modalStack');
  stackWrap.innerHTML = '';
  data.stack.forEach((item) => {
    const tag = document.createElement('span');
    tag.textContent = item;
    stackWrap.appendChild(tag);
  });

  const linkEl = document.getElementById('modalLink');
  linkEl.href = data.link;
  linkEl.textContent = data.linkText;

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeSpec() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.inspect-btn').forEach((btn) => {
  btn.addEventListener('click', () => openSpec(btn.dataset.project));
});

closeBtn.addEventListener('click', closeSpec);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeSpec();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSpec();
});

// Copy Email
const copyBtn = document.getElementById('copyEmailBtn');
const feedback = document.getElementById('copyFeedback');
copyBtn.addEventListener('click', async () => {
  const email = 'azam@example.com'; // Replace with your actual email
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = `COPIED → ${email}`;
  } catch {
    feedback.textContent = `EMAIL → ${email}`;
  }
});