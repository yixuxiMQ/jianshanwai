// Apply the saved preference before the first paint, including on static pages.
let preference;
try {
  preference = localStorage.getItem('jianshanwai-theme');
} catch {
  // Storage may be blocked. Fall back to the system preference.
}
document.documentElement.dataset.theme =
  preference === 'dark' || preference === 'light'
    ? preference
    : matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
