/**
 * Transparent automation ROI model. Every figure is derived only from the
 * visitor's inputs; there are no hidden multipliers. Results are indicative.
 */

export interface RoiInputs {
  people: number;               // employees involved in the process
  hoursPerOccurrence: number;   // hours one person spends per occurrence
  occurrencesPerMonth: number;  // frequency, per person
  hourlyCost: number;           // fully loaded labour cost per hour
  coverageLow: number;          // % of work automated — conservative
  coverageHigh: number;         // % of work automated — expected
  implementationCost: number;   // one-off
  monthlyOperatingCost: number; // hosting, licences, model usage, maintenance
  monthlySupervisionHours: number; // human review of exceptions / monitoring
}

export interface RoiScenario {
  grossAnnualSavings: number;
  annualOperatingCost: number;
  annualSupervisionCost: number;
  netAnnualImpact: number;
  paybackMonths: number | null; // null when net impact is not positive
}

export interface RoiResult {
  annualHours: number;
  currentAnnualCost: number;
  low: RoiScenario;
  high: RoiScenario;
  confidence: 'low' | 'moderate' | 'reasonable';
  confidenceReasons: string[];
}

export function validateRoiInputs(i: RoiInputs): string[] {
  const errors: string[] = [];
  const nonNegative: (keyof RoiInputs)[] = [
    'people', 'hoursPerOccurrence', 'occurrencesPerMonth', 'hourlyCost',
    'implementationCost', 'monthlyOperatingCost', 'monthlySupervisionHours',
  ];
  for (const k of nonNegative) {
    if (!Number.isFinite(i[k]) || i[k] < 0) errors.push(`${k} must be zero or more`);
  }
  for (const k of ['coverageLow', 'coverageHigh'] as const) {
    if (!Number.isFinite(i[k]) || i[k] < 0 || i[k] > 100) errors.push(`${k} must be between 0 and 100`);
  }
  if (i.coverageLow > i.coverageHigh) errors.push('Conservative coverage cannot exceed expected coverage');
  if (i.people === 0 || i.hoursPerOccurrence === 0 || i.occurrencesPerMonth === 0) {
    errors.push('Enter the people, time and frequency involved');
  }
  return errors;
}

function scenario(i: RoiInputs, currentAnnualCost: number, coveragePct: number): RoiScenario {
  const grossAnnualSavings = currentAnnualCost * (coveragePct / 100);
  const annualOperatingCost = i.monthlyOperatingCost * 12;
  const annualSupervisionCost = i.monthlySupervisionHours * i.hourlyCost * 12;
  const netAnnualImpact = grossAnnualSavings - annualOperatingCost - annualSupervisionCost;
  const netMonthly = netAnnualImpact / 12;
  const paybackMonths = netMonthly > 0 ? i.implementationCost / netMonthly : null;
  return { grossAnnualSavings, annualOperatingCost, annualSupervisionCost, netAnnualImpact, paybackMonths };
}

export function calculateRoi(i: RoiInputs): RoiResult {
  const annualHours = i.people * i.hoursPerOccurrence * i.occurrencesPerMonth * 12;
  const currentAnnualCost = annualHours * i.hourlyCost;

  const reasons: string[] = [];
  const spread = i.coverageHigh - i.coverageLow;
  if (spread > 40) reasons.push('Wide gap between conservative and expected coverage');
  if (i.coverageHigh > 80) reasons.push('Expected coverage above 80% is rarely achieved without process redesign');
  if (i.monthlySupervisionHours === 0) reasons.push('No supervision time entered; most automations need some');
  if (i.monthlyOperatingCost === 0) reasons.push('No operating cost entered; production systems have running costs');
  if (i.implementationCost === 0) reasons.push('No implementation cost entered');

  const confidence = reasons.length >= 3 ? 'low' : reasons.length >= 1 ? 'moderate' : 'reasonable';

  return {
    annualHours,
    currentAnnualCost,
    low: scenario(i, currentAnnualCost, i.coverageLow),
    high: scenario(i, currentAnnualCost, i.coverageHigh),
    confidence,
    confidenceReasons: reasons,
  };
}
