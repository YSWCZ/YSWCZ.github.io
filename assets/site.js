(() => {
  const root = document.documentElement;
  const themeKey = 'yswcz.theme';
  const meta = document.querySelector('meta[name="theme-color"]');
  const isLight = () => root.dataset.theme === 'light';

  function setTheme(value) {
    root.dataset.theme = value === 'light' ? 'light' : 'dark';
    if (meta) meta.content = isLight() ? '#f5f9f8' : '#0b1117';
    const control = document.querySelector('.theme');
    if (!control) return;
    const action = isLight() ? '切换到深色主题' : '切换到浅色主题';
    control.title = action;
    control.setAttribute('aria-label', action);
  }

  function restoreTheme() {
    try { setTheme(localStorage.getItem(themeKey)); }
    catch { setTheme(root.dataset.theme); }
  }

  restoreTheme();
  window.addEventListener('pageshow', event => { if (event.persisted) restoreTheme(); });
  document.addEventListener('DOMContentLoaded', () => {
    const theme = document.querySelector('.theme');
    if (theme) {
      setTheme(root.dataset.theme);
      theme.hidden = false;
      theme.addEventListener('click', () => {
        setTheme(isLight() ? 'dark' : 'light');
        try { localStorage.setItem(themeKey, root.dataset.theme); }
        catch { /* The switch still works when private browsing blocks storage. */ }
      });
    }

    const assembly = document.querySelector('.assembly');
    const layers = document.getElementById('layers');
    if (!assembly || !layers) return;
    assembly.hidden = false;
    assembly.addEventListener('click', () => {
      const closed = layers.classList.toggle('closed');
      assembly.querySelector('.assembly-caption span').textContent = closed ? '展开图层' : '合拢图层';
    });
  });
})();
