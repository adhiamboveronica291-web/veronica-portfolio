const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.querySelector('.theme-toggle');
const year = document.getElementById('year');
const form = document.querySelector('.contact-form');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
const uploadSummary = document.getElementById('uploadSummary');
let activeObjectUrls = [];

function clearObjectUrls() {
  activeObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  activeObjectUrls = [];
}

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button) {
      button.textContent = 'Message sent';
      button.disabled = true;
    }
  });
}

if (fileInput && fileList) {
  fileInput.addEventListener('change', () => {
    clearObjectUrls();
    const files = Array.from(fileInput.files || []);
    fileList.innerHTML = '';

    if (!files.length) {
      fileList.innerHTML = '<li>No files selected yet.</li>';
      if (uploadSummary) {
        uploadSummary.textContent = '0 files selected';
      }
      return;
    }

    const items = files.map((file) => {
      const item = document.createElement('li');
      const size = Math.round(file.size / 1024);
      const objectUrl = URL.createObjectURL(file);
      activeObjectUrls.push(objectUrl);

      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = file.name;
      link.textContent = file.name;
      link.className = 'file-link';

      const meta = document.createElement('span');
      meta.textContent = `${size} KB`;

      item.appendChild(link);
      item.appendChild(meta);
      return item;
    });

    fileList.append(...items);

    if (uploadSummary) {
      uploadSummary.textContent = `${files.length} file${files.length === 1 ? '' : 's'} selected`;
    }
  });
}
