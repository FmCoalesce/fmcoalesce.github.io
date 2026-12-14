try {
  const saved = localStorage.getItem('lang');
  if (location.pathname === '/' && saved?.startsWith('en')) location.replace('/en/' + location.search + location.hash);
  document.documentElement.dataset.theme = localStorage.getItem('dark') === 'false' ? 'light' : 'dark';
} catch { /* Storage may be disabled. */ }
document.addEventListener('DOMContentLoaded', () => {
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Private session */ } };
  const root = document.documentElement;
  const language = document.getElementById('language');
  const target = language.href;
  language.addEventListener('click', () => { language.href = target + location.hash;
    save('lang', language.hreflang);
  });
  document.getElementById('theme').addEventListener('click', () => {
    const dark = root.dataset.theme === 'light';
    root.dataset.theme = dark ? 'dark' : 'light';
    save('dark', String(dark));
  });
}, {once:true});
