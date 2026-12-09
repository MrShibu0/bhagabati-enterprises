import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Linkedin,
  Instagram,
  Facebook,
  ArrowUp,
} from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';
import { COMPANY_CONTACT, NAV_LINKS } from '../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <BrandMonogram className="w-11 h-11" />
              <div>
                <div className="font-serif text-xl font-bold text-white">
                  {COMPANY_CONTACT.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-gold-muted">
                  Builders &amp; Infrastructure
                </div>
              </div>
            </a>

            <p className="text-sm text-white/75 leading-relaxed">
              Premier real estate developers and civil infrastructure builders
              committed to timeless architectural elegance, structural safety, and
              on-schedule delivery.
            </p>

            <div className="inline-block px-3.5 py-2 rounded bg-slate-royal/70 border border-gold/30 text-xs text-gold-light">
              RERA Reg: {COMPANY_CONTACT.reraReg}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-semibold text-gold mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-gold transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#estimator"
                  className="text-white/75 hover:text-gold transition-colors inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                  Cost Estimator
                </a>
              </li>
            </ul>
          </div>

          {/* Corporate Office */}
          <div className="lg:col-span-5">
            <h4 className="font-serif text-lg font-semibold text-gold mb-4">
              Corporate Headquarters
            </h4>
            <div className="bg-slate-royal/50 border border-gold/25 rounded-lg p-5 space-y-3.5 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <div>{COMPANY_CONTACT.addressLine1}</div>
                  <div>{COMPANY_CONTACT.addressLine2}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>
                  {COMPANY_CONTACT.phone} &middot; {COMPANY_CONTACT.mobile}
                </span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="hover:text-gold transition-colors text-[12px] sm:text-sm whitespace-nowrap"
                >
                  {COMPANY_CONTACT.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>{COMPANY_CONTACT.hours}</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-between mt-5">
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="Bhagabati Enterprises on LinkedIn"
                  className="w-9 h-9 rounded-full bg-slate-royal/70 border border-gold/30 flex items-center justify-center text-white/80 hover:bg-gold hover:text-navy transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Bhagabati Enterprises on Instagram"
                  className="w-9 h-9 rounded-full bg-slate-royal/70 border border-gold/30 flex items-center justify-center text-white/80 hover:bg-gold hover:text-navy transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Bhagabati Enterprises on Facebook"
                  className="w-9 h-9 rounded-full bg-slate-royal/70 border border-gold/30 flex items-center justify-center text-white/80 hover:bg-gold hover:text-navy transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>

              <a
                href="#home"
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-gold hover:text-gold-light transition-colors"
              >
                Back to Top
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-navy-deep border-t border-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {currentYear} {COMPANY_CONTACT.name}. All rights reserved.
          </p>
          <p>Crafted with Precision Engineering &amp; Architectural Distinction.</p>
        </div>
      </div>
    </footer>
  );
}
