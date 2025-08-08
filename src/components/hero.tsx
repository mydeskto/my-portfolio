"use client"

import { ArrowRight, Download } from 'lucide-react'

import { BackgroundLines } from "@/components/ui/background-lines"
import { motion } from "motion/react"
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <BackgroundLines className="min-h-screen flex items-center bg-white relative overflow-hidden" svgOptions={{ duration: 8 }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        {/* Floating Profile Images with Animation */}
        <motion.div 
          className="absolute top-32 left-8 w-16 h-16 rounded-full overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1,
            y: [0, -20, 0],
            transition: {
              y: {
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut"
              }
            }
          }}
          transition={{ delay: 0.5 }}
        >
          <img
            src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
            alt="Profile"
            width={64}
            height={64}
            className="object-cover"
          />
        </motion.div>
        
        <motion.div 
          className="absolute top-72 left-16 md:left-46 w-12 h-12 rounded-full overflow-hidden shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1,
            scale: 1,
            y: [0, -15, 0],
            transition: {
              y: {
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
                delay: 0.5
              }
            }
          }}
          transition={{ delay: 0.7 }}
        >
          <img
            src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
            alt="Profile"
            width={48}
            height={48}
            className="object-cover"
          />
        </motion.div>

        <motion.div 
          className="absolute top-40 right-8 flex items-center bg-black rounded-full px-3 py-1 shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ 
            opacity: 1,
            x: 0,
            y: [0, -25, 0],
            transition: {
              y: {
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1
              }
            }
          }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
              <img
                src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
                alt="Profile"
                width={32}
                height={32}
                className="object-cover"
              />
            </div>
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white">
              <img
                src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
                alt="Profile"
                width={32}
                height={32}
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="absolute bottom-64 right-8 md:bottom-32 md:right-16 w-14 h-14 rounded-full overflow-hidden shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ 
            opacity: 1,
            y: [0, -30, 0],
            transition: {
              y: {
                repeat: Infinity,
                duration: 4.5,
                ease: "easeInOut",
                delay: 1.5
              }
            }
          }}
          transition={{ delay: 1.1 }}
        >
          <img
            src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
            alt="Profile"
            width={56}
            height={56}
            className="object-cover"
          />
        </motion.div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Profile Image */}
          <motion.div 
            className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-8 shadow-lg"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
          >
            <img
              src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=48&width=48"
              alt="Shahzad ALi"
              width={128}
              height={128}
              className="object-cover"
            />
          </motion.div>

          {/* Greeting */}
          <motion.div 
            className="flex items-center justify-center gap-2 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="text-xl text-gray-600">Hi! I'm Shahzad ALi</span>
            <motion.span 
              className="text-2xl"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ delay: 0.5, duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
            >
              👋
            </motion.span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            className="text-4xl lg:text-6xl font-semibold text-black leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Full Stack web developer
            </motion.span>
            <br />
            <motion.span
            className="text-3xl lg:text-6xl font-semibold text-black leading-tight mb-6"

              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.5 }}
            >
              based in Multan,Pakistan.
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            I am a full stack ai  developer from multan, pakistan with 1.5 years of experience in multiple 
            companies like Cyberify, CodeAlpha.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact"
                className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors duration-300 flex items-center justify-center gap-2 group"
              >
                connect with me
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
            
            <motion.button 
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:border-black hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a target='_blank' href="https://drive.google.com/file/d/1E4cUSjybFNTClJE0bkw8o1zMkZitWZn0/view?usp=drive_link">my resume</a>
              
              <Download size={20} className="group-hover:translate-y-1 transition-transform duration-300" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </BackgroundLines>
  )
}

export default Hero
