/**
 * Lightweight A/B testing using localStorage.
 * Assigns a variant on first visit, persists across sessions.
 */
export type Variant = 'A' | 'B';

export function getVariant(experimentName: string): Variant {
  if (typeof window === 'undefined') return 'A';
  
  const key = `jabady:ab:${experimentName}`;
  try {
    const stored = localStorage.getItem(key);
    if (stored === 'A' || stored === 'B') return stored;
    
    // Assign randomly (50/50)
    const variant: Variant = Math.random() < 0.5 ? 'A' : 'B';
    localStorage.setItem(key, variant);
    return variant;
  } catch {
    return 'A';
  }
}

export function trackConversion(experimentName: string, _variant: Variant): void {
  // In production, this would send to analytics
  // For now, just log
  if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production') {
    console.log(`[A/B] Conversion: ${experimentName} / ${_variant}`);
  }
}
