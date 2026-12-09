import React from 'react';
import {
  Compass,
  HardHat,
  Layers,
  Cpu,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { ENGINEERING_TEAM } from '../data/siteData';

const TEAM_ICONS = {
  Compass,
  HardHat,
  Layers,
  Cpu,
};

export function EngineeringTeamSection() {
  return (
    <section
      id="team"
      className="bg-navy py-20 lg:py-28 text-white relative overflow-hidden"
    >
      {/* Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-architectural-grid opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
              In-House Multidisciplinary Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              A Complete In-House Team of Architects &amp; Engineers
            </h2>
            <div className="w-20 h-[2px] bg-gold mt-5" />
          </div>

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-slate-royal/75 border border-gold/40 self-start lg:self-auto">
            <ShieldCheck className="w-6 h-6 text-gold shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-widest text-gold-light font-semibold">
                50+ Full-Time Specialists
              </div>
              <div className="text-xs text-white/75">
                Zero Outsourced Design-Execution Gaps
              </div>
            </div>
          </div>
        </div>

        {/* 4 Engineering Discipline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {ENGINEERING_TEAM.map((group) => {
            const Icon = TEAM_ICONS[group.iconName] || Compass;
            return (
              <article
                key={group.id}
                className="group bg-slate-royal/65 border border-gold/30 hover:border-gold hover:shadow-gold-glow rounded-xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-lg bg-navy border border-gold/50 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-colors duration-300 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-navy/80 text-gold-light border border-gold/30 text-right">
                      {group.leadCount}
                    </span>
                  </div>

                  <div className="text-[11px] uppercase tracking-[0.18em] text-gold-muted font-semibold mb-1">
                    {group.badge}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-gold-light transition-colors">
                    {group.role}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed mb-5">
                    {group.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {group.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-white/85 leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gold/20 flex items-center justify-between text-[11px] uppercase tracking-wider text-gold-light font-semibold">
                  <span>In-House Department</span>
                  <span className="w-2 h-2 rounded-full bg-gold" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Unified Workflow Banner */}
        <div className="mt-10 rounded-xl bg-navy-deep/80 border border-gold/30 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-1">
              Single-Roof BIM &amp; BOQ Coordination
            </div>
            <p className="text-sm text-white/80 max-w-3xl">
              Because our Principal Architects, Senior Civil Engineers, Structural
              Engineers, and MEP/Project Engineers sit at the same table daily,
              every drawing, reinforcement bar, and service conduit aligns before
              a single foundation is poured.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded bg-gold text-navy text-xs sm:text-sm font-semibold tracking-wide hover:bg-gold-light hover:shadow-gold-glow transition-all shrink-0"
          >
            Meet Our Engineering Desk
          </a>
        </div>
      </div>
    </section>
  );
}
