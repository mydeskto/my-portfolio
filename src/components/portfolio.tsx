"use client"


import { Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import IndustryProjects from './industry-projects'

const Portfolio = () => {
  const projects = [
  {
    title: "Ecommerce Website",
    category: "web application",
    image: "https://i.postimg.cc/KvMJFcgw/ecom.png?height=300&width=400",
    description: "A full-stack e-commerce platform with product listings, cart, and order management.",
    link: "https://ecom-shop-frontend-pi.vercel.app/"
  },
  {
    title: "TODO List App",
    category: "full stack",
    image: "https://i.postimg.cc/TwbJxCKm/newtodo.png?height=300&width=400",
    description: "A simple and responsive task management app built with React.",
    link: "https://code-alpha-task1-gules.vercel.app/"
  },
  {
    title: "Sense AI Chatbot",
    category: "ai / full stack",
    image: "https://i.postimg.cc/mDWFYRrz/sense.png?height=300&width=400",
    description: "A RAG-powered AI chatbot with document upload and multi-user role management.",
    link: "https://sense-ai-frontend.vercel.app/"
  },
   {
    title: "OrthoStride App",
    category: "mobile app",
    image: "/placeholder.svg?height=300&width=400",
    description: "A React Native app for smart shoes that tracks gait patterns using Bluetooth sensors.",
    link: ""
  }
]


  return (
    
    <>
     {/* <IndustryProjects /> */}

    <section id="my-work" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-lg mb-4">My portfolio</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            My latest work
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Welcome to my web development portfolio! Explore a collection of projects showcasing 
            my expertise in full stack development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3] mb-4 group">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay with Open Project Button */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-white text-black font-medium rounded-full transform -translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black hover:text-white border-2 border-white flex items-center gap-2"
                    >
                      Open Project
                      <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>

                {/* Project Status Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                  <Check size={16} className="text-white" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-black group-hover:text-gray-700 transition-colors duration-200">
                  {project.title}
                </h3>
                <h3 className="text-md text-black/80 group-hover:text-gray-700 transition-colors duration-200 line-clamp-2">
                  {project.description}
                </h3>
                <p className="text-gray-500 text-sm inline-block px-3 py-1 bg-gray-100 rounded-full">
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        
      </div>
      {/* Show More Button */}
        <div className="text-center w-76 mx-auto px-6 lg:px-8">
          <Link 
            to="/my-work"
            className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:border-black hover:text-black transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
          >
            Show more
            <ArrowRight size={16} />
          </Link>
        </div>
    </section>
    </>
  )
}

export default Portfolio
