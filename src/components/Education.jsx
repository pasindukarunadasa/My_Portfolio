import React from 'react';
import { GraduationCap, Calendar, CheckCircle2, Building2, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase tracking-wider mb-3">
            Academic Pathway
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education <span className="text-gradient">& Milestones</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            My formal education timeline from secondary schooling to university degree study at the University of Kelaniya.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical Node Line */}
          <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-sky-500 to-slate-700/30"></div>

          <div className="space-y-12">
            {educationData.map((item, idx) => (
              <div 
                key={idx}
                className={`relative flex flex-col sm:flex-row items-start ${
                  idx % 2 === 0 ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Node Marker Circle */}
                <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 border-2 border-cyan-500 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/20">
                  {item.current ? (
                    <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping"></span>
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  )}
                </div>

                {/* Content Box */}
                <div className={`w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0 ${
                  idx % 2 === 0 ? 'sm:mr-auto sm:pr-4 text-left' : 'sm:ml-auto sm:pl-4 text-left'
                }`}>
                  <div className={`glass-card p-6 sm:p-7 rounded-3xl relative ${
                    item.current ? 'border-cyan-500/50 shadow-cyan-500/10' : ''
                  }`}>
                    
                    {/* Period Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>

                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        item.current 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    {/* Degree Title */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug mb-1">
                      {item.title}
                    </h3>

                    {/* Institution */}
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-cyan-500 mb-2">
                      <Building2 className="w-4 h-4" />
                      <span>{item.institution}</span>
                    </div>

                    {item.department && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
                        {item.department}
                      </p>
                    )}

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Highlight Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                      {item.highlights.map((hl, hIdx) => (
                        <span key={hIdx} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300">
                          {hl}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
