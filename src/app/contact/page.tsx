'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import { AnimatedSection, SectionLabel } from '@/components/jabady/AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { siteConfig, faqs, serviceCategories } from '@/data/content';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Loader2,
  Building2,
  User,
  Globe,
  Briefcase,
} from 'lucide-react';
import Turnstile from '@/components/jabady/Turnstile';

// ── Form state type ──
interface ContactForm {
  name: string;
  email: string;
  company: string;
  phone: string;
  service_interest: string;
  budget_range: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const budgetOptions = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
  'Not sure yet',
];

const contactFaqs = faqs.filter(
  (f) => f.category === 'general' || f.category === 'support'
).slice(0, 4);

export default function ContactPage() {
  // Pre-fill from localStorage if user already filled the consultation wizard
  const [form, setForm] = useState<ContactForm>(() => {
    if (typeof window === 'undefined') {
      return { name: '', email: '', company: '', phone: '', service_interest: '', budget_range: '', message: '' };
    }
    try {
      const stored = localStorage.getItem('jabady:wizard-data');
      if (stored) {
        const data = JSON.parse(stored);
        return {
          name: data.name || '',
          email: data.email || '',
          company: data.company || '',
          phone: data.phone || '',
          service_interest: data.industry || '',
          budget_range: data.budget || '',
          message: '',
        };
      }
    } catch {
      // localStorage may be unavailable
    }
    return { name: '', email: '', company: '', phone: '', service_interest: '', budget_range: '', message: '' };
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  // Turnstile bot-protection token (empty if Turnstile is not configured)
  const [turnstileToken, setTurnstileToken] = useState('');

  // ── Validation ──
  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit handler ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          // Include the Turnstile token. If Turnstile is not configured,
          // this is an empty string and the API skips verification.
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
        toast.success('Message sent!', {
          description: "We'll be in touch within 24 hours.",
        });
      } else {
        setSubmitError(data.error || 'Something went wrong. Please try again.');
        toast.error('Submission failed', {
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

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof FormErrors];
        return next;
      });
    }
  };

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen flex flex-col">
        {/* ── Hero ── */}
        <PageHero
          label="Contact"
          title="Let's Build **Something Great**"
          subtitle="Have a project in mind or just want to explore possibilities? We'd love to hear from you. Reach out and let's start the conversation."
        />

        {/* ── Breadcrumbs ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs items={[{ label: 'Contact', href: '/contact' }]} />
        </div>

        {/* ── Contact Form + Sidebar ── */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
              {/* ── Form Column ── */}
              <div className="lg:col-span-2">
                <AnimatedSection variant="fadeUp">
                  <SectionLabel>Send Us a Message</SectionLabel>
                  <h2 className="text-3xl font-bold text-[#0D3B2E] mb-2">
                    Tell Us About Your Project
                  </h2>
                  <p className="text-[#5C6B64] mb-8 max-w-xl">
                    Fill out the form below and our team will get back to you within 24 hours with a
                    personalized response.
                  </p>
                </AnimatedSection>

                {/* ── Success State ── */}
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="rounded-2xl border border-[#F5A623]/20 bg-[#F5A623]/5 p-8 lg:p-12 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-8 h-8 text-[#F5A623]" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0D3B2E] mb-3">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-[#5C6B64] mb-6 max-w-md mx-auto">
                        Thank you for reaching out. Our team will review your message and respond
                        within 24 hours.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              name: '',
                              email: '',
                              company: '',
                              phone: '',
                              service_interest: '',
                              budget_range: '',
                              message: '',
                            });
                          }}
                          className="px-6 py-3 border border-[#0D3B2E]/20 text-[#0D3B2E] font-semibold rounded-lg hover:bg-[#F8F6F1] transition-colors"
                        >
                          Send Another Message
                        </button>
                        <Link
                          href="/"
                          className="px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-colors text-center"
                        >
                          Back to Home
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      noValidate
                    >
                      {/* Row 1: Name + Email */}
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <input
                              id="contact-name"
                              type="text"
                              autoComplete="name"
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
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <input
                              id="contact-email"
                              type="email"
                              autoComplete="email"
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

                      {/* Row 2: Company + Phone */}
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-company"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Company
                          </label>
                          <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <input
                              id="contact-company"
                              type="text"
                              autoComplete="organization"
                              value={form.company}
                              onChange={(e) => updateField('company', e.target.value)}
                              placeholder="Acme Inc."
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <input
                              id="contact-phone"
                              type="tel"
                              autoComplete="tel"
                              value={form.phone}
                              onChange={(e) => updateField('phone', e.target.value)}
                              placeholder="+1 (234) 567-890"
                              className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 3: Service Interest + Budget */}
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="contact-service"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Service Interest
                          </label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <select
                              id="contact-service"
                              value={form.service_interest}
                              onChange={(e) => updateField('service_interest', e.target.value)}
                              className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none"
                            >
                              <option value="">Select a service</option>
                              {serviceCategories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                  {cat.title}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                          </div>
                        </div>
                        <div>
                          <label
                            htmlFor="contact-budget"
                            className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                          >
                            Budget Range
                          </label>
                          <div className="relative">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                            <select
                              id="contact-budget"
                              value={form.budget_range}
                              onChange={(e) => updateField('budget_range', e.target.value)}
                              className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#DDD8CE] bg-white text-[#0D3B2E] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all appearance-none"
                            >
                              <option value="">Select budget range</option>
                              {budgetOptions.map((b) => (
                                <option key={b} value={b}>
                                  {b}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-[#0D3B2E] mb-2"
                        >
                          Your Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          placeholder="Tell us about your project, challenges, and goals..."
                          className={`w-full px-4 py-3 rounded-lg border bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all resize-none ${
                            errors.message ? 'border-red-400' : 'border-[#DDD8CE]'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Error banner */}
                      {submitError && (
                        <div className="flex items-center gap-2 p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          {submitError}
                        </div>
                      )}

                      {/* Cloudflare Turnstile — invisible bot protection.
                          Renders nothing if NEXT_PUBLIC_TURNSTILE_SITE_KEY is unset. */}
                      <Turnstile onVerify={setTurnstileToken} />

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            Send Message
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* ── Sidebar Column ── */}
              <div className="lg:col-span-1">
                <AnimatedSection variant="fadeRight" delay={0.2}>
                  <div className="sticky top-28 space-y-6">
                    {/* Quick Contact Card */}
                    <div className="rounded-2xl border border-[#DDD8CE] bg-[#F8F6F1]/50 p-6 space-y-5">
                      <h3 className="text-lg font-bold text-[#0D3B2E]">Quick Contact</h3>

                      {/* Email */}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="flex items-start gap-3 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#0D3B2E]/[0.04] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F5A623]/10 transition-colors">
                          <Mail className="w-4 h-4 text-[#F5A623]" />
                        </div>
                        <div>
                          <p className="text-xs text-[#5C6B64] mb-0.5">Email</p>
                          <p className="text-sm font-semibold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                            {siteConfig.email}
                          </p>
                        </div>
                      </a>

                      {/* Phone */}
                      <a
                        href={siteConfig.phoneHref}
                        className="flex items-start gap-3 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#0D3B2E]/[0.04] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F5A623]/10 transition-colors">
                          <Phone className="w-4 h-4 text-[#F5A623]" />
                        </div>
                        <div>
                          <p className="text-xs text-[#5C6B64] mb-0.5">Phone</p>
                          <p className="text-sm font-semibold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                            {siteConfig.phone}
                          </p>
                        </div>
                      </a>

                      {/* WhatsApp */}
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#F5A623]/20 transition-colors">
                          <MessageCircle className="w-4 h-4 text-[#F5A623]" />
                        </div>
                        <div>
                          <p className="text-xs text-[#5C6B64] mb-0.5">WhatsApp</p>
                          <p className="text-sm font-semibold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                            {siteConfig.whatsappLabel}
                          </p>
                        </div>
                      </a>

                      {/* Address */}
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#0D3B2E]/[0.04] flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-[#F5A623]" />
                        </div>
                        <div>
                          <p className="text-xs text-[#5C6B64] mb-0.5">Office</p>
                          <p className="text-sm font-semibold text-[#0D3B2E]">
                            {siteConfig.address}
                          </p>
                        </div>
                      </div>

                      {/* Response time badge */}
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20">
                        <Clock className="w-4 h-4 text-[#F5A623]" />
                        <span className="text-sm font-medium text-[#F5A623]">
                          We respond within 24 hours
                        </span>
                      </div>
                    </div>

                    {/* Social Links Card */}
                    <div className="rounded-2xl border border-[#DDD8CE] bg-white p-6">
                      <h3 className="text-lg font-bold text-[#0D3B2E] mb-4">Follow Us</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
                          { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
                          { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
                          { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
                        ].map((social) => {
                          const Icon = social.icon;
                          return (
                            <a
                              key={social.label}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-[#DDD8CE] text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/20 hover:bg-[#F5A623]/5 transition-all duration-300"
                            >
                              <Icon className="w-4 h-4" />
                              <span className="text-xs font-medium">{social.label}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    {/* Book Consultation CTA */}
                    <div className="rounded-2xl bg-[#0D3B2E] p-6 text-white">
                      <h3 className="text-lg font-bold mb-2">Prefer a Live Conversation?</h3>
                      <p className="text-sm text-white/60 mb-4">
                        Book a free 30-minute consultation with our team to discuss your project
                        directly.
                      </p>
                      <Link
                        href="/book-consultation"
                        className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#F5A623] text-white font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all duration-300"
                      >
                        Book Free Consultation
                      </Link>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ Section ── */}
        <section className="py-16 lg:py-24 bg-[#F8F6F1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="text-3xl font-bold text-[#0D3B2E] mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-[#5C6B64] mb-10 max-w-xl">
                Quick answers to common questions about working with us.
              </p>
            </AnimatedSection>

            <div className="max-w-3xl space-y-3">
              {contactFaqs.map((faq, i) => (
                <AnimatedSection key={i} variant="fadeUp" delay={i * 0.1}>
                  <div className="rounded-xl border border-[#DDD8CE] bg-white overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[#0D3B2E] font-semibold text-sm sm:text-base">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: openFaq === i ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown className="w-4 h-4 text-[#5C6B64]" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 text-sm text-[#5C6B64] leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── Office / Location Section ── */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp">
              <SectionLabel>Our Location</SectionLabel>
              <h2 className="text-3xl font-bold text-[#0D3B2E] mb-2">Visit Our Office</h2>
              <p className="text-[#5C6B64] mb-10 max-w-xl">
                While we serve clients globally, you&apos;re always welcome to visit us in Nairobi.
              </p>
            </AnimatedSection>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Map Placeholder */}
              <AnimatedSection variant="fadeLeft">
                <div className="rounded-2xl overflow-hidden border border-[#DDD8CE] bg-[#F8F6F1] aspect-[4/3] lg:aspect-auto lg:min-h-[400px] relative">
                  <div className="absolute inset-0 grid-pattern-dense" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 rounded-full bg-[#F5A623]/10 flex items-center justify-center mb-4">
                      <MapPin className="w-7 h-7 text-[#F5A623]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0D3B2E] mb-1">
                      Jabady Consulting
                    </h3>
                    <p className="text-sm text-[#5C6B64] mb-4 max-w-xs">
                      Nairobi, Kenya — Serving clients globally
                    </p>
                    <a
                      href="https://maps.google.com/?q=Nairobi,+Kenya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-colors"
                    >
                      <MapPin className="w-4 h-4" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </AnimatedSection>

              {/* Office Info */}
              <AnimatedSection variant="fadeRight" delay={0.15}>
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#DDD8CE] p-6">
                    <h3 className="text-lg font-bold text-[#0D3B2E] mb-4">Office Details</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-[#0D3B2E]">Address</p>
                          <p className="text-sm text-[#5C6B64]">{siteConfig.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-[#0D3B2E]">Working Hours</p>
                          <p className="text-sm text-[#5C6B64]">
                            Mon – Fri: 8:00 AM – 6:00 PM (EAT)
                          </p>
                          <p className="text-sm text-[#5C6B64]">
                            Sat: 9:00 AM – 1:00 PM (EAT)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Globe className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-[#0D3B2E]">Remote Friendly</p>
                          <p className="text-sm text-[#5C6B64]">
                            We work with clients across Africa, Europe, North America, and the
                            Middle East via modern collaboration tools.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Countries served */}
                  <div className="rounded-2xl bg-[#0D3B2E] p-6">
                    <p className="text-sm text-white/60 mb-3">Trusted by businesses in</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-[#F5A623]">
                        {siteConfig.stats.countriesServed}
                      </span>
                      <span className="text-sm text-white/60">countries</span>
                    </div>
                    <p className="text-sm text-white/40 mt-2">
                      {siteConfig.stats.businessesServed}+ businesses served globally
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
