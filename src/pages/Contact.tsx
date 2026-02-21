import React from "react"
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  MessageCircle,
} from "lucide-react"
import LeadForm from "../components/LeadForm"

const Contact = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Column - Info */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h1 className="text-[#E18F08] text-sm font-bold uppercase tracking-[0.3em]">
                Contact Us
              </h1>
              <h2 className="text-5xl md:text-7xl font-display">
                Get In Touch
              </h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Ready to start your transformation? Visit us at the gym or send
                us a message and we'll get you started with a free trial
                session.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  title: "Our Location",
                  text: "Karachi, Pakistan",
                },
                {
                  icon: Phone,
                  title: "Phone Number",
                  text: "03350240684",
                },
                {
                  icon: Mail,
                  title: "Email Address",
                  text: "m.a.k.anasfitness@gmail.com",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#E18F08]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-[#E18F08]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display mb-1">{item.title}</h4>
                    <p className="text-white/60">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-display">Follow Our Progress</h4>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com/fitnfightofficial/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary border border-[#E18F08] text-[#E18F08] hover:bg-[#E18F08] hover:text-white py-3 px-6 rounded-lg flex items-center gap-2 transition-colors">
                  <Facebook className="w-4 h-4" /> Facebook
                </a>
                <a
                  href="#"
                  className="btn-secondary border border-[#E18F08] text-[#E18F08] hover:bg-[#E18F08] hover:text-white py-3 px-6 rounded-lg flex items-center gap-2 transition-colors">
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </div>
            </div>

            {/* WhatsApp Chat */}
            <div className="pt-8">
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-2xl transition-all">
                <MessageCircle className="w-6 h-6" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column - Lead Form & Map */}
          <div className="space-y-8">
            <LeadForm />

            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 transition-all duration-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153224!3d-37.81036477975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce6e0!2zTWVsYm91cm5lIFZJQywgQXVzdHJhbGlh!5e0!3m2!1sen!2sus!4v1614321234567!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
