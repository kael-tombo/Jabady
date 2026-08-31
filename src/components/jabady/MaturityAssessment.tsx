'use client';

import { useState } from 'react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { BarChart3, ArrowRight, CheckCircle, AlertTriangle, TrendingUp, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { maturityQuestions } from '@/data/content';
import type { MaturityResult } from '@/types';

function calculateMaturity(answers: Record<string, number>): MaturityResult {
  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
  const maxScore = maturityQuestions.length * 5;
  const percentage = (totalScore / maxScore) * 100;

  let level: string;
  let description: string;
  let recommendations: string[];
  let nextSteps: string[];

  if (percentage <= 25) {
    level = 'Digital Starter';
    description = 'Your organization is in the early stages of digital transformation. Most processes are manual, data is scattered, and automation is minimal. This is actually an advantage — you can leapfrog legacy constraints and build modern systems from the ground up.';
    recommendations = [
      'Start with a comprehensive data audit and centralization strategy',
      'Identify your top 5 most time-consuming manual processes for automation',
      'Implement a basic CRM and data management platform',
      'Build a digital transformation roadmap with clear 90-day milestones',
    ];
    nextSteps = [
      'Book a free Digital Transformation Assessment',
      'Start with our Automation Readiness Checklist',
      'Schedule a strategy session to prioritize your transformation',
    ];
  } else if (percentage <= 50) {
    level = 'Digital Explorer';
    description = 'Your organization has begun its digital journey with some systems and tools in place, but they operate in silos. There are pockets of automation, but no unified strategy. The opportunity is to connect, integrate, and build coherence across your digital ecosystem.';
    recommendations = [
      'Unify disconnected systems through integration platforms',
      'Implement cross-departmental automation workflows',
      'Deploy business intelligence dashboards for real-time visibility',
      'Develop an AI adoption strategy starting with high-impact use cases',
    ];
    nextSteps = [
      'Get our AI Adoption Framework for growing businesses',
      'Book a System Integration Assessment',
      'Explore our Intelligent Automation Platform solution',
    ];
  } else if (percentage <= 75) {
    level = 'Digital Accelerator';
    description = 'Your organization has solid digital foundations with good system integration and meaningful automation. You are collecting data effectively and using it for decisions. The next frontier is AI-powered intelligence and predictive capabilities that transform your operations from reactive to proactive.';
    recommendations = [
      'Deploy AI copilots and assistants across teams',
      'Implement predictive analytics for forecasting and risk detection',
      'Build a data lake for advanced ML and AI model training',
      'Automate decision-making for routine operational choices',
    ];
    nextSteps = [
      'Explore our AI Customer Engine solution',
      'Assess your predictive analytics opportunities',
      'Book an AI Strategy Workshop with our team',
    ];
  } else {
    level = 'Digital Leader';
    description = 'Your organization operates at a high level of digital maturity with integrated systems, extensive automation, and data-driven culture. You are well-positioned to leverage advanced AI, multi-agent systems, and autonomous operations to create competitive advantages that are difficult to replicate.';
    recommendations = [
      'Implement multi-agent AI systems for autonomous operations',
      'Build custom ML models for proprietary competitive advantages',
      'Deploy real-time decision intelligence across all functions',
      'Create a self-optimizing operational ecosystem',
    ];
    nextSteps = [
      'Explore our Predictive Business Engine',
      'Discuss advanced AI agent architectures',
      'Book a Strategic Innovation Session',
    ];
  }

  return { level, score: totalScore, maxScore, description, recommendations, nextSteps };
}

const levelColors: Record<string, { bg: string; text: string; border: string }> = {
  'Digital Starter': { bg: 'bg-[#F5A623]/10', text: 'text-[#F5A623]', border: 'border-[#F5A623]/20' },
  'Digital Explorer': { bg: 'bg-[#F5A623]/10', text: 'text-[#F5A623]', border: 'border-[#F5A623]/20' },
  'Digital Accelerator': { bg: 'bg-[#F5A623]/15', text: 'text-[#F5A623]', border: 'border-[#F5A623]/25' },
  'Digital Leader': { bg: 'bg-[#F5A623]/15', text: 'text-[#F5A623]', border: 'border-[#F5A623]/25' },
};

