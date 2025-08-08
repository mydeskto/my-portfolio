"use client"

import { useState } from "react"
import { Menu, X, Moon, ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from "react-router-dom"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About me", href: "/about-me" },
    { name: "Services", href: "/services" },
    { name: "My work", href: "/my-work" },
    { name: "Testimonials", href: "/testimonials" }
  ]

  const isActive = (href: string) => {
    return pathname === href
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-black hover:opacity-80 transition-opacity duration-200">
            Shahzad<span className="text-pink-500">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`transition-colors duration-300 ${
                  isActive(item.href) 
                    ? 'text-black font-medium' 
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200">
              <Moon size={20} className="text-gray-600" />
            </button>
            <Link 
              to="/contact"
              className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-700 transition-colors duration-300 flex items-center gap-2"
            >
              Connect
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <nav className="space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block py-2 transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-black font-medium'
                      : 'text-gray-600 hover:text-black'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/contact"
                className="block w-full bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors duration-300 text-center mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Connect
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
