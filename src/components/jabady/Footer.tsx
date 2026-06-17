'use client';

import { Linkedin, Facebook, Instagram, MessageSquare, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  services: [
    'AI & Intelligent Systems',
    'Machine Learning',
    'Generative AI & LLMs',
    'Data Engineering',
    'Business Intelligence',
    'Software Engineering',
  ],
  solutions: [
    'Automation Workflows',
    'CRM & Sales Systems',
    'Marketing Automation',
    'Cloud & DevOps',
    'HR & Finance Digitization',
    'Industry Solutions',
  ],
  company: [
    'About Us',
    'Our Process',
    'Case Studies',
    'Careers',
    'Contact',
    'Blog',
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3B] relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#00B8FF]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="text-[#00B8FF] font-bold text-lg">J</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white tracking-tight leading-none">Jabady</span>
                <span className="text-[8px] font-medium text-white/30 tracking-[0.15em] uppercase leading-none mt-0.5">Consulting</span>
              </div>
            </div>
            <p className="text-sm text-white/35 leading-relaxed mb-6 max-w-xs">
              AI, Automation & Digital Transformation Consulting. Turning operations into intelligent systems that scale.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: MessageSquare, href: 'https://wa.me/1234567890', label: 'WhatsApp' },
              ].map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center hover:bg-[#00B8FF]/20 transition-all duration-300 hover:-translate-y-0.5"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4 text-white/40" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-5">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, i) => (
                <li key={i}>
                  <a href="#services" className="text-sm text-white/35 hover:text-[#00B8FF] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-5">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link, i) => (
                <li key={i}>
                  <a href="#automation" className="text-sm text-white/35 hover:text-[#00B8FF] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <a href="#process" className="text-sm text-white/35 hover:text-[#00B8FF] transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Jabady Consulting. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/25">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/50 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
