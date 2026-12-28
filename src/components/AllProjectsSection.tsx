import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, ProjectCategory } from '../types/portfolio';
import { Layers, ArrowUpRight, FolderGit2 } from 'lucide-react';

interface AllProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const AllProjectsSection: React.FC<AllProjectsSectionProps> = ({ projects, onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Business Software', 'Web Application', 'Mobile Application', 'Tool'];

  const filtered = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === (selectedCategory as ProjectCategory));

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Complete Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
            All Engineering Projects
          </h2>
          <p className="text-slate-400 max-w-xl text-sm sm:text-base">
            Browse business software, web applications, mobile apps, and developer tools.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-md">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filterable Grid with Framer Motion Layout Animations */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group p-6 rounded-2xl glass-card glass-card-hover cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-cyan-500/30 text-cyan-300">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-cyan-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-cyan-400/90 font-mono">
                    {project.typeLabel}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/50 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-cyan-300 border border-cyan-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                  <span>View Case Study</span>
                  <Layers className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
