import type { LucideIcon } from 'lucide-react';
import {
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Trophy,
  User,
  Activity,
} from 'lucide-react';

export interface MobileNavLink {
  label: string;
  path: string;
  icon: LucideIcon;
  /** Other paths that show the same page (e.g. /tech-arsenal is the Skills page). */
  aliases?: string[];
}

/** The four page buttons in the bottom menu, in swipe order. "More" is added by the component. */
export const PRIMARY_LINKS: MobileNavLink[] = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Projects', path: '/projects', icon: FolderGit2 },
  { label: 'Skills', path: '/skills', icon: Code2, aliases: ['/tech-arsenal'] },
  { label: 'Contact', path: '/contact', icon: Mail },
];

/** Pages inside the "More" sheet. */
export const MORE_LINKS: MobileNavLink[] = [
  { label: 'About', path: '/about', icon: User },
  { label: 'Experience', path: '/experience', icon: Briefcase },
  { label: 'Certifications', path: '/certifications', icon: Award },
  { label: 'Education', path: '/education', icon: GraduationCap },
  { label: 'Achievements', path: '/achievements', icon: Trophy },
  { label: 'Activity', path: '/activity', icon: Activity },
];

export const MORE_ICON = Menu;

const normalize = (pathname: string) =>
  pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

const matches = (link: MobileNavLink, pathname: string) => {
  const path = normalize(pathname);
  return link.path === path || (link.aliases ?? []).includes(path);
};

/** Which bottom-menu button to highlight: a primary page, "more", or nothing (e.g. 404, /privacy). */
export function getActiveTab(pathname: string): string | 'more' | null {
  const primary = PRIMARY_LINKS.find((link) => matches(link, pathname));
  if (primary) return primary.path;
  if (MORE_LINKS.some((link) => matches(link, pathname))) return 'more';
  return null;
}

/* ------------------------------------------------------------------------------------------ */
/* Swipe between Home, Projects, Skills and Contact                                            */
/* ------------------------------------------------------------------------------------------ */

export const SWIPE_ORDER = PRIMARY_LINKS.map((link) => link.path);

export const SWIPE_RULES = {
  /** Minimum sideways distance in px. */
  minDistance: 70,
  /** Sideways movement must be at least this many times the vertical movement. */
  directionRatio: 2,
  /** Slower drags are treated as reading/scrolling, not a swipe. */
  maxDurationMs: 700,
  /** Touches starting this close to the screen edge are left to the browser's own back gesture. */
  edgeGuard: 24,
};

export interface SwipeGesture {
  dx: number;
  dy: number;
  durationMs: number;
  startX: number;
  viewportWidth: number;
}

/**
 * The page a finished gesture should open, or null when it is not a page swipe.
 * Swiping left (finger moves left) opens the next page, swiping right the previous one.
 */
export function getSwipeTarget(pathname: string, gesture: SwipeGesture): string | null {
  const { dx, dy, durationMs, startX, viewportWidth } = gesture;
  const { minDistance, directionRatio, maxDurationMs, edgeGuard } = SWIPE_RULES;

  if (startX < edgeGuard || startX > viewportWidth - edgeGuard) return null;
  if (durationMs > maxDurationMs) return null;
  if (Math.abs(dx) < minDistance) return null;
  if (Math.abs(dx) < Math.abs(dy) * directionRatio) return null;

  const current = getActiveTab(pathname);
  const index = current ? SWIPE_ORDER.indexOf(current) : -1;
  if (index === -1) return null;

  const next = dx < 0 ? index + 1 : index - 1;
  return SWIPE_ORDER[next] ?? null;
}

/** Elements where a sideways drag belongs to the element itself, never to page swiping. */
const NO_SWIPE_SELECTOR = [
  '[data-no-swipe]',
  'input',
  'textarea',
  'select',
  'form',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[role="dialog"]',
  '[role="slider"]',
  '[aria-roledescription="carousel"]',
  '[data-vaul-drawer]',
  'iframe',
].join(',');

/** True when a touch starting on `target` must not trigger page swiping. */
export function isSwipeBlocked(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return true;
  if (target.closest(NO_SWIPE_SELECTOR)) return true;

  // Anything that scrolls sideways keeps its own horizontal gestures.
  for (let el: Element | null = target; el && el !== document.body; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 1) {
      const overflowX = window.getComputedStyle(el).overflowX;
      if (overflowX === 'auto' || overflowX === 'scroll') return true;
    }
  }
  return false;
}
