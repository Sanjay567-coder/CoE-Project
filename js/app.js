// app.js
// Injects common navbar into every page and wires hamburger + theme toggle
// Also sets active link.

// NAVBAR HTML (keeps simple markup so it fits your existing layout)
const NAV_HTML = `
  <div class="topbar-inner">
    <button class="hamburger" id="hamburger" aria-label="Open navigation">☰</button>
    <div class="brand">
      <div class="logo">OP</div>
      <div class="brand-title">
        <div class="app-title">Outpass System</div>
        <div class="app-sub">Online Outpass Management</div>
      </div>
    </div>

    <nav class="nav-links" id="navLinks">
      <a href="index.html" data-link>Home</a>
      <a href="student.html" data-link>Student</a>
      <a href="staff.html" data-link>Staff</a>
      <a href="hod.html" data-link>HOD</a>
      <a href="warden.html" data-link>Warden</a>
      <a href="security.html" data-link>Security</a>
    </nav>

    <div class="nav-actions">
      <button class="theme-toggle" aria-label="Toggle theme" title="Toggle light/dark">🌓</button>
    </div>
  </div>

  <!-- mobile slide menu -->
  <div id="mobileMenu" class="mobile-menu" aria-hidden="true">
    <a href="index.html">Home</a>
    <a href="student.html">Student</a>
    <a href="staff.html">Staff</a>
    <a href="hod.html">HOD</a>
    <a href="warden.html">Warden</a>
    <a href="security.html">Security</a>
    <div class="mobile-theme">
      <button class="theme-toggle" title="Toggle theme">🌓 Theme</button>
    </div>
  </div>
`;

// injectNavbar: inserts navbar into pages that include <div id="injected-navbar"></div>
function injectNavbar(){
  const container = document.getElementById('injected-navbar');
  if(!container) return;
  container.innerHTML = NAV_HTML;

  // wire up hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.getElementById('navLinks');

  hamburger?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', !open);
  });

  // close mobile menu when clicking any link
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }));

  // wire theme toggles (desktop + mobile)
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      theme.toggle();
    });
  });

  // set active link by path
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-link]').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // if navlinks are narrow on small screens, allow a click to close
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      // do nothing — links navigate to separate pages
    });
  });
}

// init
document.addEventListener('DOMContentLoaded', () => {
  injectNavbar();
});
