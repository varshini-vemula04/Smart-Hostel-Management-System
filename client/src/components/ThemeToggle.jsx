import React, { useContext } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggle = ({ compact = false }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={`group inline-flex items-center rounded-full border px-2 py-2 text-sm font-medium shadow-sm transition-all duration-300 ${
        isDark
          ? 'border-white/15 bg-white/10 text-slate-100 backdrop-blur-xl hover:bg-white/14'
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-violet-600'
      } ${compact ? 'gap-2' : 'gap-3'}`}
      title="Toggle theme"
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 ${
          isDark ? 'bg-white/16 text-amber-300' : 'bg-slate-100 text-slate-700'
        }`}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </span>
      {!compact && (
        <span className="pr-2">
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
