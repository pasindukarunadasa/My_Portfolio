import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Download, Sparkles, AlertCircle } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const Contact = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message cannot be empty';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast(`Thank you ${formData.name}, your message has been transmitted! I will respond promptly.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-500 text-xs font-bold uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Connect & <span className="text-gradient">Collaborate</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Have an opportunity, internship offer, or project inquiry? Feel free to reach out directly or send a message below.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-cyan-500" />
                <span>Contact Details</span>
              </h3>

              {/* Email Card */}
              <a
                href={`mailto:${personalDetails.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="p-3.5 rounded-xl bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Email Address</h4>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors truncate">
                    {personalDetails.email}
                  </p>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${personalDetails.phoneRaw}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Direct Phone</h4>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-500 transition-colors">
                    {personalDetails.phone}
                  </p>
                </div>
              </a>

              {/* Address Card */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <div className="p-3.5 rounded-xl bg-sky-500/10 text-sky-500 mt-0.5">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Location</h4>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {personalDetails.address}
                  </p>
                </div>
              </div>

            </div>

            {/* Resume Callout Banner */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mb-3">
                  Formal Document
                </span>
                <h4 className="text-xl font-extrabold text-white mb-2">Download Resume / CV</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Access the complete PDF version of my resume formatted for academic and professional review.
                </p>
                <a
                  href={personalDetails.cvUrl}
                  download="Pasindu_Maduranga_CV.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 shadow-lg shadow-cyan-500/25 transition-all text-sm w-full"
                >
                  <Download className="w-4 h-4 animate-bounce" />
                  <span>Download Complete Resume (PDF)</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Send a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name Field */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm focus:outline-none transition-all ${
                      errors.name 
                        ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm focus:outline-none transition-all ${
                      errors.email 
                        ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                        : 'border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject Field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship / Collaboration Inquiry"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm focus:outline-none transition-all ${
                    errors.subject 
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                      : 'border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.subject}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message details here..."
                  className={`w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm focus:outline-none transition-all resize-none ${
                    errors.message 
                      ? 'border-red-500 focus:ring-2 focus:ring-red-500/20' 
                      : 'border-slate-200 dark:border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-extrabold text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
