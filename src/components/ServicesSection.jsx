import React from 'react';
import {
  Building2,
  Landmark,
  HardHat,
  Compass,
  Hammer,
  MapPin,
  Layers,
  Cpu,
  PenTool,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';

const ICON_MAP = {
  Building2,
  Landmark,
  HardHat,
  Compass,
  Hammer,
  MapPin,
  Layers,
  Cpu,
  PenTool,
};

export function ServicesSection() {
  return (
    <section id="services" className="bg-alabaster py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
            Core Capabilities
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mb-4">
            Integrated Architectural, Engineering &amp; Construction Services
          </h2>
          <div className="w-20 h-[2px] bg-gold mx-auto mb-5" />
          <p className="text-charcoal/75 text-base leading-relaxed">
            From Vastu-compliant 3D architectural planning and seismic structural
            engineering to MEP quality audits and turnkey delivery—all executed
            under one unified in-house roof.
          </p>
        </div>

        {/* 3-Column Grid (9 Services = 3 Balanced Rows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Building2;
            return (
              <div
                key={service.id}
                className="group bg-white rounded-lg p-8 border border-navy/10 hover:border-gold hover:shadow-royal transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top subtle gold bar on hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                <div>
                  <div className="w-14 h-14 rounded-lg bg-navy text-gold border border-gold/40 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-navy transition-colors duration-300">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-navy mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-charcoal/75 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-navy/10 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-gold-muted">
                  <span>{service.highlight}</span>
                  <span className="w-2 h-2 rounded-full bg-gold" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
