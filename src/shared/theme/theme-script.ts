// Runs before first paint, so it must stay self-contained and match theme-store.ts.
export const themeScript = `(() => {
  const root = document.documentElement;
  let theme = null;
  try { theme = localStorage.getItem('portfolio-theme'); } catch {}
  if (!['dark', 'light', 'system'].includes(theme)) theme = root.dataset.defaultTheme;
  if (theme === 'system') theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#fafafa' : '#0a0a0a');
})()`;
