import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, X } from 'lucide-react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import ThemeToggle from '@/components/ThemeToggle';
import { PROFILE_LINKS } from '@/data/profile';
import { useBottomNavHiddenByOverlay } from '@/lib/bottomNavVisibility';
import { getActiveTab, MORE_ICON, MORE_LINKS, PRIMARY_LINKS } from '@/lib/mobileNav';
import { DESKTOP_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from '@/hooks/useMediaQuery';
import { useSwipeNavigation } from '@/hooks/useSwipeNavigation';

const EDITABLE_SELECTOR =
  'textarea, select, [contenteditable=""], [contenteditable="true"], input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]):not([type="hidden"])';

/** True while a text field has focus, i.e. while the on-screen keyboard is likely open. */
function useEditableFocus(): boolean {
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    const update = () => {
      const el = document.activeElement;
      setEditing(!!el && el instanceof Element && el.matches(EDITABLE_SELECTOR));
    };
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', update);
    return () => {
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', update);
    };
  }, []);
  return editing;
}

const tabClass = (active: boolean) =>
  `group flex h-full min-h-11 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 ${
    active ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-100'
  }`;

const iconPillClass = (active: boolean) =>
  `flex h-7 w-12 items-center justify-center rounded-full border transition-colors ${
    active
      ? 'bg-cyan-500/15 border-cyan-400/40 shadow-[0_0_12px_rgba(0,229,255,0.3)]'
      : 'border-transparent'
  }`;

/**
 * App-style bottom menu for phones and tablets (below 1024px).
 * Desktop keeps the normal top menu, so this renders nothing there.
 */
const MobileBottomNav = () => {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const reduceMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const { pathname } = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const hiddenByOverlay = useBottomNavHiddenByOverlay();
  const typing = useEditableFocus();

  useSwipeNavigation(!isDesktop && !moreOpen && !hiddenByOverlay);

  // Choosing a page (or swiping) closes the sheet.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  if (isDesktop) return null;

  const activeTab = getActiveTab(pathname);
  const hidden = hiddenByOverlay || typing;

  const scrollToTop = () =>
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

  /** Tapping the button of the page you are on scrolls it to the top instead of reloading it. */
  const onTabClick = (isCurrent: boolean) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isCurrent) return;
    event.preventDefault();
    scrollToTop();
  };

  return (
    <nav
      aria-label="Mobile navigation"
      aria-hidden={hidden || undefined}
      className={`mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 lg:hidden border-t border-cyan-500/25 bg-slate-950/90 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] transition-[transform,opacity,visibility] duration-200 motion-reduce:transition-none ${
        hidden ? 'invisible translate-y-full opacity-0' : 'visible translate-y-0 opacity-100'
      }`}
    >
      <ul className="mx-auto grid h-[var(--bottom-nav-height)] max-w-xl grid-cols-5 px-1">
        {PRIMARY_LINKS.map(({ label, path, icon: Icon }) => {
          const active = activeTab === path;
          return (
            <li key={path} className="h-full">
              <Link
                to={path}
                aria-current={active ? 'page' : undefined}
                onClick={onTabClick(active && pathname === path)}
                className={tabClass(active)}
              >
                <span className={iconPillClass(active)}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </Link>
            </li>
          );
        })}

        <li className="h-full">
          <Drawer open={moreOpen} onOpenChange={setMoreOpen} shouldScaleBackground={false} autoFocus>
            <DrawerTrigger asChild>
              <button type="button" aria-haspopup="dialog" className={tabClass(activeTab === 'more')}>
                <span className={iconPillClass(activeTab === 'more')}>
                  <MORE_ICON className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>More</span>
                {activeTab === 'more' && <span className="sr-only">(current section)</span>}
              </button>
            </DrawerTrigger>

            <DrawerContent className="more-sheet z-[60] max-h-[85vh] rounded-t-3xl border-cyan-500/30 bg-slate-950/95 text-slate-100 backdrop-blur-2xl">
              <div className="flex items-center justify-between px-5 pt-3">
                <DrawerTitle className="font-display text-lg font-bold text-slate-100">More</DrawerTitle>
                <DrawerClose
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/30 text-cyan-300 hover:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </DrawerClose>
              </div>
              <DrawerDescription className="sr-only">
                More pages, download my CV and change the theme.
              </DrawerDescription>

              <div className="overflow-y-auto px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
                <ul className="grid grid-cols-2 gap-2">
                  {MORE_LINKS.map(({ label, path, icon: Icon }) => {
                    const current = pathname === path;
                    return (
                      <li key={path}>
                        <Link
                          to={path}
                          aria-current={current ? 'page' : undefined}
                          onClick={() => {
                            if (current) scrollToTop();
                            setMoreOpen(false);
                          }}
                          className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                            current
                              ? 'border-cyan-400/50 bg-cyan-500/15 font-semibold text-cyan-200'
                              : 'border-cyan-500/15 bg-slate-900/60 text-slate-200 hover:border-cyan-500/40'
                          }`}
                        >
                          <Icon className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                          <span>{label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={PROFILE_LINKS.resume}
                  download={PROFILE_LINKS.resumeDownloadName}
                  onClick={() => setMoreOpen(false)}
                  className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-base font-bold text-slate-950 shadow-[0_0_20px_rgba(0,229,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>

                <div className="mt-5">
                  <p className="mb-2 text-sm font-medium text-slate-300">Theme</p>
                  <ThemeToggle size="large" />
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </li>
      </ul>
    </nav>
  );
};

export default MobileBottomNav;
