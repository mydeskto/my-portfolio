"use client"

import { Code, GraduationCap, Briefcase } from 'lucide-react'
import { motion } from "motion/react"
import { CometCard } from './ui/comet-card'

const About = () => {
  const tools = [
    { name: "Figma", icon: "🎨" },
    { name: "Firebase", icon: "🔥" },
    { name: "Node.js", icon: "🟢" },
    { name: "Figma", icon: "🎨" },
    { name: "Git", icon: "📦" }
  ]

  return (
    <section id="about-me" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-lg mb-4">Introduction</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            About me
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <CometCard>
              <motion.div 
                className="w-80 h-96 rounded-2xl overflow-hidden bg-gray-100"
                initial={{ filter: "grayscale(0.5)" }}
                whileHover={{ 
                  filter: "grayscale(0)",
                  transition: { duration: 0.3 }
                }}
              >
                <motion.img
                  src="https://i.postimg.cc/nhMxP6wd/profile.avif?height=400&width=320"
                  alt="Shahzad Ali"
                  width={320}
                  height={400}
                  className="w-full h-full object-cover transition-transform duration-700"
                  initial={{ scale: 1.05 }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.7, ease: "easeOut" }
                  }}
                  animate={{
                    scale: [1.05, 1.02, 1.05],
                    transition: {
                      duration: 8,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut"
                    }
                  }}
                />
              </motion.div>
            </CometCard>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <p className="text-lg text-gray-600 leading-relaxed">
              I am an experienced Full Stack AI Developer with over a decade of professional expertise in 
              the field. Throughout my career, I have had the privilege of collaborating with prestigious 
              organizations, contributing to their success and growth.
            </p>

            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <motion.div
                className="p-6 bg-gray-50 rounded-2xl relative group border border-transparent hover:border-slate-700 transition-all duration-500 hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
              >
                <motion.div 
                  className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Code size={20} className="text-white" />
                </motion.div>
                <h3 className="font-bold text-black mb-2">Languages</h3>
                <p className="text-gray-600 text-sm">
                 JavaScript, React Js, Nestjs ,  Nodejs , LangChain , LangGraph 
                </p>
              </motion.div>

              <motion.div
                className="p-6 bg-gray-50 rounded-2xl relative group border border-transparent hover:border-slate-700 transition-all duration-500 hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
              >
                <motion.div 
                  className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <GraduationCap size={20} className="text-white" />
                </motion.div>
                <h3 className="font-bold text-black mb-2">Education</h3>
                <p className="text-gray-600 text-sm">
                  Bs in Informotion Technology
                </p>
              </motion.div>

              <motion.div
                className="p-6 bg-gray-50 rounded-2xl relative group border border-transparent hover:border-slate-700 transition-all duration-500 hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
              >
                <motion.div 
                  className="w-10 h-10 bg-black rounded-lg flex items-center justify-center mb-4"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Briefcase size={20} className="text-white" />
                </motion.div>
                <h3 className="font-bold text-black mb-2">Projects</h3>
                <p className="text-gray-600 text-sm">
                  Built more than 5 projects
                </p>
              </motion.div>
            </div>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-lg font-bold text-black mb-4">Tools I use</h3>
              <div className="flex gap-3">
                {tools.map((tool, index) => (
                  <div key={index} className="relative group">
                    <motion.div
                      className="w-12 h-12 bg-gray-100 rounded-xl flex items-center cursor-pointer justify-center hover:bg-gray-200 border border-transparent hover:border-slate-700 transition-all duration-500 hover:shadow-lg"
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 5,
                        transition: { type: "spring", stiffness: 200, damping: 15 }
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 300,
                        delay: index * 0.05 
                      }}
                    >
                      <span className="text-xl">{tool.icon}</span>
                    </motion.div>
                    {/* Tooltip */}
                    <div
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 z-50"
                    >
                      {tool.name}
                      {/* Triangle pointer */}
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rotate-45"/>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
