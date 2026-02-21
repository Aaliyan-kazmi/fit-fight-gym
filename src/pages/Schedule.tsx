import React from "react"
import { motion } from "motion/react"
import { SCHEDULE } from "../constants"
import { Clock, User } from "lucide-react"
import { Link } from "react-router-dom"

const Schedule = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
              Class Times
            </h1>
            <h2 className="text-5xl md:text-7xl font-display">
              Weekly Schedule
            </h2>
            <p className="text-lg text-white/60 leading-relaxed">
              Find the perfect time to train. We offer classes from early
              morning to late evening to fit your busy lifestyle.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn-primary bg-[#E18F08] text-white hover:bg-[#c77d06] transition-colors py-3 px-6 rounded-lg">
            Book A Class
          </Link>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SCHEDULE.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden">
              <div className="bg-[#E18F08] p-4 text-center">
                <h3 className="text-xl font-display tracking-widest text-white">
                  {day.day}
                </h3>
              </div>
              <div className="p-6 space-y-6">
                {day.classes.map((cls, idx) => (
                  <div key={idx} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-[#E18F08]/20 transition-colors">
                      <Clock className="w-5 h-5 text-[#E18F08]" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg leading-tight">
                          {cls.name}
                        </h4>
                        <span className="text-xs font-mono text-white/40">
                          {cls.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <User className="w-3 h-3 text-[#E18F08]" />
                        <span>{cls.trainer}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra Info Section */}
        <div className="mt-20 glass-card p-12 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-3xl font-display">Don't See Your Time?</h3>
            <p className="text-white/60">
              We also offer 24/7 gym access for premium members and private
              personal training sessions by appointment.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-secondary border border-[#E18F08] text-[#E18F08] hover:bg-[#E18F08] hover:text-white py-2 px-6 rounded-lg transition-colors">
              Inquire About PT
            </Link>
            <Link
              to="/contact"
              className="btn-primary bg-[#E18F08] text-white hover:bg-[#c77d06] py-2 px-6 rounded-lg transition-colors">
              Get Membership
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Schedule
