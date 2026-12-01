/*
 * Light or dark theme. Loaded in <head>, before the page is drawn, so a dark
 * page does not flash white. The choice is remembered in this browser; the
 * default is light.
 */
(function () {
  'use strict';
  const KEY = 'hinditree:theme';
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || 'null');
    } catch {
      return null;
    }
  };
  const saved = read();
  let theme = saved === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;

  function label(button) {
    const next = theme === 'dark' ? 'light' : 'dark';
    button.setAttribute('aria-label', `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    if (!button) return;
    label(button);
    button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      try {
        localStorage.setItem(KEY, JSON.stringify(theme));
      } catch {
        // Not saved (private window): the theme still changes for this visit.
      }
      label(button);
    });
  });
})();
