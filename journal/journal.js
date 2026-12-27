// Shared theme persistence (matching main site key `thechrisxc-theme`) & safe affiliate resolver.
import { AFFILIATE_CONFIG, resolveLinkEntry } from './affiliate-config.js';

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch (_) {
    // Ignore SecurityError in strict privacy browsers / embedded WebViews
  }
}

function initTheme() {
  const root = document.documentElement;
  const saved = safeStorageGet('thechrisxc-theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  function isDarkNow() {
    return (
      root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    );
  }

  function syncLabel() {
    const dark = isDarkNow();
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  btn.addEventListener('click', () => {
    const next = isDarkNow() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    safeStorageSet('thechrisxc-theme', next);
    syncLabel();
  });
  syncLabel();
}

function hydratePartnerLinks() {
  const discEl = document.getElementById('affiliateDisclosure');
  if (discEl) {
    discEl.textContent = AFFILIATE_CONFIG.disclosureEn;
  }
  document.querySelectorAll('[data-partner-key]').forEach((el) => {
    const key = el.getAttribute('data-partner-key');
    const entry = AFFILIATE_CONFIG.links[key];
    if (!entry) return;
    const { url, isSponsored } = resolveLinkEntry(entry);
    el.setAttribute('href', url);
    el.setAttribute('rel', isSponsored ? 'noopener noreferrer sponsored' : 'noopener noreferrer');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  hydratePartnerLinks();
});
