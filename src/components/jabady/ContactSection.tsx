'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Mail, Phone, Linkedin, Facebook, Instagram, Check, Send, AlertCircle, ArrowRight } from 'lucide-react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { siteConfig } from '@/data/content';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', phone: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong.');
        return;
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative overflow-hidden" aria-labelledby="contact-heading">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-x-1/3 translate-y-1/3" style={{ background: "radial-gradient(circle, rgba(245,166,35,0.03) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Contact Us</SectionLabel>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            Start Your Transformation
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Ready to automate, optimize, and scale? Reach out and our team will respond within 24 hours with a tailored approach for your business.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <AnimatedSection variant="fadeRight" delay={0.1} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#1A2E26] mb-2">Full Name <span className="text-red-500">*</span></label>
                  <Input
                    id="contact-name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 rounded-xl bg-[#F8F6F1]/50"
                    required
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#1A2E26] mb-2">Email Address <span className="text-red-500">*</span></label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 rounded-xl bg-[#F8F6F1]/50"
                    required
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-company" className="block text-sm font-medium text-[#1A2E26] mb-2">Company</label>
                  <Input
                    id="contact-company"
                    placeholder="Your Company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 rounded-xl bg-[#F8F6F1]/50"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1A2E26] mb-2">Phone</label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 rounded-xl bg-[#F8F6F1]/50"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#1A2E26] mb-2">
                  How can we help? <span className="text-red-500">*</span>
                </label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your project, challenges, and goals..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 resize-none rounded-xl bg-[#F8F6F1]/50"
                  required
                  aria-required="true"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="flex items-center gap-2 text-red-600 text-sm" role="alert">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-13 py-4 bg-[#0D3B2E] hover:bg-[#0D3B2E]/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-base shadow-lg shadow-[#0D3B2E]/10 hover:shadow-[#0D3B2E]/20 transition-all duration-300"
              >
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.span
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Thank you! We&apos;ll be in touch soon.
                    </motion.span>
                  ) : (
                    <motion.span
                      key="default"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      {loading ? 'Sending...' : 'Book Free Consultation'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </form>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection variant="fadeLeft" delay={0.2} className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-[#F8F6F1] border border-gray-100/80">
              <h3 className="font-semibold text-[#1A2E26] mb-5">Quick Contact</h3>
              <div className="space-y-5">
                {[
                  { icon: MessageSquare, label: 'WhatsApp', sublabel: 'Chat with us instantly', href: siteConfig.whatsapp, bg: 'bg-green-50', color: 'text-green-600' },
                  { icon: Mail, label: 'Email', sublabel: siteConfig.email, href: `mailto:${siteConfig.email}`, bg: 'bg-blue-50', color: 'text-blue-600' },
                  { icon: Phone, label: 'Phone', sublabel: siteConfig.phone, href: siteConfig.phoneHref, bg: 'bg-purple-50', color: 'text-purple-600' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={i}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 text-[#1A2E26] hover:text-[#F5A623] transition-colors group"
                    >
                      <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center transition-colors`}>
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{item.label}</p>
                        <p className="text-xs text-[#5C6B64]">{item.sublabel}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0D3B2E] text-white overflow-hidden relative noise-overlay">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5A623]/5 rounded-full blur-3xl" />
              <h3 className="font-semibold mb-4 relative">Follow Us</h3>
              <div className="flex gap-2.5 relative">
                {[
                  { icon: Linkedin, label: 'LinkedIn', href: siteConfig.social.linkedin },
                  { icon: Facebook, label: 'Facebook', href: siteConfig.social.facebook },
                  { icon: Instagram, label: 'Instagram', href: siteConfig.social.instagram },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center hover:bg-[#F5A623]/20 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4 text-white/60" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Response time badge */}
            <div className="flex items-center gap-3 p-4 rounded-2xl border border-green-100 bg-green-50/50" role="status">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-sm text-green-800 font-medium">
                Average response time: under 24 hours
              </p>
            </div>

            {/* Book Consultation CTA */}
            <a
              href="/book-consultation"
              className="group flex items-center justify-center gap-2 w-full p-4 rounded-2xl bg-[#F5A623] text-white font-semibold hover:bg-[#F5A623]/90 transition-all duration-300"
            >
              Book a Free 30-Min Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
