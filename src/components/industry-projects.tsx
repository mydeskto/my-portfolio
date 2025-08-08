"use client"

import { Building2, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

const IndustryProjects = () => {
  const industrialProjects = [
    {
      company: "Gavin AI",
      role: "Full Stack Developer",
      softwareHouse: {
        name: "Cyberify",
        link: "https://www.cyberify.co/",
      },
      duration: "2025 - Present",
      description:
        "Built a subscription-based SaaS platform with secure Stripe integration and scalable architecture",
      technologies: ["React", "Node.js", "Nestjs", "PostgreSQL", "Stripe"],
      impact:
        "Enabled seamless payments and scalable user onboarding, supporting 1000+ concurrent users",
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-lg mb-4">Industry Experience</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            Production Projects
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Real-world projects I've contributed to in professional settings,
            showcasing my industry experience and impact.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {industrialProjects.map((project) => (
            <div
              key={project.company}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-gray-600" />
                  <h3 className="text-xl font-bold text-black">
                    {project.company}
                  </h3>
                </div>
                <a
                  href="https://app.usegavin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArrowUpRight className="w-5 h-5 text-gray-400" />
                </a>
              </div>

              <div className="space-y-4">
                {/* Software House Badge */}
                <div>
                  <span className="inline-block text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                    Completed under{" "}
                    <a
                      href={project.softwareHouse.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-blue-900"
                    >
                      {project.softwareHouse.name}
                    </a>
                  </span>
                </div>

                {/* Role and Duration */}
                <div>
                  <p className="text-gray-600 font-medium">{project.role}</p>
                  <p className="text-sm text-gray-500">{project.duration}</p>
                </div>

                {/* Description */}
                <p className="text-gray-700">{project.description}</p>

                {/* Impact & Tech */}
                <div>
                  <p className="text-green-600 font-medium mb-2">
                    {project.impact}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IndustryProjects
