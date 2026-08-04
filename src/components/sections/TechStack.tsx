"use client";

import React, { useState } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Wrench, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Cpu,
  Globe
} from 'lucide-react';

interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  description: string;
  icon: React.ElementType;
  badge?: string;
}

const techData: TechItem[] = [
  // Frontend
  { name: 'React', category: 'frontend', description: 'UI Library & Component Architecture', icon: Code2, badge: 'Advanced' },
  { name: 'Next.js', category: 'frontend', description: 'App Router, SSR & Edge Performance', icon: Globe, badge: 'Expert' },
  { name: 'TypeScript', category: 'frontend', description: 'Type-Safe Application Development', icon: Code2, badge: 'Advanced' },
  { name: 'Tailwind CSS', category: 'frontend', description: 'Utility-First Styling & Custom Themes', icon: Layout, badge: 'Expert' },
  
  // Backend
  { name: 'Node.js', category: 'backend', description: 'Event-Driven Runtime Environment', icon: Cpu, badge: 'Advanced' },
  { name: 'Express.js', category: 'backend', description: 'RESTful API Architecture & Middleware', icon: Server, badge: 'Advanced' },
  { name: 'Prisma', category: 'backend', description: 'Next-Gen ORM & Type-Safe Queries', icon: Layers, badge: 'Intermediate' },
  
  // Database
  { name: 'MongoDB', category: 'database', description: 'NoSQL Document Store & Aggregations', icon: Database, badge: 'Advanced' },
  { name: 'PostgreSQL', category: 'database', description: 'Relational Database Management', icon: Database, badge: 'Intermediate' },
  
  // Tools
  { name: 'Git & GitHub', category: 'tools', description: 'Version Control & Workflow Automation', icon: Wrench, badge: 'Expert' },
  { name: 'Docker', category: 'tools', description: 'Containerization & Deployment Isolation', icon: Wrench, badge: 'Basic' },
  { name: 'Postman', category: 'tools', description: 'API Testing & Documentation', icon: Wrench, badge: 'Advanced' },
];

export const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Technologies' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'database', label: 'Database' },
    { key: 'tools', label: 'Dev Tools' },
  ];

  const filteredTech = activeCategory === 'all' 
    ? techData 
    : techData.filter((item) => item.category === activeCategory);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto text-slate-100" id="skills">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>My Arsenal</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent mb-4">
          Tech Stack & Capabilities
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
          Technologies and tools I use to build scalable, high-performance web applications.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === cat.key
                ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-500/20 scale-105'
                : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tech Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTech.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className="group relative bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm flex flex-col justify-between overflow-hidden"
            >
              {/* Top Accent Line on Hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-blue-400 group-hover:text-teal-300 group-hover:bg-blue-500/10 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  {item.badge && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-teal-400" />
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 uppercase tracking-wider font-semibold">
                <span>Category</span>
                <span className="text-slate-300">{item.category}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};