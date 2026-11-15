import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, CloudSun, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export type ThemeMode = 'dark' | 'twilight' | 'light';

const ThemeToggle: React.FC = () => {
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
    <div className="flex items-center p-1 rounded-full bg-slate-900/80 border border-cyan-500/25 backdrop-blur-xl shadow-[0_0_15px_rgba(0,0,0,0.4)]">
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
            className="relative p-1.5 rounded-full transition-colors focus:outline-none"
            title={`${mode.label} Mode`}
            aria-label={`${mode.label} Mode`}
          >
            {isActive && (
              <motion.div
                layoutId="themeActiveIndicator"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-600/30 border border-cyan-400/50 shadow-[0_0_10px_rgba(0,229,255,0.4)] -z-10"
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              />
            )}
            <Icon
              className={`w-3.5 h-3.5 transition-transform ${
                isActive ? `${mode.color} scale-110` : 'text-muted-foreground hover:text-white'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
