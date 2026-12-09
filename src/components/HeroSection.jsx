import React from 'react';
import { ArrowRight, Calendar, ChevronDown, ShieldCheck } from 'lucide-react';

export function HeroSection({ onBookConsultation }) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-navy"
    >
      {/* Architectural Background Image */}
      <img
        src="/images/hero-architecture.jpg"
        alt="Bhagabati Enterprises flagship architectural skyline at twilight"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />

      {/* Deep Royal Navy Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(11, 25, 44, 0.94) 0%, rgba(11, 25, 44, 0.80) 52%, rgba(11, 25, 44, 0.65) 100%)',
        }}
      />

      {/* Subtle Gold Architectural Grid Overlay */}
      <div className="absolute inset-0 bg-architectural-grid opacity-40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16 sm:pb-32 lg:pb-36">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg sm:rounded-full bg-slate-royal/75 border border-gold/40 backdrop-blur-sm mb-5 sm:mb-6 max-w-full">
            <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-gold-light font-semibold leading-snug">
              In-House Certified Architects, Civil, Structural &amp; MEP Engineers
            </span>
          </div>

          <h1 className="font-serif text-[2rem] leading-[1.14] sm:text-5xl lg:text-6xl font-bold text-white sm:leading-[1.12] tracking-tight mb-5 sm:mb-6">
            Crafting Landmarks of{' '}
            <span className="gold-gradient-text">Timeless Elegance</span> &amp;
            Structural Excellence
          </h1>

          <p className="text-sm sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8 sm:mb-10 font-light">
            Powered by our dedicated in-house team of COA-licensed principal
            architects, senior civil engineers, structural specialists, and
            MEP/project engineers—we deliver Vastu-compliant luxury residences,
            Grade-A commercial hubs, and civic infrastructure with 100%
            structural and MEP compliance.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded bg-gold text-navy font-semibold text-sm sm:text-base tracking-wide hover:bg-gold-light hover:shadow-gold-glow transition-all duration-300 group"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded border border-white/70 text-white font-semibold text-sm sm:text-base tracking-wide hover:border-gold hover:text-gold hover:bg-navy/60 transition-all duration-300"
            >
              <Calendar className="w-4 h-4 text-gold" />
              Book Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#metrics"
        aria-label="Scroll to key metrics"
        className="hidden md:flex absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-white/60 hover:text-gold transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Discover</span>
        <ChevronDown className="w-5 h-5 animate-bounce text-gold" />
      </a>
    </section>
  );
}
