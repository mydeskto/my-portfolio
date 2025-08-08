"use client"

import { Mail, Github, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BackgroundLines } from "@/components/ui/background-lines"
const Footer = () => {
  const socialLinks = [
    { name: "GitHub", icon: <Github size={20} />, to: "https://github.com/mydeskto" },
    { name: "LinkedIn", icon: <Linkedin size={20} />, to: "#" },
    { name: "Twitter", icon: <Twitter size={20} />, to: "#" }
  ]

  const footerLinks = [
    { name: "Terms of Services", to: "/terms" },
    { name: "Privacy Policy", to: "/privacy" },
    { name: "Connect with me", to: "/contact" }
  ]

  return (

      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
                <BackgroundLines className="max-h-fit bg-white relative overflow-hidden" svgOptions={{ duration: 8 }}>


            <div className="md:col-span-2">
              <Link to="/" className="text-2xl font-bold text-black mb-4 inline-block">
                Shahzad<span className="text-pink-500">.</span>
              </Link>
              <p className="text-gray-600 mb-6 max-w-md leading-relaxed">
                full stack ai web developer based in Multan, Pakistan with 1.5 years of experience
                creating beautiful and functional digital experiences.
              </p>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <Mail size={16} />
                <span>shahzadamjad316@gmail.com</span>
              </div>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.to}
                    target='_blank'
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
                </BackgroundLines>


            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-black mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-gray-600 hover:text-black transition-colors duration-200">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-me" className="text-gray-600 hover:text-black transition-colors duration-200">
                    About me
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-gray-600 hover:text-black transition-colors duration-200">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/my-work" className="text-gray-600 hover:text-black transition-colors duration-200">
                    My work
                  </Link>
                </li>

                <li>
                  <Link to="/testimonials" className="text-gray-600 hover:text-black transition-colors duration-200">
                    Testimonials
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-black mb-4">Services</h3>
              <ul className="space-y-3">
                <li>
                  <span className="text-gray-600">Web Design</span>
                </li>
                <li>
                  <span className="text-gray-600">Web Application</span>
                </li>
                <li>
                  <span className="text-gray-600">Mobile App</span>
                </li>
                <li>
                  <span className="text-gray-600">Graphics Design</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm">
                © 2025 Shahzad Ali. All rights reserved.
              </p>
              <div className="flex gap-6">
                {footerLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-gray-500 hover:text-black transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

  )
}

export default Footer
