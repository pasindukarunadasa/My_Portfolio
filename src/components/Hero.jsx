import React, { useState, useEffect } from 'react';
import { Download, Mail, ArrowRight, ShieldCheck, MapPin, GraduationCap, Award, ChevronDown } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const roles = personalDetails.roles;
    const currentRole = roles[currentRoleIndex];

    const typeSpeed = isDeleting ? 40 : 80;
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText === currentRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Ambient background glow elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-card border border-cyan-500/40 text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-6 shadow-xl shadow-cyan-500/10">
              <span className="w-4 h-4 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="w-4 h-4 rounded-full bg-emerald-500 -ml-7"></span>
              <span className="text-slate-800 dark:text-slate-100">Hello, I'm</span>
              <span className="text-gradient font-black">{personalDetails.name}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-4">
              Building the Future of <br />
              <span className="text-gradient">Digital Systems & Tech</span>
            </h1>

            {/* Dynamic Typing Subhead */}
            <div className="h-12 flex items-center mb-6">
              <span className="text-lg sm:text-2xl font-bold text-slate-700 dark:text-slate-300">
                {displayedText}
              </span>
              <span className="w-0.5 h-7 bg-cyan-400 ml-1 animate-pulse"></span>
            </div>

            {/* 2-Sentence Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-2xl">
              I am a 2nd-year undergraduate pursuing a <strong className="text-slate-900 dark:text-slate-200 font-semibold">BSc. (Hons) in Management & Information Technology</strong> at the Department of Industrial Management, University of Kelaniya. I bridge management strategies with software technology to deliver impactful digital solutions.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href={personalDetails.cvUrl}
                download="Pasindu_Maduranga_CV.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-800 dark:text-slate-200 glass-card hover:border-cyan-500 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5 text-cyan-400" />
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 ml-1 text-cyan-400" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800/80 w-full">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Institution</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">Uni. of Kelaniya</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Degree Stream</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">BSc Hons MIT</p>
                </div>
              </div>

              <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Location</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">Ratnapura, SL</p>
                </div>
              </div>
            </div>

          </div>

          {/* Avatar / Card Right Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-xs sm:max-w-sm">
              
              {/* Outer Glowing Gradient Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 opacity-70 blur-lg group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>

              {/* Card Body */}
              <div className="relative rounded-3xl glass-card p-4 overflow-hidden border border-slate-200 dark:border-slate-800">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-slate-800">
                  <img
                    src={personalDetails.avatarUrl}
                    alt={personalDetails.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Status Overlay Badge */}
                  <div className="absolute top-3 right-3 glass-card px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>2nd Year MIT</span>
                  </div>
                </div>

                {/* Profile Meta info */}
                <div className="space-y-1 text-center">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {personalDetails.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Department of Industrial Management
                  </p>
                  
                  {/* Tech stack mini pills */}
                  <div className="flex flex-wrap justify-center gap-1.5 pt-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
                      C++ / Java
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      React & Node
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/10 text-sky-500 border border-sky-500/20">
                      Project Mgmt
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12">
          <a href="#about" className="p-2 rounded-full glass-card hover:text-cyan-400 transition-colors animate-bounce">
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
