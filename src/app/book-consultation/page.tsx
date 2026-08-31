'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import CalendlyEmbed from '@/components/jabady/CalendlyEmbed';
import { AnimatedSection, SectionLabel } from '@/components/jabady/AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { siteConfig, testimonials } from '@/data/content';
import {
  User,
  Mail,
  Building2,
  Phone,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Users,
  Wrench,
  MessageSquare,
  Gauge,
  Target,
  Clock,
  DollarSign,
  Calendar,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Shield,
  Sparkles,
  ArrowRight,
  Star,
  Quote,
  Home,
} from 'lucide-react';

// ── Step definitions ──
const STEPS = [
  { id: 1, title: 'Business Info', desc: 'Tell us about yourself and your company' },
  { id: 2, title: 'Current State', desc: 'Help us understand where you are today' },
  { id: 3, title: 'Goals', desc: 'What outcomes are you looking for?' },
  { id: 4, title: 'Schedule', desc: 'Pick a time for your consultation' },
];

// ── Dropdown options ──
const industryOptions = [
  'E-Commerce',
  'Real Estate',
  'Healthcare',
  'Education',
  'Finance',
  'Logistics & Supply Chain',
  'Manufacturing',
  'Retail',
  'Hospitality',
  'NGOs & Non-Profits',
  'SaaS / Technology',
  'Other',
];

const teamSizeOptions = [
  '1-5 employees',
  '6-20 employees',
  '21-50 employees',
  '51-100 employees',
  '101-500 employees',
  '500+ employees',
];

const automationLevels = [
  { value: 1, label: '1 — Very Manual', desc: 'Most processes are done by hand' },
  { value: 2, label: '2 — Basic Tools', desc: 'Some tools, lots of manual work' },
  { value: 3, label: '3 — Moderate', desc: 'Mix of automated and manual' },
  { value: 4, label: '4 — Mostly Automated', desc: 'Most processes automated' },
  { value: 5, label: '5 — Advanced', desc: 'Highly automated, looking to optimize' },
];

const outcomeOptions = [
  'Reduce operational costs',
  'Automate repetitive workflows',
  'Improve data-driven decisions',
  'Scale operations efficiently',
  'Enhance customer experience',
  'Accelerate growth',
  'Streamline team collaboration',
  'Implement AI / ML solutions',
];

const timelineOptions = [
  'Immediately (within 2 weeks)',
  'Within 1 month',
  'Within 2-3 months',
  'Within 3-6 months',
  'Just exploring — no rush',
];

const budgetOptions = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
  'Not sure yet',
];

const timeOptions = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
];

