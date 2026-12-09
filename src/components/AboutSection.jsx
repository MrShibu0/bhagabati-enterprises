import React from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';

export function AboutSection() {
  return (
    <section id="about" className="bg-alabaster py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left: High-end Architectural Image */}
          <div className="lg:col-span-6 relative">
            {/* Gold decorative frame offset */}
            <div className="hidden sm:block absolute -top-4 -left-4 w-32 h-32 border-t-2 border-l-2 border-gold rounded-tl-sm pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-32 h-32 border-b-2 border-r-2 border-gold rounded-br-sm pointer-events-none" />

            <div className="relative overflow-hidden rounded-lg shadow-royal border border-navy/10 group">
              <img
                src="/images/about-heritage.jpg"
                alt="Grand marble atrium and architectural craftsmanship by Bhagabati Enterprises"
                className="w-full h-[300px] sm:h-[430px] lg:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />

              {/* Heritage Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs bg-navy/95 backdrop-blur-sm border border-gold/50 rounded-md p-4 sm:p-5">
                <div className="flex items-center gap-2 text-gold text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold mb-1.5">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>Est. 2011 · Heritage</span>
                </div>
                <p className="font-serif text-base sm:text-lg text-white font-semibold leading-snug">
                  Over 4.2 Million Sq. Ft. Delivered With Zero Structural Compromise
                </p>
              </div>
            </div>
          </div>

          {/* Right: Heritage, Leadership Philosophy & Core Values */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
              Our Heritage &amp; Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy leading-tight mb-5">
              Building Legacy Structures Rooted in Discipline &amp; Royal Craft
            </h2>

            <div className="w-20 h-[2px] bg-gold mb-6" />

            <p className="text-charcoal/80 leading-relaxed mb-4">
              Founded in 2011, <strong className="text-navy font-semibold">Bhagabati Enterprises</strong> has
              grown from a boutique civil engineering practice into one of the
              region&apos;s most respected real estate and infrastructure developers.
              Guided by our founding leadership philosophy—<em>&ldquo;Measure twice, build
              for generations&rdquo;</em>—we unite classical architectural proportion with
              cutting-edge structural engineering.
            </p>
            <p className="text-charcoal/80 leading-relaxed mb-8">
              Whether erecting twenty-eight-storey residential towers, Grade-A
              corporate headquarters, or high-load civic viaducts, our multidisciplinary
              teams of structural engineers, master artisans, and project directors
              uphold rigorous safety and aesthetic standards at every milestone.
            </p>

            {/* Core Values */}
            <div className="space-y-4">
              {CORE_VALUES.map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-4 p-4 rounded-md bg-white border border-navy/10 hover:border-gold/70 hover:shadow-md transition-all duration-300"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-charcoal/75 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
