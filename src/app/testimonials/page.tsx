"use client"

import { Star } from 'lucide-react'
import Footer from "@/components/footer"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "William delivered exceptional work on our web application. His attention to detail and technical expertise exceeded our expectations. The project was completed on time and within budget."
    },
    {
      name: "Michael Chen",
      role: "Product Manager, InnovateCorp",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "Working with William was a fantastic experience. He understood our requirements perfectly and created a beautiful, responsive website that our users love. Highly recommended!"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, GrowthLab",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "William's frontend development skills are outstanding. He transformed our design mockups into a pixel-perfect, interactive website. His communication throughout the project was excellent."
    },
    {
      name: "David Thompson",
      role: "Founder, StartupHub",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
      text: "I've worked with many developers, but William stands out for his professionalism and quality of work. He delivered a complex web application that performs flawlessly across all devices."
    }
  ]

  return (
    <div className="relative bg-white">
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-gray-500 text-lg mb-4">What clients say</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-black mb-6">
              Testimonials
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Here's what my clients have to say about working with me. I'm proud to have 
              helped businesses achieve their goals through quality web development.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-300"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 p-12 bg-black rounded-3xl text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to work together?</h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create something amazing together. 
              I'm always excited to take on new challenges.
            </p>
            <button className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 font-medium">
              Get in touch
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
