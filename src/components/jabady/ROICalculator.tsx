'use client';

import { useState, useMemo } from 'react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { Calculator, DollarSign, Clock, TrendingUp, BarChart3, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import type { ROIInputs, ROIResults } from '@/types';

function calculateROI(inputs: ROIInputs): ROIResults {
  const annualManualHours = inputs.employees * inputs.manualHoursPerWeek * 52;
  const manualLaborCost = annualManualHours * (inputs.avgSalary / 2080);
  const automationSavings = manualLaborCost * 0.65; // 65% reduction
  const errorCostSavings = inputs.avgSalary * inputs.employees * (inputs.errorRatePercent / 100) * 0.8;
  const totalSavings = automationSavings + errorCostSavings - inputs.currentToolCosts * 0.3;
  const hoursRecovered = annualManualHours * 0.65;
  const productivityGain = 3.5; // 3-5x average
  const investmentEstimate = totalSavings * 0.25; // ~25% of savings
  const paybackMonths = investmentEstimate > 0 ? Math.ceil((investmentEstimate / totalSavings) * 12) : 3;
  const threeYearROI = investmentEstimate > 0 ? Math.round(((totalSavings * 3 - investmentEstimate) / investmentEstimate) * 100) : 800;

  return {
    annualSavings: Math.round(Math.max(totalSavings, 0)),
    hoursRecovered: Math.round(hoursRecovered),
    errorReduction: Math.round(inputs.errorRatePercent * 0.8),
    productivityGain,
    paybackMonths: Math.max(paybackMonths, 2),
    threeYearROI: Math.min(Math.max(threeYearROI, 150), 1200),
  };
}

