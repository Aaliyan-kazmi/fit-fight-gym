import React from "react"
import { motion } from "motion/react"
import { SERVICES } from "../constants"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const Services = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-16 space-y-4">
          <h1 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
            Our Programs
          </h1>
          <h2 className="text-5xl md:text-7xl font-display">
            Elite Training For Every Goal
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Whether you are stepping into the ring for the first time or looking
            to shatter your personal records, our specialized programs are
            designed to get you there.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-24">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}>
              {/* Image */}
              <div className="flex-1 w-full">
                <div className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#E18F08]/10 mix-blend-overlay" />
                </div>
              </div>

              {/* Text & Features */}
              <div className="flex-1 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-4xl font-display">{service.title}</h3>
                  <p className="text-white/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-4">
                  {[
                    "Professional Coaching",
                    "Customized Training Plans",
                    "All Experience Levels Welcome",
                    "Modern Equipment",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#E18F08]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <div className="flex gap-4">
                  <Link
                    to="/contact"
                    className="btn-primary bg-[#E18F08] text-white hover:bg-[#c77d06] transition-colors py-2 px-4 rounded-lg flex items-center">
                    Book A Session <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
  