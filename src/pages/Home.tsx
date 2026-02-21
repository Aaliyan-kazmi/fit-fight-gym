import React from "react"
import { motion } from "motion/react"
import {
  ArrowRight,
  Play,
  Users,
  Trophy,
  Zap,
  ShieldCheck,
  MessageCircle,
} from "lucide-react"
import { Link } from "react-router-dom"
import { SERVICES, TRAINERS } from "../constants"
import LeadForm from "../components/LeadForm"

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-auto flex items-center mt-[100px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544033527-b192daee1f5b?q=80&w=2000&auto=format&fit=crop"
            alt="Gym Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative mt-10 mb-5 z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#663f00] text-[#E18F08] border border-[#E18F08]/20 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3" />
              Unleash Your Inner Fighter
            </div>
            <h1 className="text-6xl md:text-8xl font-display leading-[0.9] tracking-tighter">
              FIT <span className="text-[#E18F08]">N</span> FIGHT <br />
              <span className="text-[#FFFEF9]">OFFICIAL</span>
            </h1>
            <p className="text-lg text-white/60 max-w-lg leading-relaxed">
              Experience the most intense boxing and strength training in the
              city. Professional coaching, elite equipment, and a community that
              pushes you to be your best.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="btn-primary bg-[#E18F08] text-[#FFFEF9]">
                Join Now <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative">
            <div className="relative z-10">
              <img
                src="https://scontent.fkhi16-1.fna.fbcdn.net/v/t39.30808-6/608145370_1260247526122448_7613332621814518047_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=rCwXTao4-M8Q7kNvwFZ5_0S&_nc_oc=Adm0xLIypZHyCvOF2Og3Y-wPZUNp0PqPKBgFQqSGwFNQ2BPYeN8WqJ6aeRZCVq7ZhWw&_nc_zt=23&_nc_ht=scontent.fkhi16-1.fna&_nc_gid=qgMuWA3KHpF3aKzGXxG3BQ&oh=00_AfuSbV3O33lD3d7KnflNztjGAg7MOdY_LHcvG4Xj7t7BnA&oe=699F3E27"
                alt="Boxing Training"
                className="w-full rounded-3xl ml-[-10px] pl-5  pr-5 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass-card p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E18F08] flex items-center justify-center">
                    <Play className="w-5 h-5 fill-[#FFFEF9]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase">
                      Watch Our Story
                    </p>
                    <p className="text-xs text-white/60">See how we train</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#E18F08]/20 blur-3xl rounded-full -z-10" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#E18F08]/10 blur-3xl rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#E18F08] text-[#FFFEF9]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Active Members", value: "500+" },
            { label: "Expert Coaches", value: "12" },
            { label: "Training Programs", value: "15+" },
            { label: "Success Stories", value: "1000+" },
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <p className="text-3xl md:text-4xl font-display font-bold">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-widest font-medium opacity-80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-brand-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
                Our Expertise
              </h2>
              <h3 className="text-4xl md:text-6xl font-display">
                Push Your Limits
              </h3>
            </div>
            <Link
              to="/services"
              className="text-[#E18F08] hover:text-white transition-colors flex items-center gap-2 uppercase tracking-widest text-sm font-bold">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="text-2xl font-display mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-white/60 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="btn-primary py-2 px-4 text-xs self-start opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
                Why Fit N Fight
              </h2>
              <h3 className="text-4xl md:text-6xl font-display">
                Built For The Bold
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Users,
                  title: "Elite Community",
                  desc: "Train with like-minded individuals who push you to your absolute limits.",
                },
                {
                  icon: Trophy,
                  title: "Expert Coaching",
                  desc: "Professional fighters and certified coaches with years of real-world experience.",
                },
                {
                  icon: ShieldCheck,
                  title: "Modern Facility",
                  desc: "Top-of-the-line boxing rings, heavy bags, and strength equipment.",
                },
                {
                  icon: Zap,
                  title: "Proven Results",
                  desc: "Our programs are designed to deliver visible and functional changes.",
                },
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 bg-[#E18F08]/10 rounded-xl flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-[#E18F08]" />
                  </div>
                  <h4 className="text-xl font-display">{item.title}</h4>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <LeadForm />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#E18F08]/5 blur-[100px] rounded-full" />
          </div>
        </div>
      </section>

      {/* Trainer Preview */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
              Meet The Team
            </h2>
            <h3 className="text-4xl md:text-6xl font-display">
              Professional Coaches
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {TRAINERS.map((trainer, i) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card overflow-hidden group">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 text-center space-y-2">
                  <h4 className="text-2xl font-display">{trainer.name}</h4>
                  <p className="text-[#E18F08] text-xs uppercase tracking-widest font-bold">
                    {trainer.specialty}
                  </p>
                  <p className="text-sm text-white/60">{trainer.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/trainers" className="btn-secondary">
              View All Trainers
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-dark border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "James Wilson",
                text: "The boxing classes here are on another level. I have never been in better shape.",
                role: "Member since 2023",
              },
              {
                name: "Elena Rodriguez",
                text: "Coach Mike really knows how to motivate you. The community is so supportive.",
                role: "Member since 2022",
              },
              {
                name: "David Chen",
                text: "Best gym in the city. The equipment is top notch and the atmosphere is electric.",
                role: "Member since 2024",
              },
            ].map((t, i) => (
              <div key={i} className="glass-card p-8 space-y-4 italic">
                <p className="text-white/80">"{t.text}"</p>
                <div className="not-italic">
                  <p className="font-bold text-[#E18F08]">{t.name}</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/15551234567"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  )
}

export default Home
