'use client';

import { Linkedin, Facebook, Instagram, MessageSquare } from 'lucide-react';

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
    <footer className="bg-[#0B1F3B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <span className="text-[#00B8FF] font-bold text-lg">J</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Jabady</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-5 max-w-xs">
              AI, Automation & Digital Transformation Consulting. Turning operations into intelligent systems.
            </p>
            <div className="flex gap-2.5">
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
                    className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center hover:bg-[#00B8FF]/20 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-3.5 h-3.5 text-white/50" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link, i) => (
                <li key={i}>
                  <a href="#services" className="text-sm text-white/40 hover:text-[#00B8FF] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-4">Solutions</h4>
            <ul className="space-y-2.5">
              {footerLinks.solutions.map((link, i) => (
                <li key={i}>
                  <a href="#automation" className="text-sm text-white/40 hover:text-[#00B8FF] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link, i) => (
                <li key={i}>
                  <a href="#process" className="text-sm text-white/40 hover:text-[#00B8FF] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Jabady Consulting. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
