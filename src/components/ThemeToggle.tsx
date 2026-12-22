import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, CloudSun, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export type ThemeMode = 'dark' | 'twilight' | 'light';

interface ThemeToggleProps {
  /** 'large' gives 44px touch targets with visible labels (used in the mobile More sheet). */
  size?: 'default' | 'large';
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ size = 'default' }) => {
  const isLarge = size === 'large';
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = window.localStorage.getItem('theme') as ThemeMode | null;
        if (saved === 'twilight' || saved === 'light' || saved === 'dark') {
          applyTheme(saved, false);
        } else {
          applyTheme('dark', false);
        }
      }
    } catch {
      applyTheme('dark', false);
    }
  }, []);

  const applyTheme = (theme: ThemeMode, notify = true) => {
    setCurrentTheme(theme);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('dark', 'twilight');
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (theme === 'twilight') {
        document.documentElement.classList.add('twilight');
      }
      // 'light' has neither class and uses :root tokens
    }

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('theme', theme);
      }
    } catch {}

    if (notify) {
      const labels = {
        dark: 'Cyber Midnight Dark Theme',
        twilight: 'Twilight Dusk Sapphire Theme',
        light: 'Celestial Azure Light Theme',
      };
      toast.info(labels[theme], { duration: 1500 });
    }
  };

  const cycleTheme = () => {
    if (currentTheme === 'dark') {
      applyTheme('twilight');
    } else if (currentTheme === 'twilight') {
      applyTheme('light');
    } else {
      applyTheme('dark');
    }
  };

  return (
    <div
      role="group"
      aria-label="Theme"
      className={`flex items-center p-1 rounded-full bg-slate-900/80 border border-cyan-500/25 backdrop-blur-xl shadow-[0_0_15px_rgba(0,0,0,0.4)] ${
        isLarge ? 'w-full justify-between gap-1' : ''
      }`}
    >
      {/* 3-State Interactive Pill Buttons */}
      {[
        { id: 'dark', label: 'Dark', icon: Moon, color: 'text-cyan-400' },
        { id: 'twilight', label: 'Twilight', icon: CloudSun, color: 'text-sky-300' },
        { id: 'light', label: 'Light', icon: Sun, color: 'text-amber-400' },
      ].map((mode) => {
        const isActive = currentTheme === mode.id;
        const Icon = mode.icon;

        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => applyTheme(mode.id as ThemeMode)}
            className={`relative rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              isLarge ? 'flex-1 min-h-11 px-3 flex items-center justify-center gap-2 text-sm' : 'p-1.5'
            }`}
            title={`${mode.label} Mode`}
            aria-label={`${mode.label} Mode`}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.div
                layoutId={isLarge ? 'themeActiveIndicatorLarge' : 'themeActiveIndicator'}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-600/30 border border-cyan-400/50 shadow-[0_0_10px_rgba(0,229,255,0.4)] -z-10"
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              />
            )}
            <Icon
              aria-hidden="true"
              className={`${isLarge ? 'w-4 h-4' : 'w-3.5 h-3.5'} transition-transform ${
                isActive ? `${mode.color} scale-110` : 'text-muted-foreground hover:text-white'
              }`}
            />
            {isLarge && (
              <span className={isActive ? 'text-foreground font-semibold' : 'text-muted-foreground'}>
                {mode.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
