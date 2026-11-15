import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { PROFILE_LINKS } from '@/data/profile';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Experience', path: '/experience' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Certifications', path: '/certifications' },
  { name: 'Activity', path: '/activity' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      {/* Floating Glassmorphic Pill Capsule Navbar (Matching Image 2: DevPortfolio) */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`container mx-auto max-w-6xl pointer-events-auto rounded-full transition-all duration-500 px-4 sm:px-6 py-2.5 flex items-center justify-between ${
            isScrolled
              ? 'bg-slate-950/80 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_10px_35px_rgba(0,0,0,0.6),0_0_20px_rgba(0,229,255,0.15)]'
              : 'bg-slate-900/60 backdrop-blur-xl border border-cyan-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Logo with Hexagon Mark */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-400 to-blue-600 flex items-center justify-center font-display font-black text-slate-950 text-sm shadow-[0_0_15px_rgba(0,229,255,0.4)] group-hover:scale-105 transition-transform">
              <span>AS</span>
              <div className="absolute inset-0 rounded-xl border border-cyan-300/40 pointer-events-none" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-wide text-foreground group-hover:text-cyan-300 transition-colors">
                Ankur Sharma
              </span>
              <span className="text-[10px] font-mono text-cyan-400/80 -mt-1 hidden sm:block">
                CS & AI/ML Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-900/40 px-3 py-1 rounded-full border border-cyan-500/10">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path} className="relative">
                  <motion.div
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'text-cyan-200 font-semibold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                    whileHover={{ y: -1 }}
                  >
                    {item.name}
                  </motion.div>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-cyan-500/20 border border-cyan-400/40 shadow-[0_0_12px_rgba(0,229,255,0.3)] -z-10"
                      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action: Let's Talk Pill & Theme Switcher */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500 hover:to-blue-600 border border-cyan-400/40 hover:border-cyan-300 text-cyan-300 hover:text-slate-950 text-xs font-semibold tracking-wide transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)]"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <ThemeToggle />

            {/* Mobile Menu Toggle Button */}
            <motion.button
              type="button"
              className="lg:hidden p-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 lg:hidden glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    location.pathname === item.path
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                      : 'text-muted-foreground hover:bg-muted/40 hover:text-foreground'
                  }`}
                >
                  <span>{item.name}</span>
                  {location.pathname === item.path && (
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  )}
                </Link>
              ))}

              <div className="pt-4 mt-2 border-t border-cyan-500/20 flex flex-col gap-2">
                <a
                  href={PROFILE_LINKS.resume}
                  download={PROFILE_LINKS.resumeDownloadName}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-center text-xs font-semibold text-muted-foreground hover:text-white border border-border/50"
                >
                  Download CV
                </a>
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-center text-xs shadow-[0_0_20px_rgba(0,229,255,0.4)]"
                >
                  Let's Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
