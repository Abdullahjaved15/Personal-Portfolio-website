import React, { useEffect, useRef } from 'react';
import { PERSONAL_INFO, EXPERIENCES_DATA, PROJECTS_DATA } from '../data/portfolioData';
import { X, Copy, Check, Mail, Phone, ExternalLink, GraduationCap, Briefcase, Code } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      modalRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyContact = () => {
    navigator.clipboard.writeText(`${PERSONAL_INFO.name} | ${PERSONAL_INFO.email} | ${PERSONAL_INFO.phone}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-sheet-title"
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
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain bg-slate-900 border border-cyan-500/30 rounded-2xl p-6 sm:p-10 shadow-[0_0_50px_rgba(6,182,212,0.25)] text-slate-200 outline-none"
      >
        {/* Header Action Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-xs font-mono font-semibold rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
              Verified CS Resume
            </span>
            <span className="text-xs text-slate-400">CGPA 3.83 / 4.00</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyContact}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
              {copied ? "Copied Info!" : "Copy Contact"}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors ml-1"
              aria-label="Close resume sheet"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div className="space-y-6 text-slate-300">
          {/* Candidate Bio Header */}
          <div className="space-y-2 border-b border-slate-800/80 pb-5">
            <h2 id="resume-sheet-title" className="text-3xl font-black text-slate-100 tracking-tight">
              {PERSONAL_INFO.name}
            </h2>
            <p className="text-cyan-400 font-medium">{PERSONAL_INFO.role}</p>
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                {PERSONAL_INFO.phone}
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:underline"
              >
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:underline"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Education Block */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              Academic Credentials
            </h3>
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-100">{PERSONAL_INFO.university}</p>
                <p className="text-xs text-slate-300">{PERSONAL_INFO.degree} • {PERSONAL_INFO.progress}</p>
              </div>
              <div className="text-right sm:text-right">
                <span className="inline-block px-3 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                  CGPA {PERSONAL_INFO.cgpa}
                </span>
                <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.timeline}</p>
              </div>
            </div>
          </div>

          {/* Experience Block */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-400" />
              Industry Experience (3 Completed Internships)
            </h3>
            <div className="space-y-3">
              {EXPERIENCES_DATA.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <p className="font-semibold text-slate-100 text-sm">{exp.role} — <span className="text-cyan-400">{exp.company}</span></p>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects Block */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              Engineering Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS_DATA.slice(0, 4).map((p) => (
                <div key={p.id} className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50">
                  <p className="font-bold text-xs text-slate-100">{p.title}</p>
                  <p className="text-[11px] text-cyan-400 font-mono mt-0.5">{p.typeLabel}</p>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1.5">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Note */}
          <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-xs text-slate-400 flex items-center justify-between">
            <span>Note: Official PDF resume document link placeholder available upon recruiter request.</span>
            <span className="text-cyan-300 font-mono text-[11px]">COMSATS 2023–2027</span>
          </div>
        </div>
      </div>
    </div>
  );
};
