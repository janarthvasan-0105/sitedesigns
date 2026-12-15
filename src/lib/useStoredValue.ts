"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Reactive localStorage value. Renders `serverValue` during prerender and
 * hydration, then the stored value, with no hydration mismatch.
 */
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useStoredValue(key: string, serverValue: string | null = null) {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => serverValue,
  );

  const setValue = useCallback(
    (next: string | null) => {
      try {
        if (next === null) window.localStorage.removeItem(key);
        else window.localStorage.setItem(key, next);
      } catch {
        // Storage unavailable (private mode): the UI still updates for this session.
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );

  return [value, setValue] as const;
}
