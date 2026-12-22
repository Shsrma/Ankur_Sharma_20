import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Saved scroll positions per history entry, kept for the browser session. */
const positions = new Map<string, number>();

/**
 * New pages open at the top; the browser Back/Forward buttons return to the
 * scroll position the page had when you left it.
 *
 * BrowserRouter has no built-in scroll restoration, so this does it by
 * history-entry key.
 */
const ScrollManager = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const keyRef = useRef(location.key);

  // Take scroll handling away from the browser so it cannot fight this component.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const previous = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = previous;
      };
    }
  }, []);

  // Remember the current entry's position while the user scrolls.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => positions.set(keyRef.current, window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    keyRef.current = location.key;
    const saved = positions.get(location.key);

    if (navigationType === 'POP' && saved !== undefined) {
      // The page may still be growing (images, animations): retry for a short while
      // until it is tall enough to reach the saved position.
      let attempts = 0;
      let frame = 0;
      const restore = () => {
        window.scrollTo({ top: saved, left: 0, behavior: 'instant' as ScrollBehavior });
        const reached = Math.abs(window.scrollY - saved) < 2;
        if (!reached && attempts++ < 30) frame = requestAnimationFrame(restore);
      };
      restore();
      return () => cancelAnimationFrame(frame);
    }

    // A new page (link, swipe, bottom menu) always starts at the top, without animation.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.key, navigationType]);

  return null;
};

export default ScrollManager;
