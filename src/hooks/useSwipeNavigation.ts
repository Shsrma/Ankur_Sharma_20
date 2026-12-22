import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getSwipeTarget, isSwipeBlocked } from '@/lib/mobileNav';

interface Start {
  x: number;
  y: number;
  time: number;
}

/**
 * Swipe left/right between Home, Projects, Skills and Contact.
 * Listeners are passive and never call preventDefault, so vertical scrolling and
 * pinch-zoom are never blocked.
 */
export function useSwipeNavigation(enabled: boolean): void {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  useEffect(() => {
    if (!enabled) return;
    let start: Start | null = null;

    const onTouchStart = (event: TouchEvent) => {
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
      if (event.touches.length !== 1 || zoomed || isSwipeBlocked(event.target)) {
        start = null;
        return;
      }
      const touch = event.touches[0];
      start = { x: touch.clientX, y: touch.clientY, time: Date.now() };
    };

    const onTouchMove = (event: TouchEvent) => {
      // A second finger means pinch-zoom, not a swipe.
      if (event.touches.length > 1) start = null;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!start) return;
      const touch = event.changedTouches[0];
      const gesture = {
        dx: touch.clientX - start.x,
        dy: touch.clientY - start.y,
        durationMs: Date.now() - start.time,
        startX: start.x,
        viewportWidth: window.innerWidth,
      };
      start = null;
      if (window.getSelection?.()?.toString()) return; // user was selecting text

      const target = getSwipeTarget(pathRef.current, gesture);
      if (target) navigate(target);
    };

    const onTouchCancel = () => {
      start = null;
    };

    const options = { passive: true } as const;
    window.addEventListener('touchstart', onTouchStart, options);
    window.addEventListener('touchmove', onTouchMove, options);
    window.addEventListener('touchend', onTouchEnd, options);
    window.addEventListener('touchcancel', onTouchCancel, options);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [enabled, navigate]);
}
