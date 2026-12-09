'use client';

import { useSyncExternalStore } from 'react';

/** Cookie/analytics consent stored in localStorage, exposed as an external store. */
export type Consent = 'accepted' | 'rejected' | null;

const KEY = 'jabady:cookie-consent';
const EVENT = 'jabady:cookie-consent';

// Fallback when localStorage is unavailable (e.g. some private modes).
let memory: Consent = null;

function read(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'accepted' || v === 'rejected' ? v : memory;
  } catch {
    return memory;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** `undefined` during SSR/hydration, so nothing consent-dependent renders on the server. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}

export function setConsent(value: 'accepted' | 'rejected') {
  memory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // storage unavailable (private mode) — choice applies for this page view only
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}
