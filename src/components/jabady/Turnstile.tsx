'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface TurnstileProps {
  /** Called when Cloudflare Turnstile verifies the user. Receives the token. */
  onVerify: (token: string) => void;
  /**
   * Called when the widget expires or errors. Lets the parent clear its
   * stored token so a stale one is never submitted.
   */
  onExpire?: () => void;
  onError?: () => void;
  /** Optional className for the container. */
  className?: string;
}

// Augment the global window so TS knows about the loaded Turnstile API.
declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'normal' | 'compact' | 'invisible' | 'flexible';
          appearance?: 'always' | 'execute' | 'interaction-only';
        }
      ) => string;
      remove: (widgetId: string) => void;
      reset: (widgetId?: string) => void;
    };
  }
}

/**
 * Cloudflare Turnstile widget — invisible bot protection.
 *
 * Loads the Turnstile script lazily and renders a compact widget.
 * - If NEXT_PUBLIC_TURNSTILE_SITE_KEY is not configured, renders nothing
 *   and the parent form continues to work without bot protection.
 * - Otherwise renders a small compact widget that auto-verifies the user
 *   and calls `onVerify` with the resulting token.
 *
 * The token is short-lived (~5 minutes). The parent should send it with
 * the form submission; the server verifies it via /turnstile/v0/siteverify.
 */
export default function Turnstile({
  onVerify,
  onExpire,
  onError,
  className,
}: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  // Not rendered, only gates the render effect — safe to initialize from window on the client.
  const [loaded, setLoaded] = useState(() => typeof window !== 'undefined' && Boolean(window.turnstile));
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // Keep stable callback refs so we don't tear down/rebuild the widget on
  // every parent re-render.
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const onErrorRef = useRef(onError);
  useEffect(() => {
    onVerifyRef.current = onVerify;
    onExpireRef.current = onExpire;
    onErrorRef.current = onError;
  }, [onVerify, onExpire, onError]);

  // ── Load the Turnstile script once ──
  useEffect(() => {
    if (!siteKey) return; // No sitekey — skip Turnstile entirely

    // If the script is already present (e.g. another Turnstile instance on
    // the same page loaded it), just wait for the global to become available.
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="challenges.cloudflare.com/turnstile"]'
    );
    if (existing) {
      // If window.turnstile already exists, `loaded` was initialized to true.
      if (!window.turnstile) existing.addEventListener('load', () => setLoaded(true), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = () => setLoaded(true);
    script.onerror = () => {
      // Script failed to load — form should still work (just unprotected).
      console.warn('[Turnstile] Failed to load Cloudflare script.');
    };
    document.head.appendChild(script);
  }, [siteKey]);

  // ── Stable verify handler so we don't re-render the widget on parent rerenders ──
  const handleVerify = useCallback((token: string) => {
    onVerifyRef.current?.(token);
  }, []);
  const handleExpire = useCallback(() => {
    onVerifyRef.current?.('');
    onExpireRef.current?.();
  }, []);
  const handleError = useCallback(() => {
    onVerifyRef.current?.('');
    onErrorRef.current?.();
  }, []);

  // ── Render the widget once the script + container are ready ──
  useEffect(() => {
    if (!loaded || !siteKey || !containerRef.current) return;
    if (!window.turnstile) return;

    // Avoid double-rendering if React strict-mode fires the effect twice.
    if (widgetIdRef.current) return;

    try {
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        callback: handleVerify,
        'expired-callback': handleExpire,
        'error-callback': handleError,
        theme: 'light',
        // "compact" is the smallest visible size; "invisible" hides the
        // widget entirely but still requires programmatic execution.
        // Compact is more reliable across browsers, and visually unobtrusive.
        size: 'compact',
      });
    } catch (err) {
      console.warn('[Turnstile] Failed to render widget:', err);
    }

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          /* ignore */
        }
        widgetIdRef.current = null;
      }
    };
  }, [loaded, siteKey, handleVerify, handleExpire, handleError]);

  // If no sitekey is configured, render nothing — form still works.
  if (!siteKey) return null;

  return (
    <div
      ref={containerRef}
      className={`turnstile-container ${className ?? ''}`}
      // Visually unobtrusive — widget renders inline but takes minimal space.
      aria-label="Bot protection"
    />
  );
}
