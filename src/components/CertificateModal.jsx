import React from 'react';
import { X, ExternalLink, Download, ShieldCheck, Calendar, Award } from 'lucide-react';

const CertificateModal = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card Container */}
      <div 
        className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900 text-white relative animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-slate-800/80 border-b border-slate-700 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Verified Certificate</span>
              <h3 className="text-xl font-bold text-white">{certificate.title}</h3>
              <p className="text-xs text-slate-400">{certificate.issuer}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Certificate Code & Verification Banner */}
          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-cyan-300 font-semibold">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span>Certificate Code: <strong className="text-white font-mono">{certificate.code}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Calendar className="w-4 h-4" />
              <span>Issued: {certificate.date}</span>
            </div>
          </div>

          {/* Certificate Summary */}
          <div>
            <h4 className="text-sm font-bold text-slate-300 mb-2">Credential Summary</h4>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
              {certificate.description}
            </p>
          </div>

          {/* Competencies Covered */}
          <div>
            <h4 className="text-sm font-bold text-slate-300 mb-2">Key Competencies Verified</h4>
            <div className="flex flex-wrap gap-2">
              {certificate.skillsCovered.map((skill, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-800 text-cyan-400 border border-slate-700">
                  ✓ {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Document Download & View Actions */}
          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
            <a
              href={certificate.pdfUrl}
              download={`${certificate.title.replace(/\s+/g, '_')}_Certificate.pdf`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 shadow-lg shadow-cyan-500/25 transition-all text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Certificate (PDF)</span>
            </a>

            {certificate.verifyUrl ? (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all text-sm"
              >
                <span>Verify Online</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all text-sm"
              >
                <span>Preview Document</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};

export default CertificateModal;
