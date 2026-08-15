import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

const Toast = ({ message, onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl bg-emerald-500 text-white shadow-2xl shadow-emerald-500/30 border border-emerald-400 animate-in slide-in-from-bottom-5 duration-300">
      <CheckCircle2 className="w-6 h-6 shrink-0" />
      <div>
        <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
        <p className="text-xs text-emerald-100">{message}</p>
      </div>
      <button 
        onClick={onClose}
        className="p-1 rounded-lg hover:bg-emerald-600 transition-colors ml-2"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
