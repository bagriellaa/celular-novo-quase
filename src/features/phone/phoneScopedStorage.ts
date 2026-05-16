import { useEffect, useMemo, useRef, useState } from "react";

const PHONE_SCOPE_PREFIX = "eter-phone-runtime-v1";

function normalizeScope(scope: string) {
  return scope.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_") || "anon";
}

function makeKey(scope: string, segment: string) {
  return `${PHONE_SCOPE_PREFIX}:${normalizeScope(scope)}:${segment}`;
}

export function readScopedValue<T>(scope: string, segment: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(makeKey(scope, segment));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeScopedValue<T>(scope: string, segment: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(makeKey(scope, segment), JSON.stringify(value));
  } catch {
    // ignore quota/private mode failures
  }
}

export function clearScopedRuntime(scope: string) {
  if (typeof window === "undefined") return;
  try {
    const prefix = `${PHONE_SCOPE_PREFIX}:${normalizeScope(scope)}:`;
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(prefix)) keysToRemove.push(key);
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // ignore
  }
}

export function usePhoneScopedState<T>(scope: string, segment: string, fallback: T) {
  const key = useMemo(() => makeKey(scope, segment), [scope, segment]);
  const initialFallbackRef = useRef(fallback);
  const [state, setState] = useState<T>(() => readScopedValue(scope, segment, fallback));

  useEffect(() => {
    const next = readScopedValue(scope, segment, initialFallbackRef.current);
    setState(next);
  }, [key, scope, segment]);

  useEffect(() => {
    writeScopedValue(scope, segment, state);
  }, [key, scope, segment, state]);

  return [state, setState] as const;
}
