import React from 'react';
import { HardHat, Compass, ShieldCheck, FileCheck2, Award } from 'lucide-react';
import { QUALITY_PILLARS } from '../data/siteData';

const PILLAR_ICONS = {
  HardHat,
  Compass,
  ShieldCheck,
  FileCheck2,
};

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-alabaster py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
              Why Bhagabati Enterprises
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Direct Engineer Supervision, Safety Audits &amp; Transparent BOQ Pricing
            </h2>
            <div className="w-20 h-[2px] bg-gold mt-5" />
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-navy border border-gold/50 shadow-md self-start lg:self-auto">
            <Award className="w-6 h-6 text-gold shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-widest text-gold-light font-semibold">
                ISO 9001:2015 Certified
              </div>
              <div className="text-xs text-white/80">
                72-Point Engineer &amp; NDT Quality Audits
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid (Deep Royal Navy cards on Alabaster for high contrast) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {QUALITY_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName] || ShieldCheck;
            return (
              <div
                key={pillar.number}
                className="group bg-navy border border-gold/30 hover:border-gold hover:shadow-gold-glow rounded-xl p-7 transition-all duration-300 flex flex-col justify-between text-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-md bg-slate-royal border border-gold/50 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-3xl font-bold text-gold/25 group-hover:text-gold/55 transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gold/20">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                    {pillar.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
