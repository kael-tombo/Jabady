import { describe, it, expect } from 'vitest';
import { calculateRoi, validateRoiInputs, type RoiInputs } from './roi';

const base: RoiInputs = {
  people: 4,
  hoursPerOccurrence: 2,
  occurrencesPerMonth: 10,
  hourlyCost: 25,
  coverageLow: 30,
  coverageHigh: 60,
  implementationCost: 12000,
  monthlyOperatingCost: 200,
  monthlySupervisionHours: 10,
};

describe('calculateRoi', () => {
  it('derives current cost only from inputs', () => {
    const r = calculateRoi(base);
    expect(r.annualHours).toBe(4 * 2 * 10 * 12); // 960
    expect(r.currentAnnualCost).toBe(960 * 25); // 24,000
  });

  it('subtracts operating and supervision costs from gross savings', () => {
    const r = calculateRoi(base);
    // low: 24000 * 0.3 = 7200 gross; opex 2400; supervision 10*25*12 = 3000 → net 1800
    expect(r.low.grossAnnualSavings).toBeCloseTo(7200);
    expect(r.low.annualOperatingCost).toBe(2400);
    expect(r.low.annualSupervisionCost).toBe(3000);
    expect(r.low.netAnnualImpact).toBeCloseTo(1800);
    // payback = 12000 / (1800/12) = 80 months
    expect(r.low.paybackMonths).toBeCloseTo(80);
    // high: 14400 - 2400 - 3000 = 9000 → payback 16 months
    expect(r.high.netAnnualImpact).toBeCloseTo(9000);
    expect(r.high.paybackMonths).toBeCloseTo(16);
  });

  it('reports no payback when net impact is not positive', () => {
    const r = calculateRoi({ ...base, monthlyOperatingCost: 5000 });
    expect(r.low.netAnnualImpact).toBeLessThan(0);
    expect(r.low.paybackMonths).toBeNull();
  });

  it('lowers confidence for optimistic or incomplete assumptions', () => {
    const r = calculateRoi({ ...base, coverageLow: 10, coverageHigh: 95, monthlySupervisionHours: 0, monthlyOperatingCost: 0 });
    expect(r.confidence).toBe('low');
    expect(r.confidenceReasons.length).toBeGreaterThanOrEqual(3);
  });

  it('gives reasonable confidence for complete, moderate assumptions', () => {
    expect(calculateRoi(base).confidence).toBe('reasonable');
  });
});

describe('validateRoiInputs', () => {
  it('accepts valid input', () => {
    expect(validateRoiInputs(base)).toEqual([]);
  });
  it('rejects negative, NaN and out-of-range values', () => {
    const errs = validateRoiInputs({ ...base, people: -1, hourlyCost: NaN, coverageHigh: 120 });
    expect(errs.length).toBeGreaterThanOrEqual(3);
  });
  it('rejects conservative coverage above expected coverage', () => {
    expect(validateRoiInputs({ ...base, coverageLow: 70, coverageHigh: 50 })).toContain(
      'Conservative coverage cannot exceed expected coverage',
    );
  });
  it('requires people, time and frequency', () => {
    expect(validateRoiInputs({ ...base, occurrencesPerMonth: 0 }).join()).toMatch(/people, time and frequency/);
  });
});
