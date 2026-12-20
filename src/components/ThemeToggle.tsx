'use client';

import { useState } from 'react';

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    setDarkMode((prev) => !prev);
  }

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-pressed={darkMode}
      className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium hover:border-zinc-500 dark:border-zinc-700"
    >
      <span>{darkMode ? '☀' : '☾'}</span>
      <span>{darkMode ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}