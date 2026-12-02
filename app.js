/**
 * Main Application Orchestrator
 * Sticky Navbar, Profile Picture, Theme Switcher, Smooth Scroll
 */

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';

document.addEventListener('DOMContentLoaded', async () => {
  console.log('Jirapa Portfolio System Initialized // Cyber/Tech Theme');

  // Initialize i18n
  if (window.I18n) {
    window.I18n.applyTranslations();
  }

  // Initialize Theme
  initTheme();

  // Initialize Profile Avatar
  await initProfileAvatar();

  // Setup Navigation and Observers
  setupNavbar();

  // Setup Language Switchers
  setupLanguageSwitcher();

  // Setup Mobile Menu
  setupMobileMenu();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('jirapa_theme') || 'dark';
  applyTheme(savedTheme);

  const themeBtn = document.getElementById('btn-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}

function applyTheme(theme) {
  const icon = document.getElementById('theme-icon');
  if (theme === 'light') {
    document.documentElement.classList.add('light');
    localStorage.setItem('jirapa_theme', 'light');
    if (icon) icon.className = 'fa-solid fa-moon text-cyan-500';
  } else {
    document.documentElement.classList.remove('light');
    localStorage.setItem('jirapa_theme', 'dark');
    if (icon) icon.className = 'fa-solid fa-sun text-cyan-400';
  }
}

// Profile Avatar Upload & LocalStorage Persistence
async function initProfileAvatar() {
  const heroAvatar = document.getElementById('hero-avatar-img');
  const navAvatar = document.getElementById('nav-avatar-img');
  const inputAvatar = document.getElementById('profile-img-input');
  const btnChange = document.getElementById('btn-change-profile');
  const btnReset = document.getElementById('btn-reset-avatar');
  const avatarWrapper = document.getElementById('hero-avatar-wrapper');

  // 1. Load saved avatar from LocalStorage (fastest) or IndexedDB fallback
  let savedAvatar = localStorage.getItem('jirapa_profile_avatar');
  if (!savedAvatar && window.StorageService) {
    const savedMedia = await window.StorageService.getMedia('profile_avatar');
    if (savedMedia && savedMedia.data) {
      savedAvatar = savedMedia.data;
      try {
        localStorage.setItem('jirapa_profile_avatar', savedAvatar);
      } catch (e) {}
    }
  }

  const avatarSrc = savedAvatar || DEFAULT_AVATAR;
  if (heroAvatar) heroAvatar.src = avatarSrc;
  if (navAvatar) navAvatar.src = avatarSrc;

  // 2. Click button to trigger native File Picker
  if (btnChange && inputAvatar) {
    btnChange.addEventListener('click', (e) => {
      e.preventDefault();
      inputAvatar.value = ''; // Reset to allow selecting the same file again
      inputAvatar.click();
    });
  }

  // Also allow clicking directly on the avatar image to open File Picker
  if (avatarWrapper && inputAvatar) {
    avatarWrapper.addEventListener('click', () => {
      inputAvatar.value = '';
      inputAvatar.click();
    });
  }

  // 3. Handle File Selection and update <img> & LocalStorage immediately
  if (inputAvatar) {
    inputAvatar.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        if (window.Toast) {
          window.Toast.show('กรุณาเลือกไฟล์รูปภาพเท่านั้น (Please select an image file)', 'error');
        }
        return;
      }

      const reader = new FileReader();
      reader.onload = async (event) => {
        const dataUrl = event.target.result;

        // Change <img> on the webpage immediately
        if (heroAvatar) heroAvatar.src = dataUrl;
        if (navAvatar) navAvatar.src = dataUrl;

        // Save into LocalStorage for immediate persistence
        try {
          localStorage.setItem('jirapa_profile_avatar', dataUrl);
        } catch (err) {
          console.warn('LocalStorage limit exceeded, saving to IndexedDB:', err);
        }

        // Also save into IndexedDB for persistent large file backup
        if (window.StorageService) {
          await window.StorageService.saveMedia('profile_avatar', dataUrl, file.type, file.name);
        }

        // Show Toast Notification
        if (window.Toast && window.I18n) {
          window.Toast.show(window.I18n.t('toast.profile_img_updated'), 'success');
        }
      };

      reader.readAsDataURL(file);
    });
  }

  // 4. Handle Reset Avatar Button
  if (btnReset) {
    btnReset.addEventListener('click', async (e) => {
      e.preventDefault();
      localStorage.removeItem('jirapa_profile_avatar');
      if (window.StorageService) {
        await window.StorageService.deleteMedia('profile_avatar');
      }

      if (heroAvatar) heroAvatar.src = DEFAULT_AVATAR;
      if (navAvatar) navAvatar.src = DEFAULT_AVATAR;

      if (window.Toast && window.I18n) {
        window.Toast.show(window.I18n.t('toast.profile_img_reset'), 'info');
      }
    });
  }
}

// Sticky Top Navbar Active Highlighting
function setupNavbar() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-cyan-400', 'border-cyan-400');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('text-cyan-400', 'border-cyan-400');
      }
    });
  });
}

// Language Switcher Setup
function setupLanguageSwitcher() {
  const btnTh = document.getElementById('btn-lang-th');
  const btnEn = document.getElementById('btn-lang-en');

  if (btnTh) {
    btnTh.addEventListener('click', () => window.I18n.setLang('th'));
  }
  if (btnEn) {
    btnEn.addEventListener('click', () => window.I18n.setLang('en'));
  }
}

// Mobile Menu Drawer
function setupMobileMenu() {
  const btnMobile = document.getElementById('btn-mobile-menu');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (btnMobile && mobileDrawer) {
    btnMobile.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });

    const mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(l => {
      l.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
      });
    });
  }
}
