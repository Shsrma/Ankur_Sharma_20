import '@testing-library/jest-dom';
import React from 'react';
import { vi } from 'vitest';

// Mock framer-motion to prevent JSDOM cssstyle split parsing errors during frameloop
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  const customMotion = new Proxy(actual.motion, {
    get: (_target, prop: string) => {
      return ({ children, ...props }: any) => {
        const {
          initial: _i,
          animate: _a,
          exit: _e,
          transition: _tr,
          whileHover: _wh,
          whileTap: _wt,
          whileInView: _wv,
          viewport: _vp,
          ...rest
        } = props;
        return React.createElement(prop, rest, children);
      };
    },
  });

  return {
    ...actual,
    motion: customMotion,
    AnimatePresence: ({ children }: any) => children,
  };
});

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as unknown as typeof IntersectionObserver;

// Mock HTMLCanvasElement.prototype.getContext
// This fixes "Error: Not implemented: HTMLCanvasElement.prototype.getContext"
HTMLCanvasElement.prototype.getContext = (() => {
  // return a mock context if needed, or null
  return null;
}) as CanvasRenderingContext2D | null;

// Mock WAAPI (Web Animations API) to fix framer-motion v12 errors
// Reference: https://github.com/framer/motion/issues/2544
if (typeof Element !== 'undefined') {
  Element.prototype.animate = function () {
    return {
      finished: Promise.resolve(),
      cancel: () => {},
      finish: () => {},
      play: () => {},
      pause: () => {},
      reverse: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      currentTime: 0,
      effect: null,
      id: '',
      oncancel: null,
      onfinish: null,
      onremove: null,
      pending: false,
      playState: 'idle',
      ready: Promise.resolve(),
      startTime: null,
      timeline: null,
      updatePlaybackRate: () => {},
    } as unknown as Animation;
  };
}

// Mock window.scrollTo and Element.prototype.scrollIntoView
window.scrollTo = (() => {}) as (options?: ScrollToOptions | undefined) => void;
Element.prototype.scrollIntoView = (() => {}) as (options?: ScrollIntoViewOptions | boolean | undefined) => void;
window.scroll = (() => {}) as (options?: ScrollToOptions | undefined) => void;

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
} as unknown as typeof ResizeObserver;

// Safe CSSStyleDeclaration.prototype.setProperty patch for JSDOM & Framer Motion
if (typeof CSSStyleDeclaration !== 'undefined') {
  const originalSetProperty = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function (
    property: string,
    value: string | null,
    priority?: string
  ) {
    if (value === undefined || value === null) return;
    try {
      originalSetProperty.call(this, property, String(value), priority);
    } catch {
      // ignore JSDOM style parse issue
    }
  };
}
