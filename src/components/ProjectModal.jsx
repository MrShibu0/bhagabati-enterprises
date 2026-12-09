import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  Maximize2,
  Calendar,
  Layers,
  ShieldCheck,
  Check,
  ArrowUpRight,
  Compass,
  HardHat,
} from 'lucide-react';

export function ProjectModal({ project, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isCompleted = project.status === 'Completed';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-deep/85 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-navy border border-gold/50 rounded-xl shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project specifications"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-navy/85 border border-gold/50 text-white hover:bg-gold hover:text-navy flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Top Image Banner */}
        <div className="relative h-56 sm:h-80 w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />

          <div className="absolute bottom-4 left-4 right-14 sm:bottom-5 sm:left-6 sm:right-16">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 mb-2">
              <span className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider bg-gold text-navy">
                {project.category}
              </span>
              <span
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider border ${
                  isCompleted
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                    : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                }`}
              >
                {project.status}
              </span>
              {project.supervisionLead && (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-navy/85 text-gold-light border border-gold/40">
                  <HardHat className="w-3.5 h-3.5 text-gold" />
                  {project.supervisionLead}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-serif text-xl sm:text-3xl font-bold text-white leading-tight"
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gold-light mt-1">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{project.location}</span>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-8 space-y-6 sm:space-y-7">
          {/* Quick Specification Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-3.5 rounded-lg bg-slate-royal/55 border border-gold/25">
              <div className="flex items-center gap-1.5 text-xs text-gold-muted uppercase tracking-wider mb-1">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Total Area</span>
              </div>
              <div className="font-semibold text-sm text-white">{project.area}</div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-royal/55 border border-gold/25">
              <div className="flex items-center gap-1.5 text-xs text-gold-muted uppercase tracking-wider mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Elevation</span>
              </div>
              <div className="font-semibold text-sm text-white">{project.floors}</div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-royal/55 border border-gold/25">
              <div className="flex items-center gap-1.5 text-xs text-gold-muted uppercase tracking-wider mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Timeline</span>
              </div>
              <div className="font-semibold text-sm text-white">{project.year}</div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-royal/55 border border-gold/25">
              <div className="flex items-center gap-1.5 text-xs text-gold-muted uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Registration</span>
              </div>
              <div className="font-semibold text-xs sm:text-sm text-white break-all">
                {project.reraId}
              </div>
            </div>
          </div>

          {/* Project Overview */}
          <div className="p-5 rounded-lg bg-slate-royal/35 border border-gold/20">
            <h4 className="font-serif text-lg font-semibold text-gold mb-2">
              Project Executive Summary
            </h4>
            <p className="text-sm text-white/85 leading-relaxed">{project.summary}</p>
            <div className="mt-4 pt-4 border-t border-gold/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
              <div>
                <span className="text-gold-muted font-semibold uppercase tracking-wider">
                  Architectural Style:{' '}
                </span>
                {project.architecturalStyle}
              </div>
              <div>
                <span className="text-gold-muted font-semibold uppercase tracking-wider">
                  Structural System:{' '}
                </span>
                {project.structuralSystem}
              </div>
            </div>
          </div>

          {/* Dedicated Architectural Specs vs Structural & MEP Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-lg bg-slate-royal/45 border border-gold/25">
              <div className="flex items-center gap-2 mb-3">
                <Compass className="w-5 h-5 text-gold" />
                <h4 className="font-serif text-lg font-semibold text-gold">
                  Architectural Specifications
                </h4>
              </div>
              <ul className="space-y-2.5">
                {(project.architecturalSpecs || project.specifications).map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <span className="w-5 h-5 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-gold" />
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-lg bg-slate-royal/45 border border-gold/25">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-5 h-5 text-gold" />
                <h4 className="font-serif text-lg font-semibold text-gold">
                  Structural &amp; MEP Specifications
                </h4>
              </div>
              <ul className="space-y-2.5">
                {(project.structuralSpecs || project.specifications).map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-white/85"
                  >
                    <span className="w-5 h-5 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-gold" />
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-5 border-t border-gold/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/70">
              Interested in reviewing structural drawings or commissioning a similar development?
            </p>
            <button
              type="button"
              onClick={() => {
                onInquire(project);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-gold text-navy font-semibold text-sm hover:bg-gold-light hover:shadow-gold-glow transition-all duration-300 shrink-0"
            >
              Inquire About Similar Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
