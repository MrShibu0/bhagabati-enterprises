import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { BrandMonogram } from './BrandMonogram';
import { NAV_LINKS } from '../data/siteData';

export function Navbar({ onRequestQuote }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    if (onRequestQuote) {
      onRequestQuote();
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-royal border-b border-gold/25 py-3'
          : 'bg-navy/75 backdrop-blur-sm border-b border-gold/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0"
          aria-label="Bhagabati Enterprises Home"
        >
          <BrandMonogram className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-base sm:text-xl font-semibold tracking-wide text-white group-hover:text-gold-light transition-colors truncate">
              Bhagabati Enterprises
            </span>
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-gold-muted font-medium truncate">
              Builders &amp; Infrastructure
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 hover:text-gold transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold tracking-wide text-gold border border-gold/80 rounded hover:bg-gold hover:text-navy hover:shadow-gold-glow transition-all duration-300"
          >
            <PhoneCall className="w-4 h-4" />
            Request a Quote
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded border border-gold/30 text-white hover:text-gold hover:border-gold transition-colors"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-gold/20 shadow-2xl px-4 pt-4 pb-6 space-y-1.5 max-h-[calc(100vh-72px)] overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 text-base font-medium text-white/90 hover:text-gold hover:bg-slate-royal/40 rounded transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-gold/15">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold tracking-wide text-gold border border-gold rounded hover:bg-gold hover:text-navy transition-all duration-300"
            >
              <PhoneCall className="w-4 h-4" />
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
