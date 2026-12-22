import { useEffect, useId, useSyncExternalStore } from 'react';

/**
 * Lets pop-ups (certificate viewer, project inspector, …) hide the mobile bottom menu
 * while they are open. Each caller registers under its own id, so two pop-ups open at
 * once keep the menu hidden until both have closed.
 */
const hiders = new Set<string>();
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => hiders.size > 0;

/** Call from a pop-up with its open state: the bottom menu hides while `active` is true. */
export function useHideBottomNav(active: boolean): void {
  const id = useId();
  useEffect(() => {
    if (!active) return;
    hiders.add(id);
    emit();
    return () => {
      hiders.delete(id);
      emit();
    };
  }, [active, id]);
}

/** True while any pop-up has asked to hide the bottom menu. */
export function useBottomNavHiddenByOverlay(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
