/* script.js — Interactivity: smooth reveal, theme toggle, download/print actions */

document.addEventListener('DOMContentLoaded', function () {

  // === 1) IntersectionObserver for reveal-on-scroll ===
  const reveals = document.querySelectorAll('.reveal');
  const obsOptions = { threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, obsOptions);
  reveals.forEach(r => revealObserver.observe(r));

  // === 2) Theme toggle (light/dark) ===
  const themeToggle = document.getElementById('themeToggle');
  let isDark = false;

  function applyTheme(dark) {
    if (dark) {
      document.documentElement.style.setProperty('--surface', '#0b1220');
      document.documentElement.style.setProperty('--muted', '#9aa4b2');
      document.documentElement.style.setProperty('--accent', '#7c3aed');
      document.body.style.background = 'linear-gradient(180deg,#071028 0%, #08122a 100%)';
      document.body.style.color = '#e6eef6';
      themeToggle.textContent = '☀️';
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.style.setProperty('--surface', '#ffffff');
      document.documentElement.style.setProperty('--muted', '#6b7280');
      document.documentElement.style.setProperty('--accent', '#2563eb');
      document.body.style.background = 'linear-gradient(180deg, #f6f9fc 0%, #eef3f8 100%)';
      document.body.style.color = '#0b1220';
      themeToggle.textContent = '🌙';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  }

  themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme(isDark);
    // Save preference to localStorage
    try { localStorage.setItem('prefersDark', isDark ? '1' : '0'); } catch (e) {}
  });

  // Initialize from localStorage
  try {
    const stored = localStorage.getItem('prefersDark');
    if (stored === '1') { isDark = true; applyTheme(true); }
  } catch (e) { /* ignore */ }

  // === 3) Smooth scrolling for nav links (native on modern browsers, polyfill few anchors) ===
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1 && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // === 4) Download CV / Print flow ===
  const downloadButtons = [document.getElementById('downloadCv'), document.getElementById('downloadCv2'), document.getElementById('downloadPrint')].filter(Boolean);

  function openPrintView() {
    // Prepare a minimal print view in a new window to allow user to print/save as PDF.
    const content = document.querySelector('main').innerHTML;
    const styleSheets = Array.from(document.querySelectorAll('link[rel="stylesheet"], style')).map(n => n.outerHTML).join('\n');
    const win = window.open('', '_blank', 'noopener');
    if (!win) { alert('Popup blocked — please allow popups to download the CV or press Ctrl+P to print.'); return; }

    win.document.write(`<!doctype html>
      <html><head><meta charset="utf-8"><title>Resume - Kierre Isaac</title>
      ${styleSheets}
      <style>
        /* Print friendly styles override */
        body{ background: #fff; color:#111; padding:18px; font-family: Inter, Arial, sans-serif; }
        .card{ box-shadow:none; border:none; border-radius:0; padding:0; }
        .topbar, .btn, .nav-link, .avatar { display:none !important; }
      </style>
      </head><body><main>${content}</main></body></html>`);
    win.document.close();
    // Wait a bit for styles to load
    setTimeout(() => { win.focus(); win.print(); }, 600);
  }

  downloadButtons.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openPrintView();
  }));

  // === 5) LinkedIn quick link placeholder behaviour ===
  const linkedin = document.getElementById('linkedinProfile');
  if (linkedin) {
    linkedin.addEventListener('click', () => {
      // no-op extra; link opens in new tab due to target="_blank"
    });
  }

  // === 6) Accessibility: Skip to main on first Tab (focus outlines) ===
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });

});
