import React from 'react';
import { SKILL_CATEGORIES_DATA } from '../data/portfolioData';
import { Code, Globe, Smartphone, BrainCircuit, Wrench, CheckCircle } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return <Code className="w-5 h-5 text-cyan-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-cyan-400" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5 text-cyan-400" />;
      case 'Wrench':
      default:
        return <Wrench className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="space-y-3 mb-16 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Code className="w-3.5 h-3.5 text-cyan-400" />
          <span>Technical Capabilities</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
          Skills & Technical Stack
        </h2>
        <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
          Categorized technical skills and core computer science competencies (authentic skill inventory, strictly no artificial percentage metrics).
        </p>
      </div>

      {/* Grid of 5 Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES_DATA.map((catGroup) => (
          <div
            key={catGroup.category}
            className="p-6 rounded-2xl glass-card glass-card-hover space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.2)]">
                  {getIcon(catGroup.iconName)}
                </div>
                <h3 className="text-lg font-bold text-slate-100">
                  {catGroup.category}
                </h3>
              </div>

              {/* Tag grid for skills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {catGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/90 text-slate-200 border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-colors shadow-sm"
                  >
                    <CheckCircle className="w-3 h-3 text-cyan-400 shrink-0" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/50 flex items-center justify-between text-[11px] font-mono text-cyan-400/80">
              <span>{catGroup.skills.length} competencies</span>
              <span>Verified Experience</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
