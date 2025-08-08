"use client"

import { ArrowRight } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-lg mb-4">Connect with me</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6">
            Get in touch
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            I'd love to hear from you! If you have any questions, comments or 
            feedback, please use the form below.
          </p>
        </div>

        {/* Contact Form */}
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-gray-400 transition-colors duration-200"
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-gray-400 transition-colors duration-200"
            />
          </div>
          
          <textarea
            rows={6}
            placeholder="Enter your message"
            className="w-full px-6 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-gray-400 transition-colors duration-200 resize-none"
          ></textarea>
          
          <div className="text-center">
            <button
              type="submit"
              className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-colors duration-300 flex items-center justify-center gap-2 mx-auto"
            >
              Submit now
              <ArrowRight size={20} />
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