// ── Form state ──
interface WizardForm {
  // Step 1
  name: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  // Step 2
  teamSize: string;
  currentTools: string;
  biggestChallenge: string;
  automationLevel: number;
  // Step 3
  desiredOutcomes: string[];
  timeline: string;
  budget: string;
  // Step 4
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

interface StepErrors {
  [key: string]: string;
}

const initialForm: WizardForm = {
  name: '',
  email: '',
  company: '',
  phone: '',
  industry: '',
  teamSize: '',
  currentTools: '',
  biggestChallenge: '',
  automationLevel: 0,
  desiredOutcomes: [],
  timeline: '',
  budget: '',
  preferredDate: '',
  preferredTime: '',
  additionalNotes: '',
};

// ── Animation variants ──
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function BookConsultationPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<WizardForm>(initialForm);
  const [errors, setErrors] = useState<StepErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // ── Field update helper ──
  const updateField = <K extends keyof WizardForm>(field: K, value: WizardForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // ── Outcome toggle ──
  const toggleOutcome = (outcome: string) => {
    const current = form.desiredOutcomes;
    if (current.includes(outcome)) {
      updateField(
        'desiredOutcomes',
        current.filter((o) => o !== outcome)
      );
    } else {
      updateField('desiredOutcomes', [...current, outcome]);
    }
  };

  // ── Step validation ──
  const validateStep = (step: number): boolean => {
    const newErrors: StepErrors = {};

    if (step === 0) {
      if (!form.name.trim()) newErrors.name = 'Name is required';
      if (!form.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        newErrors.email = 'Please enter a valid email';
      }
      if (!form.company.trim()) newErrors.company = 'Company is required';
    }

    if (step === 1) {
      if (!form.teamSize) newErrors.teamSize = 'Please select your team size';
      if (!form.biggestChallenge.trim())
        newErrors.biggestChallenge = 'Please describe your biggest challenge';
      if (!form.automationLevel) newErrors.automationLevel = 'Please select an automation level';
    }

    if (step === 2) {
      if (form.desiredOutcomes.length === 0)
        newErrors.desiredOutcomes = 'Please select at least one outcome';
      if (!form.timeline) newErrors.timeline = 'Please select a timeline';
      if (!form.budget) newErrors.budget = 'Please select a budget range';
    }

    if (step === 3) {
      if (!form.preferredDate.trim()) newErrors.preferredDate = 'Please enter a preferred date';
      if (!form.preferredTime) newErrors.preferredTime = 'Please select a preferred time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Navigation ──
  const goNext = () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < STEPS.length - 1) {
      setDirection(1);
      setCurrentStep((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((prev) => prev - 1);
    }
  };

  // ── Submit ──
  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          phone: form.phone,
          message: form.additionalNotes || form.biggestChallenge || 'Consultation request',
          // Send structured fields — API stores these in dedicated DB columns
          industry: form.industry || undefined,
          teamSize: form.teamSize || undefined,
          budget_range: form.budget || undefined,
          timeline: form.timeline || undefined,
          automationLevel: form.automationLevel || undefined,
          desiredOutcomes: form.desiredOutcomes.length > 0 ? form.desiredOutcomes : undefined,
          preferredDate: form.preferredDate || undefined,
          preferredTime: form.preferredTime || undefined,
          source: 'book-consultation-wizard',
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
        toast.success('Consultation booked!', {
          description: "We'll confirm your session within 24 hours.",
        });
      } else {
        setSubmitError(data.error || 'Something went wrong. Please try again.');
        toast.error('Booking failed', {
          description: data.error || 'Please try again.',
        });
      }
    } catch {
      setSubmitError('Network error. Please check your connection and try again.');
      toast.error('Network error', {
        description: 'Please check your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ── Picked testimonials (first 3) ──
  const pickedTestimonials = testimonials.slice(0, 3);

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen flex flex-col">
        {/* ── Hero (dark variant) ── */}
        <PageHero
          label="Book Consultation"
          title="Book Your **Free Consultation**"
          subtitle="Schedule a complimentary 30-minute session with our team. No obligation, no pressure — just expert insight tailored to your business."
          variant="dark"
        />

        {/* ── Breadcrumbs ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs items={[{ label: 'Book Consultation', href: '/book-consultation' }]} />
        </div>

        {/* ── Wizard + Trust Indicators ── */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                /* ════════════════════════════════════════
                   SUCCESS STATE
                   ════════════════════════════════════════ */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="max-w-2xl mx-auto text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-10 h-10 text-[#F5A623]" />
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-[#0D3B2E] mb-4">
                    Consultation Booked!
                  </h2>
                  <p className="text-lg text-[#5C6B64] mb-10 max-w-lg mx-auto">
                    Thank you, {form.name.split(' ')[0]}! We&apos;ve received your consultation
                    request and will confirm your session within 24 hours.
                  </p>

                  {/* What to expect next */}
                  <div className="text-left max-w-md mx-auto space-y-4 mb-10">
                    <h3 className="text-lg font-bold text-[#0D3B2E]">What to expect next</h3>
                    {[
                      {
                        step: '1',
                        title: 'Confirmation Email',
                        desc: 'You\'ll receive an email confirming your consultation date and time.',
                      },
                      {
                        step: '2',
                        title: 'Pre-Session Prep',
                        desc: 'We may send a brief questionnaire to make the session more productive.',
                      },
                      {
                        step: '3',
                        title: 'Your Session',
                        desc: 'Join the 30-minute video call with our expert. We\'ll discuss your challenges and outline next steps.',
                      },
                    ].map((item) => (
                      <div
                        key={item.step}
                        className="flex items-start gap-4 p-4 rounded-xl border border-[#DDD8CE] bg-[#F8F6F1]/50"
                      >
                        <div className="w-8 h-8 rounded-full bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-[#F5A623]">{item.step}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-[#0D3B2E] text-sm">{item.title}</p>
                          <p className="text-sm text-[#5C6B64]">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Calendar placeholder — replaced with live Calendly embed if configured */}
                  <div className="rounded-2xl border border-[#DDD8CE] bg-[#F8F6F1] p-8 mb-8">
                    <div className="flex flex-col items-center mb-6">
                      <Calendar className="w-10 h-10 text-[#F5A623] mb-3" />
                      <h4 className="text-lg font-bold text-[#0D3B2E] mb-1">
                        Pick a time that works for you
                      </h4>
                      <p className="text-sm text-[#5C6B64] mb-2 max-w-sm text-center">
                        Self-serve booking below, or wait for our team to email you at{' '}
                        <strong>{form.email}</strong> within 24 hours.
                      </p>
                    </div>
                    <CalendlyEmbed
                      url={process.env.NEXT_PUBLIC_CALENDLY_URL || ''}
                      name={form.name}
                      email={form.email}
                      notes={`Industry: ${form.industry || 'N/A'} | Team: ${form.teamSize || 'N/A'} | Budget: ${form.budget || 'N/A'} | Timeline: ${form.timeline || 'N/A'}`}
                      height={560}
                    />
                  </div>

                  <Link
                    href="/"
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all"
                  >
                    <Home className="w-4 h-4" />
                    Back to Home
                  </Link>
                </motion.div>
              ) : (
                /* ════════════════════════════════════════
                   WIZARD + TRUST INDICATORS
                   ════════════════════════════════════════ */
                <motion.div
                  key="wizard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid lg:grid-cols-3 gap-12 lg:gap-16"
                >
                  {/* ── Wizard Column ── */}
                  <div className="lg:col-span-2">
                    {/* Progress bar */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-3">
                        {STEPS.map((step, i) => (
                          <div key={step.id} className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                                i < currentStep
                                  ? 'bg-[#F5A623] text-white'
                                  : i === currentStep
                                  ? 'bg-[#0D3B2E] text-white'
                                  : 'bg-[#F8F6F1] text-[#9CA3AF]'
                              }`}
                            >
                              {i < currentStep ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                step.id
                              )}
                            </div>
                            <span
                              className={`hidden sm:inline text-xs font-semibold transition-colors ${
                                i <= currentStep ? 'text-[#0D3B2E]' : 'text-[#9CA3AF]'
                              }`}
                            >
                              {step.title}
                            </span>
                            {i < STEPS.length - 1 && (
                              <div
                                className={`hidden sm:block w-8 h-0.5 rounded transition-colors ${
                                  i < currentStep ? 'bg-[#F5A623]' : 'bg-[#DDD8CE]'
                                }`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                      {/* Mobile progress text */}
                      <p className="sm:hidden text-xs text-[#5C6B64]">
                        Step {currentStep + 1} of {STEPS.length}: {STEPS[currentStep].title}
                      </p>
                      {/* Progress bar */}
                      <div className="w-full h-1.5 bg-[#F8F6F1] rounded-full overflow-hidden mt-3">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#0D3B2E] to-[#F5A623] rounded-full"
                          initial={false}
                          animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                        />
                      </div>
                    </div>

                    {/* Step content */}
                    <div className="relative overflow-hidden">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                          key={currentStep}
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
                        >
                          {/* ────── STEP 1: Business Info ────── */}
                          {currentStep === 0 && (
                            <div className="space-y-6">
                              <div>
                                <h2 className="text-2xl font-bold text-[#0D3B2E] mb-1">
                                  {STEPS[0].title}
                                </h2>
                                <p className="text-[#5C6B64]">{STEPS[0].desc}</p>
                              </div>

                              <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <input
                                      type="text"
                                      value={form.name}
                                      onChange={(e) => updateField('name', e.target.value)}
                                      placeholder="John Doe"
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all ${
                                        errors.name ? 'border-red-400' : 'border-[#DDD8CE]'
                                      }`}
                                    />
                                  </div>
                                  {errors.name && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.name}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Email Address <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <input
                                      type="email"
                                      value={form.email}
                                      onChange={(e) => updateField('email', e.target.value)}
                                      placeholder="john@company.com"
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all ${
                                        errors.email ? 'border-red-400' : 'border-[#DDD8CE]'
                                      }`}
                                    />
                                  </div>
                                  {errors.email && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.email}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Company <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <input
                                      type="text"
                                      value={form.company}
                                      onChange={(e) => updateField('company', e.target.value)}
                                      placeholder="Acme Inc."
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all ${
                                        errors.company ? 'border-red-400' : 'border-[#DDD8CE]'
                                      }`}
                                    />
                                  </div>
                                  {errors.company && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.company}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Phone Number
                                  </label>
                                  <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <input
                                      type="tel"
                                      value={form.phone}
                                      onChange={(e) => updateField('phone', e.target.value)}
                                      placeholder="+1 (234) 567-890"
                                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                                    />
                                  </div>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Industry
                                </label>
                                <div className="relative">
                                  <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                  <select
                                    value={form.industry}
                                    onChange={(e) => updateField('industry', e.target.value)}
                                    className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none"
                                  >
                                    <option value="">Select your industry</option>
                                    {industryOptions.map((ind) => (
                                      <option key={ind} value={ind}>
                                        {ind}
                                      </option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* ────── STEP 2: Current State ────── */}
                          {currentStep === 1 && (
                            <div className="space-y-6">
                              <div>
                                <h2 className="text-2xl font-bold text-[#0D3B2E] mb-1">
                                  {STEPS[1].title}
                                </h2>
                                <p className="text-[#5C6B64]">{STEPS[1].desc}</p>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Team Size <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                  <select
                                    value={form.teamSize}
                                    onChange={(e) => updateField('teamSize', e.target.value)}
                                    className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none ${
                                      errors.teamSize ? 'border-red-400' : 'border-[#DDD8CE]'
                                    }`}
                                  >
                                    <option value="">Select team size</option>
                                    {teamSizeOptions.map((s) => (
                                      <option key={s} value={s}>
                                        {s}
                                      </option>
                                    ))}
                                  </select>
                                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                                </div>
                                {errors.teamSize && (
                                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    {errors.teamSize}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Current Tools & Systems
                                </label>
                                <div className="relative">
                                  <Wrench className="absolute left-3 top-3 w-4 h-4 text-[#9CA3AF]" />
                                  <input
                                    type="text"
                                    value={form.currentTools}
                                    onChange={(e) => updateField('currentTools', e.target.value)}
                                    placeholder="e.g., Salesforce, HubSpot, Google Workspace, custom ERP..."
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Biggest Challenge <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#9CA3AF]" />
                                  <textarea
                                    rows={4}
                                    value={form.biggestChallenge}
                                    onChange={(e) =>
                                      updateField('biggestChallenge', e.target.value)
                                    }
                                    placeholder="What's the single biggest challenge your business faces right now?"
                                    className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all resize-none ${
                                      errors.biggestChallenge
                                        ? 'border-red-400'
                                        : 'border-[#DDD8CE]'
                                    }`}
                                  />
                                </div>
                                {errors.biggestChallenge && (
                                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    {errors.biggestChallenge}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Automation Level <span className="text-red-500">*</span>
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                                  {automationLevels.map((level) => (
                                    <button
                                      key={level.value}
                                      type="button"
                                      onClick={() => updateField('automationLevel', level.value)}
                                      className={`p-3 rounded-lg border text-center transition-all duration-200 ${
                                        form.automationLevel === level.value
                                          ? 'border-[#F5A623] bg-[#F5A623]/5 text-[#0D3B2E]'
                                          : 'border-[#DDD8CE] bg-white text-[#5C6B64] hover:border-[#9CA3AF] hover:bg-[#F8F6F1]/50'
                                      }`}
                                    >
                                      <span className="text-lg font-bold block">
                                        {level.value}
                                      </span>
                                      <span className="text-[10px] leading-tight block mt-1">
                                        {level.desc}
                                      </span>
                                    </button>
                                  ))}
                                </div>
                                {errors.automationLevel && (
                                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    {errors.automationLevel}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {/* ────── STEP 3: Goals ────── */}
                          {currentStep === 2 && (
                            <div className="space-y-6">
                              <div>
                                <h2 className="text-2xl font-bold text-[#0D3B2E] mb-1">
                                  {STEPS[2].title}
                                </h2>
                                <p className="text-[#5C6B64]">{STEPS[2].desc}</p>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-3">
                                  Desired Outcomes <span className="text-red-500">*</span>{' '}
                                  <span className="text-[#9CA3AF] font-normal">
                                    (select all that apply)
                                  </span>
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {outcomeOptions.map((outcome) => {
                                    const isSelected = form.desiredOutcomes.includes(outcome);
                                    return (
                                      <button
                                        key={outcome}
                                        type="button"
                                        onClick={() => toggleOutcome(outcome)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all duration-200 ${
                                          isSelected
                                            ? 'border-[#F5A623] bg-[#F5A623]/5 text-[#0D3B2E]'
                                            : 'border-[#DDD8CE] bg-white text-[#5C6B64] hover:border-[#9CA3AF] hover:bg-[#F8F6F1]/50'
                                        }`}
                                      >
                                        <div
                                          className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                            isSelected
                                              ? 'border-[#F5A623] bg-[#F5A623]'
                                              : 'border-[#9CA3AF]'
                                          }`}
                                        >
                                          {isSelected && (
                                            <CheckCircle2 className="w-3 h-3 text-white" />
                                          )}
                                        </div>
                                        <span className="text-sm font-medium">{outcome}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                                {errors.desiredOutcomes && (
                                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                    <AlertCircle className="w-3.5 h-3.5" />
                                    {errors.desiredOutcomes}
                                  </p>
                                )}
                              </div>

                              <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Timeline <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <select
                                      value={form.timeline}
                                      onChange={(e) => updateField('timeline', e.target.value)}
                                      className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none ${
                                        errors.timeline ? 'border-red-400' : 'border-[#DDD8CE]'
                                      }`}
                                    >
                                      <option value="">Select timeline</option>
                                      {timelineOptions.map((t) => (
                                        <option key={t} value={t}>
                                          {t}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                                  </div>
                                  {errors.timeline && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.timeline}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Budget Range <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <select
                                      value={form.budget}
                                      onChange={(e) => updateField('budget', e.target.value)}
                                      className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none ${
                                        errors.budget ? 'border-red-400' : 'border-[#DDD8CE]'
                                      }`}
                                    >
                                      <option value="">Select budget</option>
                                      {budgetOptions.map((b) => (
                                        <option key={b} value={b}>
                                          {b}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                                  </div>
                                  {errors.budget && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.budget}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* ────── STEP 4: Schedule ────── */}
                          {currentStep === 3 && (
                            <div className="space-y-6">
                              <div>
                                <h2 className="text-2xl font-bold text-[#0D3B2E] mb-1">
                                  {STEPS[3].title}
                                </h2>
                                <p className="text-[#5C6B64]">{STEPS[3].desc}</p>
                              </div>

                              <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Preferred Date <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <input
                                      type="date"
                                      value={form.preferredDate}
                                      onChange={(e) =>
                                        updateField('preferredDate', e.target.value)
                                      }
                                      min={new Date().toISOString().split('T')[0]}
                                      className={`w-full pl-10 pr-4 py-3 rounded-lg border bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all ${
                                        errors.preferredDate
                                          ? 'border-red-400'
                                          : 'border-[#DDD8CE]'
                                      }`}
                                    />
                                  </div>
                                  {errors.preferredDate && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.preferredDate}
                                    </p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                    Preferred Time <span className="text-red-500">*</span>
                                  </label>
                                  <div className="relative">
                                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                                    <select
                                      value={form.preferredTime}
                                      onChange={(e) =>
                                        updateField('preferredTime', e.target.value)
                                      }
                                      className={`w-full pl-10 pr-10 py-3 rounded-lg border bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none ${
                                        errors.preferredTime
                                          ? 'border-red-400'
                                          : 'border-[#DDD8CE]'
                                      }`}
                                    >
                                      <option value="">Select time slot</option>
                                      {timeOptions.map((t) => (
                                        <option key={t} value={t}>
                                          {t}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                                  </div>
                                  {errors.preferredTime && (
                                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                                      <AlertCircle className="w-3.5 h-3.5" />
                                      {errors.preferredTime}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-[#0D3B2E] mb-2">
                                  Additional Notes
                                </label>
                                <div className="relative">
                                  <FileText className="absolute left-3 top-3 w-4 h-4 text-[#9CA3AF]" />
                                  <textarea
                                    rows={4}
                                    value={form.additionalNotes}
                                    onChange={(e) =>
                                      updateField('additionalNotes', e.target.value)
                                    }
                                    placeholder="Anything else you'd like us to know before the session?"
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all resize-none"
                                  />
                                </div>
                              </div>

                              {/* Error banner */}
                              {submitError && (
                                <div className="flex items-center gap-2 p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm">
                                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                  {submitError}
                                </div>
                              )}
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* ── Navigation Buttons ── */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#DDD8CE]">
                      <button
                        type="button"
                        onClick={goBack}
                        disabled={currentStep === 0}
                        className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition-all ${
                          currentStep === 0
                            ? 'opacity-0 pointer-events-none'
                            : 'text-[#0D3B2E] border border-[#DDD8CE] hover:bg-[#F8F6F1]'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Back
                      </button>

                      {currentStep < STEPS.length - 1 ? (
                        <button
                          type="button"
                          onClick={goNext}
                          className="group inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all shadow-sm hover:shadow-md"
                        >
                          Next
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSubmit}
                          disabled={submitting}
                          className="group inline-flex items-center gap-2 px-8 py-3 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" />
                              Book My Consultation
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ── Trust Indicators Column ── */}
                  <div className="lg:col-span-1">
                    <div className="sticky top-28 space-y-6">
                      {/* Badges */}
                      <div className="space-y-3">
                        {[
                          {
                            icon: Shield,
                            label: '100% Free, No Obligation',
                            color: 'text-[#F5A623]',
                            bg: 'bg-[#F5A623]/10',
                          },
                          {
                            icon: Clock,
                            label: '30-Minute Session',
                            color: 'text-[#F5A623]',
                            bg: 'bg-[#F5A623]/5',
                          },
                          {
                            icon: MessageSquare,
                            label: 'Response Within 24 Hours',
                            color: 'text-[#F5A623]',
                            bg: 'bg-[#F5A623]/10',
                          },
                        ].map((badge) => {
                          const Icon = badge.icon;
                          return (
                            <div
                              key={badge.label}
                              className="flex items-center gap-3 p-4 rounded-xl border border-[#DDD8CE] bg-white"
                            >
                              <div
                                className={`w-10 h-10 rounded-lg ${badge.bg} flex items-center justify-center flex-shrink-0`}
                              >
                                <Icon className={`w-5 h-5 ${badge.color}`} />
                              </div>
                              <span className="text-sm font-semibold text-[#0D3B2E]">
                                {badge.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Testimonials */}
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#5C6B64] mb-4">
                          What Clients Say
                        </h3>
                        <div className="space-y-4">
                          {pickedTestimonials.map((t, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-[#DDD8CE] bg-[#F8F6F1]/50 p-5"
                            >
                              <Quote className="w-5 h-5 text-[#F5A623]/30 mb-2" />
                              <p className="text-sm text-[#0D3B2E] leading-relaxed mb-3 line-clamp-3">
                                &ldquo;{t.quote}&rdquo;
                              </p>
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[#0D3B2E] flex items-center justify-center flex-shrink-0">
                                  <span className="text-xs font-bold text-white">
                                    {t.name
                                      .split(' ')
                                      .map((n) => n[0])
                                      .join('')}
                                  </span>
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-[#0D3B2E]">
                                    {t.name}
                                  </p>
                                  <p className="text-[10px] text-[#5C6B64]">
                                    {t.title}, {t.company || t.industry}
                                  </p>
                                </div>
                                <div className="ml-auto flex gap-0.5">
                                  {Array.from({ length: t.rating }).map((_, si) => (
                                    <Star
                                      key={si}
                                      className="w-3 h-3 text-[#F5A623] fill-[#F5A623]"
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Contact link */}
                      <div className="rounded-xl bg-[#0D3B2E] p-5 text-white">
                        <p className="text-sm text-white/60 mb-2">Prefer to talk now?</p>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="inline-flex items-center gap-2 text-[#F5A623] font-semibold text-sm hover:text-[#F5A623]/80 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          {siteConfig.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
