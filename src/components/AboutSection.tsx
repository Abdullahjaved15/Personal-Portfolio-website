import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { User, Check, GraduationCap, Briefcase, Award, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="p-8 sm:p-12 rounded-3xl glass-card relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-8 relative z-10">
          {/* Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>Executive Profile</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
              About Abdullah Javed
            </h2>
          </div>

          {/* Condensed Single Paragraph Bio (Strictly no separate Education subsection) */}
          <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-4xl border-l-4 border-cyan-400 pl-4 sm:pl-6 bg-slate-900/50 py-4 rounded-r-2xl">
            {PERSONAL_INFO.bioParagraph}
          </p>

          {/* Quick Academic & Practical Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400">COMSATS Sahiwal Campus</p>
                <p className="text-sm font-bold text-slate-100">CGPA 3.83 / 4.00</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400">Industry Experience</p>
                <p className="text-sm font-bold text-slate-100">3 Real Internships Done</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center gap-3">
              <Award className="w-6 h-6 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-400">Undergraduate Degree</p>
                <p className="text-sm font-bold text-slate-100">6 Semesters Completed</p>
              </div>
            </div>
          </div>

          {/* Compact Core Strengths Tag Grid */}
          <div className="space-y-3 pt-4 border-t border-slate-700/60">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Core Strengths
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {PERSONAL_INFO.coreStrengths.map((strength) => (
                <div
                  key={strength}
                  className="px-4 py-2 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:border-cyan-400 transition-colors"
                >
                  <Check className="w-4 h-4 text-cyan-400" />
                  <span>{strength}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
