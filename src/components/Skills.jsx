import React, { useState } from 'react';
import { 
  Code2, Atom, Server, Layout, Database, Cpu, Coffee, Box, 
  FolderKanban, TrendingUp, Workflow, Target, CheckSquare, 
  GitBranch, Terminal, Cloud, FileText, Users, Brain, MessageSquare, Award,
  Sparkles
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  Code2, Atom, Server, Layout, Database, Cpu, Coffee, Box,
  FolderKanban, TrendingUp, Workflow, Target, CheckSquare,
  GitBranch, Terminal, Cloud, FileText, Users, Brain, MessageSquare, Award
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsData.skills
    : skillsData.skills.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase tracking-wider mb-3">
            Core Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="text-gradient">Capabilities</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A balanced skill matrix spanning technical software development, database systems, and strategic IT project management.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillsData.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/25 scale-105'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSkills.map((skill, idx) => {
            const IconComponent = iconMap[skill.icon] || Sparkles;
            return (
              <div 
                key={idx}
                className="glass-card p-5 rounded-2xl group hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    {skill.category.split(' ')[0]}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>

                  {/* Level Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-500 dark:text-slate-400">Proficiency</span>
                      <span className="text-cyan-500 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-400 group-hover:from-cyan-400 group-hover:to-emerald-400 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