export default function MaturityAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const question = maturityQuestions[currentQuestion];
  const progress = ((currentQuestion + (showResults ? 1 : 0)) / maturityQuestions.length) * 100;
  const result = calculateMaturity(answers);
  const colors = levelColors[result.level] || levelColors['Digital Starter'];

  const handleAnswer = (questionId: string, score: number) => {
    const newAnswers = { ...answers, [questionId]: score };
    setAnswers(newAnswers);

    if (currentQuestion < maturityQuestions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 500);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <section id="maturity-assessment" className="py-20 bg-[#F8F6F1] relative overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>Free Assessment</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Digital Maturity <span className="text-gradient">Assessment</span>
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-2xl mx-auto">
              Answer 8 quick questions to discover your organization&apos;s digital maturity level and receive personalized recommendations.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection variant="fadeUp" delay={0.1}>
          <div className="bg-white rounded-2xl shadow-lg shadow-black/5 border border-[#DDD8CE] overflow-hidden">
            {/* Progress Bar */}
            <div className="h-1.5 bg-[#F8F6F1]">
              <div
                className="h-full bg-gradient-to-r from-[#0D3B2E] to-[#F5A623] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-6 lg:p-10">
              {showResults ? (
                /* Results View */
                <div>
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${colors.bg} ${colors.border} border mb-4`}>
                      <BarChart3 className={`w-4 h-4 ${colors.text}`} />
                      <span className={`text-sm font-bold ${colors.text}`}>{result.level}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0D3B2E] mb-2">Your Digital Maturity Score</h3>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <span className="text-5xl font-bold text-[#0D3B2E]">{result.score}</span>
                      <span className="text-xl text-[#5C6B64]">/ {result.maxScore}</span>
                    </div>
                    {/* Score Bar */}
                    <div className="max-w-sm mx-auto h-3 bg-[#F8F6F1] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#0D3B2E] to-[#F5A623] rounded-full transition-all duration-1000"
                        style={{ width: `${(result.score / result.maxScore) * 100}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-[#1A2E26] leading-relaxed mb-8">{result.description}</p>

                  {/* Recommendations */}
                  <div className="mb-8">
                    <h4 className="text-lg font-bold text-[#0D3B2E] mb-4">Recommendations</h4>
                    <div className="space-y-3">
                      {result.recommendations.map((rec, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 bg-[#F8F6F1] rounded-lg">
                          <CheckCircle className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-[#1A2E26]">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div className="mb-8">
                    <h4 className="text-lg font-bold text-[#0D3B2E] mb-4">Recommended Next Steps</h4>
                    <div className="space-y-3">
                      {result.nextSteps.map((step, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-[#0D3B2E]/[0.03] rounded-lg">
                          <div className="w-6 h-6 rounded-full bg-[#0D3B2E] flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-white">{i + 1}</span>
                          </div>
                          <span className="text-sm text-[#1A2E26]">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-[#DDD8CE]">
                    <Link
                      href="/book-consultation"
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300"
                    >
                      Book Free Consultation
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#DDD8CE] text-[#0D3B2E] font-medium rounded-lg hover:bg-[#F8F6F1] transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Retake Assessment
                    </button>
                  </div>
                </div>
              ) : (
                /* Question View */
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium text-[#5C6B64]">
                      Question {currentQuestion + 1} of {maturityQuestions.length}
                    </span>
                    <span className="text-xs text-[#5C6B64] bg-[#F8F6F1] px-3 py-1 rounded-full">
                      {question.category}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0D3B2E] mb-8">
                    {question.question}
                  </h3>

                  <div className="space-y-3">
                    {question.options.map((option) => {
                      const isSelected = answers[question.id] === option.score;
                      return (
                        <button
                          key={option.score}
                          onClick={() => handleAnswer(question.id, option.score)}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                            isSelected
                              ? 'border-[#F5A623] bg-[#F5A623]/5'
                              : 'border-[#DDD8CE] hover:border-[#F5A623]/30 hover:bg-[#F8F6F1]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              isSelected ? 'border-[#F5A623] bg-[#F5A623]' : 'border-[#9CA3AF]'
                            }`}>
                              {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                            </div>
                            <span className={`text-sm font-medium ${
                              isSelected ? 'text-[#0D3B2E]' : 'text-[#1A2E26]'
                            }`}>
                              {option.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#DDD8CE]">
                    <button
                      onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                      disabled={currentQuestion === 0}
                      className="text-sm text-[#5C6B64] hover:text-[#0D3B2E] transition-colors disabled:opacity-30"
                    >
                      ← Previous
                    </button>
                    <div className="flex gap-1.5">
                      {maturityQuestions.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            i === currentQuestion ? 'bg-[#F5A623]' : i < currentQuestion ? 'bg-[#0D3B2E]' : 'bg-[#DDD8CE]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-[#5C6B64]">
                      {Object.keys(answers).length} / {maturityQuestions.length} answered
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
