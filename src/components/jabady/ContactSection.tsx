'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Mail, Phone, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section ref={ref} id="contact" className="section-reveal py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            Start Your Transformation
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Ready to automate, optimize, and scale? Reach out and our team will respond within 24 hours with a tailored approach for your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Full Name</label>
                  <Input
                    placeholder="John Smith"
                    className="h-11 border-gray-200 focus:border-[#00B8FF] focus:ring-[#00B8FF]/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@company.com"
                    className="h-11 border-gray-200 focus:border-[#00B8FF] focus:ring-[#00B8FF]/20"
                    required
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Company</label>
                  <Input
                    placeholder="Your Company"
                    className="h-11 border-gray-200 focus:border-[#00B8FF] focus:ring-[#00B8FF]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-1.5">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="h-11 border-gray-200 focus:border-[#00B8FF] focus:ring-[#00B8FF]/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#111827] mb-1.5">
                  How can we help?
                </label>
                <Textarea
                  placeholder="Tell us about your project, challenges, and goals..."
                  rows={4}
                  className="border-gray-200 focus:border-[#00B8FF] focus:ring-[#00B8FF]/20 resize-none"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 bg-[#0B1F3B] hover:bg-[#0B1F3B]/90 text-white font-semibold rounded-lg text-base"
              >
                {submitted ? 'Thank you! We\'ll be in touch soon.' : 'Book Free Consultation'}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-xl bg-[#F5F7FA] border border-gray-100">
              <h3 className="font-semibold text-[#111827] mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#111827] hover:text-[#00B8FF] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">WhatsApp</p>
                    <p className="text-xs text-[#6B7280]">Chat with us instantly</p>
                  </div>
                </a>
                <a
                  href="mailto:contact@jabady.com"
                  className="flex items-center gap-3 text-[#111827] hover:text-[#00B8FF] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email</p>
                    <p className="text-xs text-[#6B7280]">contact@jabady.com</p>
                  </div>
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-[#111827] hover:text-[#00B8FF] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Phone</p>
                    <p className="text-xs text-[#6B7280]">+1 (234) 567-890</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#0B1F3B] text-white">
              <h3 className="font-semibold mb-3">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                  { icon: Facebook, label: 'Facebook', href: '#' },
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: MessageSquare, label: 'WhatsApp', href: 'https://wa.me/1234567890' },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#00B8FF]/20 transition-colors"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4 text-white/70" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
