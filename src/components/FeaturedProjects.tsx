import React from 'react';
import { Project } from '../types/portfolio';
import { Sparkles, ArrowUpRight, Layers, CheckCircle } from 'lucide-react';

interface FeaturedProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ projects, onSelectProject }) => {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="featured" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="space-y-3 mb-14 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Priority Showcase</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
          Featured Projects
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
          Selected high-impact engineering projects across full-stack web applications, cross-platform Flutter mobile systems, and specialized tooling.
        </p>
      </div>

      {/* Grid of 4 Featured Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {featured.map((project, idx) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="group relative p-6 sm:p-8 rounded-2xl glass-card glass-card-hover cursor-pointer flex flex-col justify-between"
          >
            {/* Top row */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-cyan-500/30 text-cyan-300">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  #{idx + 1} Featured Project
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-black text-slate-100 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-cyan-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </h3>
                <p className="text-xs sm:text-sm font-medium text-cyan-400/80">
                  {project.typeLabel}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {project.description}
              </p>

              {/* Highlights bullet points */}
              <div className="space-y-1.5 pt-2 border-t border-slate-700/50">
                {project.highlights.slice(0, 2).map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400">
                    <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Tech Stack & Action */}
            <div className="mt-6 pt-4 border-t border-slate-700/50 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-900/90 text-cyan-300 border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 group-hover:text-cyan-200"
              >
                <span>Read Case Study</span>
                <Layers className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
