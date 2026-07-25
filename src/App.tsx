import { useEffect, useState, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { AllProjectsSection } from './components/AllProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PROJECTS_DATA } from './data/portfolioData';
import { Project } from './types/portfolio';

// Lazy-loaded heavy components for optimal performance
const MagneticCursor = lazy(() =>
  import('./components/MagneticCursor').then((module) => ({ default: module.MagneticCursor }))
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((module) => ({ default: module.ProjectModal }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((module) => ({ default: module.ResumeModal }))
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis Smooth Inertial Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#94A3B8] font-sans antialiased relative selection:bg-cyan-500/30 selection:text-white">
      {/* Magnetic Cursor for Desktop */}
      <Suspense fallback={null}>
        <MagneticCursor />
      </Suspense>

      {/* Glassmorphic Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <FeaturedProjects
          projects={PROJECTS_DATA}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <AllProjectsSection
          projects={PROJECTS_DATA}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lazy-Loaded Modals */}
      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </Suspense>
    </div>
  );
}

export default App;
