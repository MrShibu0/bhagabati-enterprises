import React, { useState, useMemo } from 'react';
import { MapPin, Maximize2, ArrowUpRight, HardHat } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/siteData';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection({ onInquireProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="bg-navy py-20 lg:py-28 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-muted font-semibold mb-3">
              Signature Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Landmarks Across Residential, Commercial &amp; Civic Skylines
            </h2>
            <div className="w-20 h-[2px] bg-gold mt-5" />
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="grid grid-cols-2 sm:inline-flex gap-2 p-1.5 rounded-lg bg-slate-royal/50 border border-gold/25 w-full sm:w-auto self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 sm:px-5 py-2.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold tracking-wide text-center transition-all duration-300 ${
                    isActive
                      ? 'bg-gold text-navy shadow-gold-glow'
                      : 'text-white/75 hover:text-gold hover:bg-navy/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const isCompleted = project.status === 'Completed';
            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-lg overflow-hidden bg-slate-royal/60 border border-gold/25 hover:border-gold hover:shadow-gold-glow transition-all duration-300 flex flex-col"
              >
                {/* Image Wrapper with Zoom Effect */}
                <div className="relative h-60 overflow-hidden bg-navy-deep">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />

                  {/* Category Pill & Status Badge */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider bg-navy/85 text-gold border border-gold/40 backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span
                      className={`px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm border ${
                        isCompleted
                          ? 'bg-emerald-950/85 text-emerald-300 border-emerald-400/40'
                          : 'bg-amber-950/85 text-amber-300 border-amber-400/40'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Location Tag Bottom Left */}
                  <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 text-xs text-white/90 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white group-hover:text-gold-light transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed line-clamp-2 mb-4">
                      {project.summary}
                    </p>
                    {project.supervisionLead && (
                      <div className="flex items-center gap-1.5 text-[11px] text-gold-light/90 mb-4">
                        <HardHat className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>{project.supervisionLead}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-gold/20 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gold-muted font-semibold">
                      <Maximize2 className="w-3.5 h-3.5 text-gold" />
                      <span>{project.area}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold group-hover:translate-x-0.5 transition-transform">
                      Arch &amp; Struct Specs
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Detailed Specifications Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(project) => {
          if (onInquireProject) onInquireProject(project);
        }}
      />
    </section>
  );
}
