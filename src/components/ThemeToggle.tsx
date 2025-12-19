import React from 'react';
import { useThemeStore } from '../store';
import clsx from 'clsx';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={clsx(
        'theme-toggle',
        'relative inline-flex h-8 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-primary',
        isDark ? 'bg-gray-700' : 'bg-yellow-100' // We use custom styles in CSS instead of tailwind utilities since we don't have full tailwind
      )}
      style={{
        backgroundColor: isDark ? 'var(--color-bg-secondary)' : 'var(--color-bg-tertiary)',
        border: '1px solid var(--color-text-secondary)',
      }}
      aria-label="Toggle Theme"
    >
      <span className="sr-only">Toggle Theme</span>
      <span
        className={clsx(
          'pointer-events-none relative inline-block h-7 w-7 transform rounded-full shadow ring-0 transition duration-200 ease-in-out',
          isDark ? 'translate-x-6 bg-gray-600' : 'translate-x-0 bg-white'
        )}
        style={{
          transform: isDark ? 'translateX(24px)' : 'translateX(0)',
          backgroundColor: isDark ? 'var(--color-bg-primary)' : '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isDark ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: '#fff' }}
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: '#f59e0b' }}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
      </span>
    </button>
  );
};
