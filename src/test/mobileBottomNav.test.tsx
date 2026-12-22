import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import MobileBottomNav from '@/components/MobileBottomNav';
import { useHideBottomNav } from '@/lib/bottomNavVisibility';
import {
  getActiveTab,
  getSwipeTarget,
  isSwipeBlocked,
  MORE_LINKS,
  PRIMARY_LINKS,
  SWIPE_RULES,
} from '@/lib/mobileNav';

/* matchMedia: by default phone-sized (not desktop), no reduced-motion preference. */
let desktop = false;
const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  desktop = false;
  window.matchMedia = ((query: string) => ({
    matches: query.includes('min-width: 1024px') ? desktop : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

const LocationProbe = () => {
  const { pathname } = useLocation();
  return <output data-testid="path">{pathname}</output>;
};

const Popup = ({ open }: { open: boolean }) => {
  useHideBottomNav(open);
  return null;
};

function renderAt(path: string, extra?: React.ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="*"
          element={
            <>
              <LocationProbe />
              <MobileBottomNav />
              {extra}
            </>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

const nav = () => screen.getByRole('navigation', { name: 'Mobile navigation' });

describe('MobileBottomNav', () => {
  it('shows Home, Projects, Skills, Contact and More, each with a label', () => {
    renderAt('/');
    const items = within(nav()).getAllByRole('listitem');
    expect(items.map((li) => li.textContent?.replace('(current section)', '').trim())).toEqual([
      'Home',
      'Projects',
      'Skills',
      'Contact',
      'More',
    ]);
  });

  it.each(PRIMARY_LINKS.map((l) => [l.label, l.path]))(
    'the %s button goes to %s',
    async (label, path) => {
      renderAt(path === '/' ? '/about' : '/');
      fireEvent.click(within(nav()).getByRole('link', { name: label }));
      await waitFor(() => expect(screen.getByTestId('path').textContent).toBe(path));
    },
  );

  it('marks the current page with aria-current', () => {
    renderAt('/projects');
    expect(within(nav()).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav()).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('treats /tech-arsenal as the Skills page', () => {
    renderAt('/tech-arsenal');
    expect(within(nav()).getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page');
  });

  it('highlights More when the page is inside the More sheet', () => {
    renderAt('/experience');
    const more = within(nav()).getByRole('button', { name: /More/ });
    expect(more).toHaveTextContent('(current section)');
    for (const link of within(nav()).getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('tapping the active button scrolls to the top instead of navigating', () => {
    renderAt('/contact');
    fireEvent.click(within(nav()).getByRole('link', { name: 'Contact' }));
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0, behavior: 'smooth' }));
    expect(screen.getByTestId('path').textContent).toBe('/contact');
  });

  it('opens the More sheet with every page, Download CV and the theme switch', async () => {
    renderAt('/');
    fireEvent.click(within(nav()).getByRole('button', { name: /More/ }));
    const sheet = await screen.findByRole('dialog');
    for (const { label } of MORE_LINKS) {
      expect(within(sheet).getByRole('link', { name: label })).toBeInTheDocument();
    }
    expect(within(sheet).getByRole('link', { name: 'Download CV' })).toHaveAttribute('download');
    expect(within(sheet).getByRole('group', { name: 'Theme' })).toBeInTheDocument();
  });

  it('closes the More sheet when a page is chosen, and navigates there', async () => {
    renderAt('/');
    fireEvent.click(within(nav()).getByRole('button', { name: /More/ }));
    const sheet = await screen.findByRole('dialog');
    fireEvent.click(within(sheet).getByRole('link', { name: 'Certifications' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByTestId('path').textContent).toBe('/certifications');
  });

  it('closes the More sheet with Escape', async () => {
    renderAt('/');
    fireEvent.click(within(nav()).getByRole('button', { name: /More/ }));
    const sheet = await screen.findByRole('dialog');
    fireEvent.keyDown(sheet, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('closes the More sheet with the close button', async () => {
    renderAt('/');
    fireEvent.click(within(nav()).getByRole('button', { name: /More/ }));
    const sheet = await screen.findByRole('dialog');
    fireEvent.click(within(sheet).getByRole('button', { name: 'Close menu' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('is not shown on desktop (1024px and wider)', () => {
    desktop = true;
    renderAt('/');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });

  it('hides while a pop-up is open', () => {
    const { rerender } = renderAt('/', <Popup open />);
    expect(screen.getByRole('navigation', { hidden: true })).toHaveClass('invisible');
    rerender(
      <MemoryRouter initialEntries={['/']}>
        <MobileBottomNav />
        <Popup open={false} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).not.toHaveClass('invisible');
  });

  it('hides while a text field has focus (on-screen keyboard)', () => {
    renderAt('/contact', <input aria-label="Your name" />);
    act(() => screen.getByLabelText('Your name').focus());
    expect(screen.getByRole('navigation', { hidden: true })).toHaveClass('invisible');
    act(() => screen.getByLabelText('Your name').blur());
    expect(nav()).not.toHaveClass('invisible');
  });
});

describe('active tab', () => {
  it.each([
    ['/', '/'],
    ['/projects', '/projects'],
    ['/skills/', '/skills'],
    ['/about', 'more'],
    ['/activity', 'more'],
    ['/privacy', null],
    ['/does-not-exist', null],
  ])('%s → %s', (path, expected) => {
    expect(getActiveTab(path)).toBe(expected);
  });
});

describe('swipe between pages', () => {
  const swipe = (dx: number, extra: Partial<Parameters<typeof getSwipeTarget>[1]> = {}) => ({
    dx,
    dy: 0,
    durationMs: 200,
    startX: 200,
    viewportWidth: 390,
    ...extra,
  });

  it('swiping left goes to the next page, right to the previous one', () => {
    expect(getSwipeTarget('/', swipe(-120))).toBe('/projects');
    expect(getSwipeTarget('/projects', swipe(-120))).toBe('/skills');
    expect(getSwipeTarget('/skills', swipe(-120))).toBe('/contact');
    expect(getSwipeTarget('/contact', swipe(120))).toBe('/skills');
    expect(getSwipeTarget('/projects', swipe(120))).toBe('/');
  });

  it('stops at the first and last page', () => {
    expect(getSwipeTarget('/', swipe(120))).toBeNull();
    expect(getSwipeTarget('/contact', swipe(-120))).toBeNull();
  });

  it('ignores mostly-vertical movement, so normal scrolling never changes page', () => {
    expect(getSwipeTarget('/', swipe(-100, { dy: 80 }))).toBeNull();
  });

  it('ignores short, slow and edge-of-screen gestures', () => {
    expect(getSwipeTarget('/', swipe(-(SWIPE_RULES.minDistance - 1)))).toBeNull();
    expect(getSwipeTarget('/', swipe(-120, { durationMs: SWIPE_RULES.maxDurationMs + 1 }))).toBeNull();
    expect(getSwipeTarget('/', swipe(-120, { startX: 5 }))).toBeNull();
  });

  it('does nothing on pages outside the four main ones', () => {
    expect(getSwipeTarget('/about', swipe(-120))).toBeNull();
  });

  it('is blocked inside forms, pop-ups, carousels and sideways-scrolling areas', () => {
    document.body.innerHTML = `
      <form><input id="field" /></form>
      <div role="dialog"><p id="in-dialog">x</p></div>
      <div data-no-swipe><p id="in-carousel">x</p></div>
      <div id="scroller" style="overflow-x: auto"><p id="in-scroller">x</p></div>
      <p id="plain">x</p>`;
    const scroller = document.getElementById('scroller') as HTMLElement;
    Object.defineProperty(scroller, 'scrollWidth', { value: 800 });
    Object.defineProperty(scroller, 'clientWidth', { value: 300 });

    expect(isSwipeBlocked(document.getElementById('field'))).toBe(true);
    expect(isSwipeBlocked(document.getElementById('in-dialog'))).toBe(true);
    expect(isSwipeBlocked(document.getElementById('in-carousel'))).toBe(true);
    expect(isSwipeBlocked(document.getElementById('in-scroller'))).toBe(true);
    expect(isSwipeBlocked(document.getElementById('plain'))).toBe(false);
    document.body.innerHTML = '';
  });
});
