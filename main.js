/* ── THEME TOGGLE (F3) ── */
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateToggleLabel(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateToggleLabel(next);
});

function updateToggleLabel(theme) {
  themeToggle.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
}

/* ── HAMBURGER MENU (F4) ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── FORM VALIDATION (F3) ── */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    const name = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    if (!name.value.trim()) {
      name.classList.add('error');
      nameError.classList.add('show');
      valid = false;
    } else {
      name.classList.remove('error');
      nameError.classList.remove('show');
    }

    // Email
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add('error');
      emailError.classList.add('show');
      valid = false;
    } else {
      email.classList.remove('error');
      emailError.classList.remove('show');
    }

    // Subject
    const subject = document.getElementById('subject');
    const subjectError = document.getElementById('subject-error');
    if (!subject.value) {
      subject.classList.add('error');
      subjectError.classList.add('show');
      valid = false;
    } else {
      subject.classList.remove('error');
      subjectError.classList.remove('show');
    }

    // Message
    const message = document.getElementById('message');
    const messageError = document.getElementById('message-error');
    if (message.value.trim().length < 10) {
      message.classList.add('error');
      messageError.classList.add('show');
      valid = false;
    } else {
      message.classList.remove('error');
      messageError.classList.remove('show');
    }

    // Success
    if (valid) {
      form.reset();
      const banner = document.getElementById('success-banner');
      banner.classList.add('show');
      setTimeout(() => banner.classList.remove('show'), 5000);
    }
  });

  // Clear errors on input
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      el.classList.remove('error');
      document.getElementById(`${id}-error`).classList.remove('show');
    });
  });
}
