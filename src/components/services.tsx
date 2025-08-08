"use client"

import { Monitor, Smartphone, Palette, PenTool, ArrowRight } from 'lucide-react'
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

const Services = () => {
  const services = [
    {
      icon: <Monitor size={24} />,
      title: "Web design",
      description: "Web design is the process of designing..."
    },
    {
      icon: <Monitor size={24} />,
      title: "web development",
      description: "Web development is the process of building, programming..."
    },
    {
      icon: <Smartphone size={24} />,
      title: "App development",
      description: "App development is the process of building, programming..."
    },
  ]

  return (
    <section id="services" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-lg mb-4">What i offers</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            My services
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            I am a full stack ai developer from Multan, Pakistan with 1.5 years of experience in multiple 
            companies like Cyberify, CodeAlpha.
          </p>
        </div>

        {/* Services Grid */}
        <div className={cn("grid md:grid-cols-2 lg:grid-cols-3 gap-6 py-10")}>
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              className="relative group block p-2 h-full w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className={cn(
                "rounded-2xl h-full w-full p-8 overflow-hidden bg-gray-50 relative z-20 border border-transparent group-hover:border-slate-700 transition-all duration-300"
              )}>
                <motion.div 
                  className="relative z-50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                >
                  {/* Icon */}
                  <motion.div 
                    className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white mb-6"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-black mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Read More Link */}
                  <motion.button 
                    className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors duration-200"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <span>Read more</span>
                    <ArrowRight size={16} />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
