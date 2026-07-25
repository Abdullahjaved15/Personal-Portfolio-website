import React from 'react';
import { EXPERIENCES_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="space-y-3 mb-16 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
          <span>Professional Milestones</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
          Industry Experience
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
          Proven track record across 3 completed virtual and remote internships delivering production-ready web and mobile solutions.
        </p>
      </div>

      {/* Chronological Vertical Timeline */}
      <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-8 space-y-12">
        {EXPERIENCES_DATA.map((item, index) => (
          <div key={item.id} className="relative pl-8 sm:pl-12 group">
            {/* Timeline node dot */}
            <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-400 group-hover:scale-125 group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_#06B6D4] transition-all duration-300" />

            {/* Glass Card */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card glass-card-hover space-y-4">
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-4">
                <div>
                  <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                    Internship #{index + 1}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mt-0.5">
                    {item.role}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-300">
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {item.period}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5 pt-1">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies used */}
              <div className="pt-3 border-t border-slate-700/50 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 text-cyan-300 border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
