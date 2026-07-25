import React, { useEffect, useRef } from 'react';
import { Project } from '../types/portfolio';
import { X, Layers, CheckCircle2, ShieldAlert, Cpu, ExternalLink, Code2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      modalRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
      data-lenis-prevent="true"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        data-lenis-prevent="true"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain bg-slate-900/95 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] text-slate-200 outline-none"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-cyan-400 hover:bg-slate-700/80 border border-slate-700 transition-colors focus:ring-2 focus:ring-cyan-400"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-400">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {project.metaInfo.timeline}
            </span>
          </div>
          <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-cyan-400/90">{project.subtitle}</p>
        </div>

        {/* Modal Content Sections */}
        <div className="mt-6 space-y-6">
          {/* Summary */}
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Executive Overview
            </h4>
            <p className="text-sm leading-relaxed text-slate-300">
              {project.description}
            </p>
          </div>

          {/* Problem & Goal */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              Problem & Engineering Goal
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed pl-6 border-l-2 border-cyan-500/30">
              {project.problemGoal}
            </p>
          </div>

          {/* Approach */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              Technical Approach & Architecture
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed pl-6 border-l-2 border-cyan-500/30">
              {project.approach}
            </p>
          </div>

          {/* Key Deliverables & Highlights */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Key Implemented Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_6px_#06B6D4]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Row */}
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400" />
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 border border-cyan-500/20 text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Labeled Placeholder notice as requested by Section 4 & Section 9 */}
          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex items-start gap-3">
            <ExternalLink className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-cyan-300">Repository & Live Deployment Notice:</p>
              <p className="text-slate-400">{project.placeholderNote}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-400">
            Author: <strong className="text-slate-200">Abdullah Javed</strong> (COMSATS Sahiwal)
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
