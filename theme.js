(() => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  const applyTheme = (dark) => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', dark ? '#07111c' : '#f7fafe');
    }
    try {
      localStorage.setItem('ahavium-theme', dark ? 'dark' : 'light');
    } catch (_) {}
  };

  let initialDark = document.documentElement.dataset.theme === 'dark';
  try {
    const saved = localStorage.getItem('ahavium-theme');
    if (saved) {
      initialDark = saved === 'dark';
    } else if (window.matchMedia) {
      initialDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  } catch (_) {}

  applyTheme(initialDark);

  button.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme !== 'dark');
  });
})();
