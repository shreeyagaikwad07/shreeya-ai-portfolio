'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github, Send, MessageSquare } from 'lucide-react'

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shreeya.reena@gmail.com",
      href: "mailto:shreeya.reena@gmail.com",
      color: "from-blue-400 to-cyan-400"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7083664356",
      href: "tel:+917083664356",
      color: "from-green-400 to-blue-400"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nashik, Maharashtra, India",
      href: "#",
      color: "from-purple-400 to-pink-400"
    }
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shreeya-gaikwad-283a75224/",
      color: "from-blue-600 to-blue-400"
    }
  ]

  const expertise = [
    "AI Optimization & Automation",
    "Full Stack Development",
    "Project Management",
    "DevOps & Cloud Solutions",
    "Blockchain Development",
    "Team Leadership"
  ]

  return (
    <section className="py-10 sm:py-20 pt-20 sm:pt-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto">
            Ready to transform your organization with AI-powered solutions? Let's discuss how I can help you achieve 2x faster results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-8 border border-white/10 h-full">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center">
                <MessageSquare className="text-cyan-400 mr-3" size={28} />
                Get In Touch
              </h3>
              
              {/* Contact Methods */}
              <div className="space-y-6 mb-8">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon
                  return (
                    <motion.a
                      key={index}
                      href={contact.href}
                      className="flex items-center group cursor-pointer"
                      whileHover={{ x: 10 }}
                      transition={{ type: "spring", bounce: 0.4 }}
                    >
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${contact.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="text-white" size={20} />
                      </div>
                      <div>
                        <p className="text-white/70 text-sm">{contact.label}</p>
                        <p className="text-white font-medium group-hover:text-cyan-400 transition-colors duration-300">
                          {contact.value}
                        </p>
                      </div>
                    </motion.a>
                  )
                })}
              </div>

              {/* Social Links */}
              <div className="border-t border-white/10 pt-6 mb-8">
                <p className="text-white font-medium mb-4">Connect on Social</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon
                    return (
                      <motion.a
                        key={index}
                        href={social.href}
                        className={`w-12 h-12 rounded-lg bg-gradient-to-r ${social.color} flex items-center justify-center group`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <IconComponent className="text-white group-hover:scale-110 transition-transform duration-300" size={20} />
                      </motion.a>
                    )
                  })}
                </div>
              </div>

              {/* Expertise Areas */}
              <div className="border-t border-white/10 pt-6">
                <p className="text-white font-medium mb-4">Areas of Expertise</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {expertise.map((skill, index) => (
                    <motion.div
                      key={index}
                      className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg p-3 text-center border border-white/10 min-h-[44px] flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-white text-sm font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form / CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-8 border border-white/10 h-full">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center">
                <Send className="text-cyan-400 mr-3" size={28} />
                Ready to Collaborate?
              </h3>

              {/* Value Proposition */}
              <div className="space-y-6 mb-8">
                <div className="bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-lg p-4 border border-cyan-400/20">
                  <h4 className="text-cyan-400 font-bold mb-2 text-sm sm:text-base">🚀 AI-Powered Development</h4>
                  <p className="text-white/80 text-sm">
                    Leverage cutting-edge AI tools to accelerate your development process and achieve 2x faster results.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-lg p-4 border border-purple-400/20">
                  <h4 className="text-purple-400 font-bold mb-2 text-sm sm:text-base">🎯 Cross-Domain Expertise</h4>
                  <p className="text-white/80 text-sm">
                    From development to marketing, DevOps to strategy - I bring versatile AI solutions to every department.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-lg p-4 border border-green-400/20">
                  <h4 className="text-green-400 font-bold mb-2 text-sm sm:text-base">👥 Team Leadership</h4>
                  <p className="text-white/80 text-sm">
                    Experience managing teams of both humans and AI agents to deliver innovative solutions.
                  </p>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center">
                <motion.a
                  href="mailto:shreeya.reena@gmail.com"
                  className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-400 to-purple-400 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-cyan-400/25 transition-all duration-300 group min-h-[48px]"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail className="mr-2 group-hover:rotate-12 transition-transform duration-300" size={20} />
                  Start the Conversation
                  <motion.div
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </motion.a>
                
                <p className="text-white/60 text-sm mt-4">
                  Let's discuss how AI can transform your organization
                </p>
              </div>

              {/* Availability Status */}
              <div className="mt-8 text-center">
                <motion.div
                  className="inline-flex items-center px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-green-400 font-medium text-sm">Available for new opportunities</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          className="mt-8 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { number: "2x", label: "Faster Results with AI", color: "from-cyan-400 to-blue-400" },
            { number: "24/7", label: "AI-Powered Productivity", color: "from-purple-400 to-pink-400" },
            { number: "100%", label: "Commitment to Excellence", color: "from-green-400 to-cyan-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-4 sm:p-6 bg-black/10 backdrop-blur-sm rounded-xl border border-white/5"
              whileHover={{ y: -10, scale: 1.05 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <motion.div
                className={`text-2xl sm:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + index * 0.1, type: "spring", bounce: 0.6 }}
              >
                {stat.number}
              </motion.div>
              <p className="text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection