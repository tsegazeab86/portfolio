// Applies the saved theme before React mounts to avoid a flash of the wrong theme.
try {
  var t = localStorage.getItem('theme');
  if (!t) t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.classList.toggle('dark', t === 'dark');
} catch (e) {}
