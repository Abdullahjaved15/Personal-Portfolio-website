import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ThreeHero } from './ThreeHero';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowRight, Mail, Sparkles, Award, Code2, Layers, CheckCircle } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const headingLettersRef = useRef<HTMLHeadingElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // GSAP Letter-Cascade Reveal for "Hi, I'm Abdullah Javed" (under 1s)
    const letters = headingLettersRef.current?.querySelectorAll('.char');
    if (letters && letters.length > 0) {
      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: 25,
          rotateX: -45,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.022,
          ease: 'power3.out',
        }
      );
    }
  }, []);

  const headingText = "Hi, I'm Abdullah Javed";

  return (
    <section
      id="hero"
      ref={heroWrapperRef}
      className="relative min-h-[95vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 3D WebGL Particle Field */}
      <ThreeHero />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-semibold shadow-[0_0_20px_rgba(6,182,212,0.18)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>COMSATS University Islamabad • CGPA 3.83/4.00</span>
        </div>

        {/* Heading with GSAP Letter Cascade */}
        <h1
          ref={headingLettersRef}
          className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-100 tracking-tight leading-[1.1]"
          aria-label={headingText}
        >
          {headingText.split('').map((char, index) => (
            <span
              key={index}
              className={`char inline-block ${
                char === ' ' ? 'mr-3' : ''
              } ${index >= 8 ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-500 drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]' : ''}`}
            >
              {char}
            </span>
          ))}
        </h1>

        {/* One-Line Pitch */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl font-medium text-slate-300">
          {PERSONAL_INFO.pitch}
        </p>

        {/* Quick Academic & Professional Pill Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-slate-300">
          <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 flex items-center gap-1.5 text-cyan-300">
            <Award className="w-4 h-4 text-cyan-400" />
            CGPA 3.83 / 4.00
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-cyan-400" />
            6 Semesters Completed (2023–2027)
          </span>
          <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/80 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyan-400" />
            3 Completed Internships
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="#featured"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(6,182,212,0.55)] group"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm bg-slate-900/90 text-cyan-300 border border-cyan-500/40 hover:bg-slate-800 hover:border-cyan-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Get in Touch</span>
          </a>

          <button
            onClick={onOpenResume}
            className="w-full sm:w-auto px-6 py-4 rounded-xl font-medium text-xs text-slate-400 hover:text-cyan-300 hover:bg-slate-900/60 border border-slate-800 transition-all flex items-center justify-center gap-2"
          >
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span>View Resume Sheet</span>
          </button>
        </div>

        {/* Stats Strip */}
        <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md text-center">
            <div className="text-2xl sm:text-3xl font-black text-cyan-300">3.83</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Undergraduate CGPA</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md text-center">
            <div className="text-2xl sm:text-3xl font-black text-slate-100">3</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Real Internships</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md text-center">
            <div className="text-2xl sm:text-3xl font-black text-cyan-300">5</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Core Tech Projects</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md text-center">
            <div className="text-2xl sm:text-3xl font-black text-slate-100">6/8</div>
            <div className="text-xs text-slate-400 font-medium mt-1">Semesters Done</div>
          </div>
        </div>
      </div>
    </section>
  );
};
