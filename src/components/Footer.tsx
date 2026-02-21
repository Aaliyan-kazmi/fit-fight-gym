import React from "react"
import { Link } from "react-router-dom"
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Dumbbell,
} from "lucide-react"
import footerLogo from "../assets/logo.jpg"

const Footer = () => {
  return (
    <footer className="bg-brand-dark pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div>
              <img src={footerLogo} alt="" className="h-[130px]" />
            </div>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            The ultimate destination for boxing, strength, and functional
            fitness. Join our community and unleash your inner fighter.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/fitnfightofficial"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E18F08] transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E18F08] transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-display mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li>
              <Link
                to="/services"
                className="hover:text-[#E18F08] transition-colors">
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/trainers"
                className="hover:text-[#E18F08] transition-colors">
                Our Trainers
              </Link>
            </li>
            <li>
              <Link
                to="/schedule"
                className="hover:text-[#E18F08] transition-colors">
                Class Schedule
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#E18F08] transition-colors">
                Membership
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-display mb-6">Contact Us</h4>
          <ul className="space-y-4 text-white/60 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#E18F08]" />
              <span>0335 0240684</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#E18F08]" />
              <span>m.a.k.anasfitness@gmail.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#E18F08] mt-1" />
              <span>Karachi, Pakistan</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-display mb-6">Newsletter</h4>
          <p className="text-white/60 text-sm mb-4">
            Get the latest training tips and gym updates.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-[#E18F08]"
            />
            <button className="bg-[#E18F08] px-4 py-2 rounded-lg hover:bg-[#c77d06] transition-colors">
              Go
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-white/40 text-xs">
        <p>
          &copy; {new Date().getFullYear()} Fit & Fight Gym and Boxing Club. All
          rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
