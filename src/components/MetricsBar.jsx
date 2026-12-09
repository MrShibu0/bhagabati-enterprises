import React from 'react';
import { Award, Building2, Clock, ShieldCheck } from 'lucide-react';
import { KEY_METRICS } from '../data/siteData';

const METRIC_ICONS = [Award, Building2, Clock, ShieldCheck];

export function MetricsBar() {
  return (
    <section
      id="metrics"
      className="relative z-20 -mt-6 sm:-mt-12 lg:-mt-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-navy border border-gold/40 rounded-lg shadow-royal overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-gold/20">
            {KEY_METRICS.map((metric, idx) => {
              const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
              return (
                <div
                  key={metric.label}
                  className="p-5 sm:p-6 lg:p-7 flex items-center gap-4 bg-gradient-to-b from-slate-royal/30 to-transparent hover:bg-slate-royal/50 transition-colors sm:odd:border-r sm:odd:border-gold/20 lg:border-r lg:last:border-r-0 lg:border-gold/20 sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-gold/20 lg:[&:nth-child(-n+2)]:border-b-0"
                >
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-navy border border-gold/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-white leading-none mb-1">
                      {metric.value}
                    </div>
                    <div className="text-sm font-semibold text-gold-muted leading-snug">
                      {metric.label}
                    </div>
                    <div className="text-xs text-white/65 mt-0.5 leading-snug">
                      {metric.sublabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
