// A small component with its own STATE and an EFFECT.
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  // State: read the theme that index.html already set before React started
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  // Effect: whenever `theme` changes, update the <html> tag and remember it
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  }, [theme]);

  const isDark = theme === 'dark';

  return (
    <button
      className="icon-btn"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
