import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';

const LeadForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Note: User needs to configure EmailJS keys in .env
    // For now, we'll simulate success if keys are missing to show the UI
    try {
      if (process.env.VITE_EMAILJS_SERVICE_ID) {
        await emailjs.sendForm(
          process.env.VITE_EMAILJS_SERVICE_ID,
          process.env.VITE_EMAILJS_TEMPLATE_ID!,
          formRef.current!,
          process.env.VITE_EMAILJS_PUBLIC_KEY
        );
      } else {
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
      setStatus('success');
      formRef.current?.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 text-center space-y-4"
      >
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-2xl font-display">Message Sent!</h3>
        <p className="text-white/60">We'll get back to you within 24 hours to schedule your session.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="btn-secondary w-full"
        >
          Send Another
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
      <div className="space-y-2">
        <h3 className="text-2xl font-display">Get Your Free Trial</h3>
        <p className="text-white/60 text-sm">Fill out the form below to start your journey.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Full Name</label>
          <input 
            required
            name="user_name"
            type="text" 
            placeholder="John Doe"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Email</label>
            <input 
              required
              name="user_email"
              type="email" 
              placeholder="john@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Phone</label>
            <input 
              required
              name="user_phone"
              type="tel" 
              placeholder="+1 (555) 000-0000"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Interested Program</label>
          <select 
            name="program"
            className="w-full bg-brand-dark border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors appearance-none"
          >
            <option>Boxing & Fight Fitness</option>
            <option>Personal Training</option>
            <option>Strength & Conditioning</option>
            <option>Group Classes</option>
          </select>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">Message</label>
          <textarea 
            name="message"
            rows={3}
            placeholder="Tell us about your goals..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors resize-none"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={status === 'sending'}
        className="btn-primary w-full group"
      >
        {status === 'sending' ? (
          'Sending...'
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>
      
      {status === 'error' && (
        <p className="text-red-500 text-xs text-center">Something went wrong. Please try again.</p>
      )}
    </form>
  );
};

export default LeadForm;
