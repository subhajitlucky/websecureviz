import { useTheme } from '../../contexts/useTheme';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-lg bg-bg-elevated border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Toggle ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {/* Icon with smooth transition */}
      <div className="absolute inset-0 flex items-center justify-center transition-all duration-300">
        {theme === 'light' ? (
          <Moon className="h-5 w-5 text-primary" />
        ) : (
          <Sun className="h-5 w-5 text-primary" />
        )}
      </div>

      {/* Subtle background change on hover */}
      <div className="absolute inset-0 bg-primary/5 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </button>
  );
};