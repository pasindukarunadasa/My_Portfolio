import React from 'react';
import { MapPin, Mail, Phone, GraduationCap, Languages, Users, Briefcase, ChevronRight, UserCheck } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase tracking-wider mb-3">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Driven by Technology, <span className="text-gradient">Grounded in Strategy</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A comprehensive view of my academic journey, background, and aspirations at the University of Kelaniya.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Bio Card */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-cyan-500" />
              <span>Academic & Personal Overview</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              I am an enthusiastic undergraduate currently in my <strong className="text-cyan-500">2nd Year</strong> pursuing a <strong className="text-slate-900 dark:text-slate-100 font-semibold">BSc (Hons) in Management and Information Technology</strong> at the Department of Industrial Management, Faculty of Science, University of Kelaniya.
            </p>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              My degree program uniquely blends modern computing skills—including software programming, database architecture, and web development—with strategic business analysis, project management, and operations optimization. I am eager to apply this dual domain knowledge to real-world technical projects and organizational challenges.
            </p>

            {/* Club / Community Involvement */}
            <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-cyan-500" />
                <span>Community & Youth Leadership</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Active member of the <strong className="text-slate-900 dark:text-slate-100 font-semibold">Samansirigama Lion Youth Club</strong>, organizing social campaigns, community welfare drives, and collaborative youth projects in Ratnapura.
              </p>
            </div>

            {/* Academic References */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm mb-4">
                <UserCheck className="w-4 h-4 text-cyan-500" />
                <span>Academic & Professional References</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalDetails.references.map((ref, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                    <h5 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{ref.name}</h5>
                    <p className="text-xs text-cyan-500 font-medium">{ref.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{ref.organization}</p>
                    <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 space-y-0.5">
                      <p>Phone: {ref.phone}</p>
                      <p>Email: {ref.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Quick Info Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Info Grid */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                Quick Info Grid
              </h3>

              <div className="space-y-4">
                
                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 mt-1 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Address / Location</h4>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-200">{personalDetails.address}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 mt-1 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Email Address</h4>
                    <a href={`mailto:${personalDetails.email}`} className="text-sm font-bold text-cyan-500 hover:underline break-all">
                      {personalDetails.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500 mt-1 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Contact Phone</h4>
                    <a href={`tel:${personalDetails.phoneRaw}`} className="text-sm font-bold text-slate-900 dark:text-slate-200 hover:text-cyan-500">
                      {personalDetails.phone}
                    </a>
                  </div>
                </div>

                {/* Languages */}
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500 mt-1 shrink-0">
                    <Languages className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Languages</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {personalDetails.languages.map((lang, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {lang.name} <span className="text-[10px] text-slate-500">({lang.level})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Download Resume Box */}
            <div className="rounded-3xl p-6 bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-xl shadow-cyan-500/20">
              <h4 className="text-lg font-extrabold mb-1">Need a Copy of my CV?</h4>
              <p className="text-xs text-cyan-100 mb-4">
                Download my complete formal resume including detailed project summaries and academic highlights.
              </p>
              <a
                href={personalDetails.cvUrl}
                download="Pasindu_Maduranga_CV.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold bg-white text-slate-900 hover:bg-slate-100 transition-colors text-sm shadow-md"
              >
                <span>Download Official CV (PDF)</span>
                <ChevronRight className="w-4 h-4 text-cyan-600" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
