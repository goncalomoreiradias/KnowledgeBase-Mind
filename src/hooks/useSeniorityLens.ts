import { useCallback, useEffect, useState } from 'react';
import type { SeniorityLens } from '../types/schema';

const STORAGE_KEY = 'mindatlas_it_seniority_lens_v1';
const EVENT_NAME = 'mindatlas:seniority-lens';

function readStoredLens(): SeniorityLens {
  if (typeof window === 'undefined') return 'engineering';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'essential' || raw === 'engineering' || raw === 'architecture') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'engineering';
}

export function useSeniorityLens() {
  const [lens, setLensState] = useState<SeniorityLens>(() => readStoredLens());

  useEffect(() => {
    const onSync = () => setLensState(readStoredLens());
    window.addEventListener(EVENT_NAME, onSync);
    window.addEventListener('storage', onSync);
    return () => {
      window.removeEventListener(EVENT_NAME, onSync);
      window.removeEventListener('storage', onSync);
    };
  }, []);

  const setLens = useCallback((next: SeniorityLens) => {
    setLensState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent(EVENT_NAME));
    } catch {
      // ignore storage errors
    }
  }, []);

  return { lens, setLens };
}
