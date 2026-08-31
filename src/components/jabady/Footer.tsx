'use client';

import { Linkedin, Facebook, Instagram, MessageSquare, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/data/content';
import { JabadyLogoDark } from './JabadyLogo';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0F] relative overflow-hidden pb-20 sm:pb-6">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#06B6D4]/40 to-transparent" />

      {/* Background effects */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.04) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <JabadyLogoDark className="mb-5" />
            <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-xs">
              AI, Automation & Digital Transformation Consulting. Turning operations into intelligent systems that scale.
            </p>
            <div className="flex gap-2">
              {[
                { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
                { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
                { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
                { icon: MessageSquare, href: siteConfig.whatsapp, label: 'WhatsApp' },
              ]
                .filter((social) => social.href) // Only render social links that have a URL
                .map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center hover:bg-[#06B6D4]/20 transition-all duration-300 hover:-translate-y-0.5"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4 text-white/65" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/70 mb-5">Services</h4>
            <ul className="space-y-3">
              {[
                { label: 'AI & Intelligent Systems', href: '/services#ai-systems' },
                { label: 'Generative AI', href: '/services#generative-ai' },
                { label: 'Machine Learning', href: '/services#machine-learning' },
                { label: 'Data Engineering', href: '/services#data-engineering' },
                { label: 'Business Intelligence', href: '/services#bi-analytics' },
                { label: 'Software Engineering', href: '/services#software-engineering' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-[#06B6D4] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/70 mb-5">Solutions</h4>
            <ul className="space-y-3">
              {[
                { label: 'Intelligent Automation', href: '/solutions#intelligent-automation' },
                { label: 'AI Customer Engine', href: '/solutions#ai-customer-engine' },
                { label: 'Data Intelligence Hub', href: '/solutions#data-intelligence-hub' },
                { label: 'Digital Operations', href: '/solutions#digital-operations-platform' },
                { label: 'Social Revenue System', href: '/solutions#social-revenue-system' },
                { label: 'Predictive Business Engine', href: '/solutions#predictive-business-engine' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-[#06B6D4] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/70 mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Blog', href: '/blog' },
                { label: 'Resources', href: '/resources' },
                { label: 'Careers', href: '/careers' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-[#06B6D4] transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/70 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-white/70 hover:text-[#06B6D4] transition-colors">
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="flex items-center gap-2 text-sm text-white/70 hover:text-[#06B6D4] transition-colors">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2 text-sm text-white/70">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  {siteConfig.address}
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/book-consultation"
                className="btn-ripple inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white text-sm font-semibold rounded-lg hover:from-[#22D3EE] hover:to-[#A78BFA] transition-all duration-300 shadow-lg shadow-[#06B6D4]/20"
              >
                Book Consultation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/55">
            <a href="/legal/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="/legal/terms" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="/legal/cookies" className="hover:text-white/70 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
