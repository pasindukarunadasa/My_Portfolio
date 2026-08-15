import React, { useState } from 'react';
import { Award, Download, Eye, ShieldCheck, ExternalLink, Calendar } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';
import CertificateModal from './CertificateModal';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase tracking-wider mb-3">
            Verified Accomplishments
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certificates & <span className="text-gradient">Credentials</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Professional certifications in IT Project Management, Business Analysis, and Agile Trello team workflows.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificatesData.map((cert) => (
            <div 
              key={cert.id}
              className="glass-card-interactive rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Header Tag & Issuer */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-r ${cert.badgeColor} text-white shadow-md`}>
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                    {cert.code}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                  {cert.title}
                </h3>

                {/* Issuer & Date */}
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold mb-4">
                  <span className="text-cyan-500 font-bold">{cert.issuer}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {cert.date}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {cert.description}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skillsCovered.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <Eye className="w-4 h-4 text-cyan-500" />
                  <span>View Details</span>
                </button>

                <a
                  href={cert.pdfUrl}
                  download={`${cert.title.replace(/\s+/g, '_')}_Certificate.pdf`}
                  className="inline-flex items-center justify-center p-2.5 rounded-xl text-white bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
                  title="Download Certificate PDF"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Certificate Modal */}
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />

      </div>
    </section>
  );
};

export default Certificates;
