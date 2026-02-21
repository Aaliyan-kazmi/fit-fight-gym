import React from 'react';
import { motion } from 'motion/react';
import { TRAINERS } from '../constants';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Trainers = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h1 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
            The Experts
          </h1>
          <h2 className="text-5xl md:text-7xl font-display">Meet Your Coaches</h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Our trainers are more than just instructors—they are mentors, fighters, and athletes dedicated to your success.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden group"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                
                {/* Social Links */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-center gap-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  {[
                    { icon: Instagram, href: '#' },
                    { icon: Facebook, href: '#' },
                    { icon: Twitter, href: '#' },
                  ].map(({ icon: Icon, href }, idx) => (
                    <a
                      key={idx}
                      href={href}
                      className="w-10 h-10 rounded-full bg-[#E18F08] flex items-center justify-center hover:bg-white hover:text-[#E18F08] transition-all"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Trainer Info */}
              <div className="p-8 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-3xl font-display">{trainer.name}</h3>
                  <p className="text-[#E18F08] text-xs uppercase tracking-widest font-bold">{trainer.specialty}</p>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{trainer.bio}</p>
                
                <div className="pt-4 border-t border-white/5">
                  <div className="flex justify-between text-xs uppercase tracking-widest text-white/40">
                    <span>Experience</span>
                    <span className="text-white">10+ Years</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Join the Team Card */}
          <div className="glass-card border-dashed border-2 border-white/10 flex flex-col items-center justify-center p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
              <span className="text-3xl font-display">+</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-display">Join Our Team</h3>
              <p className="text-sm text-white/60">Are you a certified coach? We are always looking for talent.</p>
            </div>
            <a
              href="mailto:careers@fitnfight.com"
              className="btn-secondary border border-[#E18F08] text-[#E18F08] hover:bg-[#E18F08] hover:text-white py-2 px-6 rounded-lg transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trainers;