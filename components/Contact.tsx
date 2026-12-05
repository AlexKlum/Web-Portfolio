
import React, { useState, useRef, useEffect } from 'react';
import RevealOnScroll from './RevealOnScroll';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Automatically dismiss the popup after 5 seconds
  useEffect(() => {
    if (submitStatus !== 'idle') {
      const timer = setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [submitStatus]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // My EmailJS credentials
    const SERVICE_ID = "service_jna8q9m";
    const TEMPLATE_ID = "template_ey1gvju";
    const PUBLIC_KEY = "QCCnoh5kr6EnJpF2I";

    if (form.current) {
      emailjs
        .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
          publicKey: PUBLIC_KEY,
        })
        .then(
          () => {
            setSubmitStatus('success');
            setFormData({ name: '', email: '', message: '' });
          },
          (error) => {
            console.error('FAILED...', error.text);
            setSubmitStatus('error');
          }
        )
        .finally(() => {
          setIsSubmitting(false);
        });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
      <RevealOnScroll>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-amber-400 mx-auto rounded-full"></div>
          <p className="text-slate-400 mt-6 max-w-lg mx-auto">
            My inbox is always open.
          </p>
        </div>
      </RevealOnScroll>

      <div className="max-w-2xl mx-auto">
        <RevealOnScroll>
          {/* Contact Form */}
          <form 
            ref={form}
            onSubmit={handleSubmit}
            className="bg-slate-900/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-slate-800 shadow-2xl space-y-6"
          >
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">Name</label>
              <input 
                type="text" 
                id="name"
                name="from_name" // Required for EmailJS template variable {{from_name}}
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-amber-400 outline-none transition-all placeholder:text-slate-600"
                placeholder="Your Name"
              />
            </div>
            
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                id="email"
                name="from_email" // Required for EmailJS template variable {{from_email}}
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-amber-400 outline-none transition-all placeholder:text-slate-600"
                placeholder="Your Email"
              />
            </div>
            
            {/* Message Input */}
            <div>
              <label htmlFor="message" className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">Message</label>
              <textarea 
                id="message"
                name="message" // Required for EmailJS template variable {{message}}
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:border-amber-400 outline-none transition-all placeholder:text-slate-600 resize-none"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            
            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full relative overflow-hidden group bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 rounded-xl shadow-xl shadow-indigo-600/20 transform transition-all active:scale-95 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <span className="relative z-10">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </span>
              {!isSubmitting && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-[radial-gradient(circle,rgba(255,255,255,0.3)_0%,transparent_70%)] rounded-full group-hover:w-96 group-hover:h-96 transition-all duration-500 ease-out"></div>
              )}
            </button>

            {/* Social Links */}
            <div className="pt-8 border-t border-slate-800 flex flex-col items-center">
              <p className="text-slate-500 text-sm mb-4">Or connect with me on:</p>
              <div className="flex space-x-6 text-slate-400">
                
                {/* GitHub Link */}
                <a 
                  href="https://github.com/AlexKlum" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors" 
                  title="GitHub"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.412-4.041-1.412-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.805.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                
                {/* LinkedIn Link */}
                <a 
                  href="https://www.linkedin.com/in/alexander-klum/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-400 transition-colors" 
                  title="LinkedIn"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>
          </form>
        </RevealOnScroll>
      </div>

      {/* Success/Error Popup Notification */}
      {submitStatus !== 'idle' && (
        <div 
            className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 p-6 rounded-xl shadow-2xl border backdrop-blur-xl flex items-center space-x-4 animate-slide-up ${
                submitStatus === 'success' 
                ? 'bg-slate-900/90 border-emerald-500/50 text-emerald-400' 
                : 'bg-slate-900/90 border-red-500/50 text-red-400'
            }`}
        >
            <div className={`p-2 rounded-full ${submitStatus === 'success' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
              {submitStatus === 'success' ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              )}
            </div>
            <div>
                <h4 className="font-bold text-white">
                    {submitStatus === 'success' ? 'Message Sent!' : 'Sending Failed'}
                </h4>
                <p className="text-sm text-slate-400">
                    {submitStatus === 'success' ? 'Thanks for reaching out.' : 'Please try again later.'}
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
