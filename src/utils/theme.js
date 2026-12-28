import { showToast } from './toast.js';
import { getLanguage } from './i18n.js';

let currentTheme = 'dark';

export function getTheme() {
  return currentTheme;
}

export function setTheme(theme, silent = false) {
  if (theme !== 'light' && theme !== 'dark') return;
  currentTheme = theme;

  try {
    localStorage.setItem('7p_theme', theme);
  } catch (e) {}

  document.documentElement.setAttribute('data-theme', theme);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === 'dark' ? '#0C0C0C' : '#F2EDE4');
  }

  updateThemeIcons(theme);
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));

  if (!silent) {
    const isAr = getLanguage() === 'ar';
    showToast(
      theme === 'dark'
        ? (isAr ? 'تم تفعيل الوضع الداكن' : 'Dark theme enabled')
        : (isAr ? 'تم تفعيل الوضع الفاتح' : 'Light theme enabled'),
      'info'
    );
  }
}

export function toggleTheme() {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('#theme-icon, #menu-theme-icon');
  const isAr = getLanguage() === 'ar';
  const label = theme === 'dark'
    ? (isAr ? 'التبديل إلى الوضع الفاتح' : 'Switch to light theme')
    : (isAr ? 'التبديل إلى الوضع الداكن' : 'Switch to dark theme');

  icons.forEach(icon => {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });

  ['theme-toggle', 'menu-theme-toggle'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  });
}

export function initTheme() {
  let saved = 'dark';
  try {
    const stored = localStorage.getItem('7p_theme');
    if (stored === 'light' || stored === 'dark') saved = stored;
  } catch (e) {}

  setTheme(saved, true);

  ['theme-toggle', 'menu-theme-toggle'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleTheme();
      });
    }
  });

  window.addEventListener('languagechange', () => updateThemeIcons(currentTheme));
}
