'use client';

import React, { useState } from 'react';
import { PRODUCTION_APPS, ProjectData } from '@/data/projectdata';
import { 
  ExternalLink, 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  ShoppingBag, 
  BookOpen, 
  Heart, 
  Newspaper,
  Terminal,
  BarChart3
} from 'lucide-react';
import ProjectsModal from './ProjectsModal';

export default function Projects() {
  const [selectedApp, setSelectedApp] = useState<ProjectData | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Category Filter Options
  const categories = ['All', 'E-Commerce', 'EdTech', 'NGO', 'News'];

  const filteredProjects = activeCategory === 'All'
    ? PRODUCTION_APPS
    : PRODUCTION_APPS.filter((app) => app.category === activeCategory);

  // Helper function to map dynamic category icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'E-Commerce': return <ShoppingBag className="w-4 h-4 text-cyan-400" />;
      case 'EdTech': return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 'NGO': return <Heart className="w-4 h-4 text-rose-400" />;
      case 'News': return <Newspaper className="w-4 h-4 text-amber-400" />;
      default: return <Terminal className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto text-slate-100" id="projects">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Production Systems & Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
        </div>
        <p className="text-slate-400 max-w-md mt-4 md:mt-0 text-sm sm:text-base leading-relaxed">
          Production-grade applications engineered for scalability, high performance, and clean system architecture.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-12 border-b border-white/10 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 shadow-lg shadow-cyan-500/10'
                : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProjects.map((app) => (
          <div
            key={app.id}
            className="group relative rounded-3xl bg-[#0c1017] border border-white/10 hover:border-cyan-500/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/50"
          >
            {/* Top Row: Category Badge & Metrics */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                  {getCategoryIcon(app.category)}
                  <span>{app.category}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-full">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>{app.metrics}</span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                {app.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                {app.description}
              </p>

              {/* Technical Highlights */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Engineering Highlights</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {app.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Stack & Actions */}
            <div className="pt-6 border-t border-white/10 space-y-6">
              {/* Stack Badges */}
              <div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-2">
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  <span>Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {app.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setSelectedApp(app)}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 hover:bg-cyan-900/50 hover:border-cyan-500/60 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Read Case Study</span>
                </button>

                <a
                  href={app.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title="Visit Live Application"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Modal Integration */}
      <ProjectsModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
      />
    </section>
  );
}