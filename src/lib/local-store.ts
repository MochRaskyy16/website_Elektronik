"use client";

import { useSyncExternalStore } from "react";

export interface LocalStore<T> {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  setValue: (updater: T | ((prev: T) => T)) => void;
}

export function createLocalStore<T>(
  key: string,
  defaultValue: T,
  validate?: (parsed: unknown) => parsed is T
): LocalStore<T> {
  let cachedRaw: string | null | undefined = undefined;
  let cachedSnapshot: T = defaultValue;
  const listeners = new Set<() => void>();

  const emit = () => {
    listeners.forEach((listener) => listener());
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === key) {
        cachedRaw = undefined;
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  const getSnapshot = (): T => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === cachedRaw) {
        return cachedSnapshot;
      }
      cachedRaw = raw;
      if (raw === null) {
        cachedSnapshot = defaultValue;
      } else {
        const parsed: unknown = JSON.parse(raw);
        cachedSnapshot =
          !validate || validate(parsed) ? (parsed as T) : defaultValue;
      }
      return cachedSnapshot;
    } catch {
      return defaultValue;
    }
  };

  const getServerSnapshot = (): T => defaultValue;

  const setValue = (updater: T | ((prev: T) => T)) => {
    const prev = getSnapshot();
    const next =
      typeof updater === "function"
        ? (updater as (prev: T) => T)(prev)
        : updater;
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedSnapshot = next;
    try {
      window.localStorage.setItem(key, serialized);
    } catch {
      // Ignore storage quota errors
    }
    emit();
  };

  return { subscribe, getSnapshot, getServerSnapshot, setValue };
}

const emptySubscribe = () => () => {};

export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