function formatNumber(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${formatNumber(value)}`;
}

export default function ROICalculator() {
  const [inputs, setInputs] = useState<ROIInputs>({
    employees: 25,
    avgSalary: 50000,
    manualHoursPerWeek: 12,
    currentToolCosts: 2000,
    errorRatePercent: 10,
  });

  const [resultsExpanded, setResultsExpanded] = useState(false);

  const results = useMemo(() => calculateROI(inputs), [inputs]);

  const handleCalculate = () => {
    setResultsExpanded(true);
  };

  const handleReset = () => {
    setInputs({
      employees: 25,
      avgSalary: 50000,
      manualHoursPerWeek: 12,
      currentToolCosts: 2000,
      errorRatePercent: 10,
    });
    setResultsExpanded(false);
  };

  // Show results immediately — preview mode shows compact, expanded shows full

  return (
    <section id="roi-calculator" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>ROI Calculator</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Calculate Your <span className="text-gradient">Automation ROI</span>
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-2xl mx-auto">
              See how much your business could save with AI-powered automation. Enter your numbers below for a personalized ROI projection.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Input Panel */}
          <AnimatedSection variant="fadeLeft">
            <div className="bg-[#F8F6F1] rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0D3B2E] flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-[#F5A623]" />
                </div>
                <h3 className="text-lg font-bold text-[#0D3B2E]">Your Business Parameters</h3>
              </div>

              <div className="space-y-5">
                {/* Employees */}
                <div>
                  <label htmlFor="roi-employees" className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1A2E26]">Number of Employees</span>
                    <span className="text-sm font-bold text-[#0D3B2E]">{inputs.employees}</span>
                  </label>
                  <input
                    id="roi-employees"
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={inputs.employees}
                    onChange={(e) => setInputs({ ...inputs, employees: Number(e.target.value) })}
                    className="w-full h-2 bg-[#DDD8CE] rounded-lg appearance-none cursor-pointer accent-[#F5A623]"
                  />
                  <div className="flex justify-between text-xs text-[#5C6B64] mt-1">
                    <span>5</span><span>500</span>
                  </div>
                </div>

                {/* Average Salary */}
                <div>
                  <label htmlFor="roi-salary" className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1A2E26]">Average Annual Salary (USD)</span>
                    <span className="text-sm font-bold text-[#0D3B2E]">${formatNumber(inputs.avgSalary)}</span>
                  </label>
                  <input
                    id="roi-salary"
                    type="range"
                    min="20000"
                    max="200000"
                    step="5000"
                    value={inputs.avgSalary}
                    onChange={(e) => setInputs({ ...inputs, avgSalary: Number(e.target.value) })}
                    className="w-full h-2 bg-[#DDD8CE] rounded-lg appearance-none cursor-pointer accent-[#F5A623]"
                  />
                  <div className="flex justify-between text-xs text-[#5C6B64] mt-1">
                    <span>$20K</span><span>$200K</span>
                  </div>
                </div>

                {/* Manual Hours */}
                <div>
                  <label htmlFor="roi-hours" className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1A2E26]">Manual Hours Per Employee / Week</span>
                    <span className="text-sm font-bold text-[#0D3B2E]">{inputs.manualHoursPerWeek} hrs</span>
                  </label>
                  <input
                    id="roi-hours"
                    type="range"
                    min="2"
                    max="40"
                    step="1"
                    value={inputs.manualHoursPerWeek}
                    onChange={(e) => setInputs({ ...inputs, manualHoursPerWeek: Number(e.target.value) })}
                    className="w-full h-2 bg-[#DDD8CE] rounded-lg appearance-none cursor-pointer accent-[#F5A623]"
                  />
                  <div className="flex justify-between text-xs text-[#5C6B64] mt-1">
                    <span>2 hrs</span><span>40 hrs</span>
                  </div>
                </div>

                {/* Tool Costs */}
                <div>
                  <label htmlFor="roi-toolcosts" className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1A2E26]">Current Monthly Tool Costs (USD)</span>
                    <span className="text-sm font-bold text-[#0D3B2E]">${formatNumber(inputs.currentToolCosts)}</span>
                  </label>
                  <input
                    id="roi-toolcosts"
                    type="range"
                    min="0"
                    max="20000"
                    step="500"
                    value={inputs.currentToolCosts}
                    onChange={(e) => setInputs({ ...inputs, currentToolCosts: Number(e.target.value) })}
                    className="w-full h-2 bg-[#DDD8CE] rounded-lg appearance-none cursor-pointer accent-[#F5A623]"
                  />
                  <div className="flex justify-between text-xs text-[#5C6B64] mt-1">
                    <span>$0</span><span>$20K</span>
                  </div>
                </div>

                {/* Error Rate */}
                <div>
                  <label htmlFor="roi-errorrate" className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#1A2E26]">Current Error Rate (%)</span>
                    <span className="text-sm font-bold text-[#0D3B2E]">{inputs.errorRatePercent}%</span>
                  </label>
                  <input
                    id="roi-errorrate"
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={inputs.errorRatePercent}
                    onChange={(e) => setInputs({ ...inputs, errorRatePercent: Number(e.target.value) })}
                    className="w-full h-2 bg-[#DDD8CE] rounded-lg appearance-none cursor-pointer accent-[#F5A623]"
                  />
                  <div className="flex justify-between text-xs text-[#5C6B64] mt-1">
                    <span>1%</span><span>30%</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={handleCalculate}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300"
                >
                  <Calculator className="w-4 h-4" />
                  Calculate ROI
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-3 border border-[#DDD8CE] rounded-lg text-[#5C6B64] hover:bg-white transition-colors"
                  aria-label="Reset calculator"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </AnimatedSection>

          {/* Results Panel */}
          <AnimatedSection variant="fadeRight">
            <div className="bg-[#0D3B2E] rounded-2xl p-6 lg:p-8 relative overflow-hidden">
              <div className="absolute inset-0 grid-pattern opacity-20" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Your Projected Results</h3>
                </div>

                {resultsExpanded ? (
                  <div className="space-y-4">
                    {/* Annual Savings - Hero Metric */}
                    <div className="bg-gradient-to-br from-[#F5A623]/20 to-[#F5A623]/5 rounded-xl p-6 border border-[#F5A623]/20">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-[#F5A623]" />
                        <span className="text-sm font-medium text-white/70">Annual Savings</span>
                      </div>
                      <div className="text-4xl font-bold text-[#F5A623]">
                      {formatCurrency(results.annualSavings)}
                      </div>
                      <p className="text-sm text-white/70 mt-1">per year in operational cost reduction</p>
                    </div>

                    {/* Other metrics */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-[#F5A623]" />
                          <span className="text-xs text-white/70">Hours Recovered</span>
                        </div>
                        <div className="text-2xl font-bold text-white">{formatNumber(results.hoursRecovered)}</div>
                        <p className="text-xs text-white/70 mt-0.5">hours/year back to your team</p>
                      </div>
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="w-4 h-4 text-[#F5A623]" />
                          <span className="text-xs text-white/70">Productivity Gain</span>
                        </div>
                        <div className="text-2xl font-bold text-white">{results.productivityGain}x</div>
                        <p className="text-xs text-white/70 mt-0.5">team output multiplier</p>
                      </div>
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <div className="flex items-center gap-2 mb-2">
                          <BarChart3 className="w-4 h-4 text-[#F5A623]" />
                          <span className="text-xs text-white/70">3-Year ROI</span>
                        </div>
                        <div className="text-2xl font-bold text-white">{results.threeYearROI}%</div>
                        <p className="text-xs text-white/70 mt-0.5">return on investment</p>
                      </div>
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-[#F5A623]" />
                          <span className="text-xs text-white/70">Payback Period</span>
                        </div>
                        <div className="text-2xl font-bold text-white">{results.paybackMonths} mo</div>
                        <p className="text-xs text-white/70 mt-0.5">to break even</p>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <p className="text-sm text-white/70 mb-4">Want a detailed analysis tailored to your business? Our experts will create a custom ROI projection.</p>
                      <Link
                        href="/book-consultation"
                        className="group inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all duration-300"
                      >
                        Get Detailed Analysis
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Preview — Hero Metric always visible */}
                    <div className="bg-gradient-to-br from-[#F5A623]/20 to-[#F5A623]/5 rounded-xl p-6 border border-[#F5A623]/20">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-[#F5A623]" />
                        <span className="text-sm font-medium text-white/70">Estimated Annual Savings</span>
                      </div>
                      <div className="text-4xl font-bold text-[#F5A623]">
                        {formatCurrency(results.annualSavings)}
                      </div>
                      <p className="text-sm text-white/70 mt-1">per year in operational cost reduction</p>
                    </div>

                    {/* Quick summary */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <span className="text-xs text-white/70">Productivity</span>
                        <div className="text-xl font-bold text-white mt-1">{results.productivityGain}x</div>
                      </div>
                      <div className="bg-white/[0.06] rounded-xl p-4 border border-white/[0.08]">
                        <span className="text-xs text-white/70">3-Year ROI</span>
                        <div className="text-xl font-bold text-white mt-1">{results.threeYearROI}%</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 text-center">
                      <p className="text-sm text-white/70 mb-3">Click &quot;Calculate ROI&quot; for the full breakdown</p>
                      <button
                        onClick={handleCalculate}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all duration-300"
                      >
                        <TrendingUp className="w-4 h-4" />
                        View Full Results
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
