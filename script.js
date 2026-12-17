const themeToggle = document.getElementById('themeToggle');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyStatus = document.getElementById('copyStatus');
const yearSpan = document.getElementById('year');

// Set current year automatically
yearSpan.textContent = new Date().getFullYear();

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
  document.body.classList.add('light');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
});

copyEmailBtn.addEventListener('click', async () => {
  const email = 'azam@example.com'; // Replace with your real email in Change #2
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = `Copied: ${email}`;
  } catch {
    copyStatus.textContent = `Email: ${email}`;
  }
});