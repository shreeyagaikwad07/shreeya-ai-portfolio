'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase, Star } from 'lucide-react'
import ScrollToNext from './ScrollToNext'

interface SectionProps {
  goToNextSection?: () => void
  nextSectionName?: string
}

const ExperienceSection = ({ goToNextSection, nextSectionName }: SectionProps) => {
  const experiences = [
    {
      title: "AI Optimization Specialist & Project Manager",
      company: "Minqro Tech Pvt Limited",
      location: "Gurugram, Haryana, India",
      period: "July 2024 - Present",
      type: "Full-time",
      achievements: [
        "Optimized workflows across development, DevOps, marketing, hiring using AI tools",
        "Led projects as project manager, managing teams of people and AI agents",
        "Automated DevOps pipelines with AI integration",
        "Developed AI-based web applications and created AI agents",
        "Built AI agents for marketing automation (email, WhatsApp, HR)",
        "Implemented blockchain development for smart contracting"
      ],
      skills: ["AI Tools", "Project Management", "DevOps", "Team Leadership", "Blockchain"]
    },
    {
      title: "Blockchain Solutions Engineer",
      company: "Webfries",
      location: "Remote",
      period: "April 2023 - July 2024",
      type: "Apprenticeship",
      achievements: [
        "Developed smart contracts for various blockchain applications",
        "Built full stack NFT marketplace with comprehensive features",
        "Handled API integration and CI/CD pipeline implementation",
        "Worked extensively with Ethereum and Polygon blockchains",
        "Developed blockchain-based projects for multiple clients"
      ],
      skills: ["Blockchain", "Smart Contracts", "NFT", "Ethereum", "Polygon", "Full Stack"]
    },
    {
      title: "Full Stack Developer",
      company: "Edureka",
      location: "Remote",
      period: "February 2023 - May 2023",
      type: "Project-based",
      achievements: [
        "Developed a complete full stack food order system",
        "Managed both frontend and backend development",
        "Implemented user-friendly interface with seamless UX",
        "Integrated payment systems and order management"
      ],
      skills: ["Full Stack", "React", "Node.js", "Database Management", "UI/UX"]
    },
    {
      title: "Artificial Intelligence Intern",
      company: "Acmegrade",
      location: "Remote",
      period: "April 2022 - June 2022",
      type: "Internship",
      achievements: [
        "Worked on machine learning and AI projects for predictive analytics",
        "Accomplished stock market prediction project using advanced ML algorithms",
        "Performed comprehensive data visualization and modeling",
        "Implemented time series analysis for future parameter predictions"
      ],
      skills: ["Machine Learning", "Data Science", "Python", "Data Visualization", "Predictive Analytics"]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  }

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
              Professional Journey
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto">
            From AI internship to leading cross-functional teams in AI-driven initiatives
          </p>
        </motion.div>

        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 transform md:-translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`relative flex items-center mb-8 sm:mb-16 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              variants={itemVariants}
            >
              {/* Timeline dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full transform -translate-x-1/2 border-4 border-black/20 z-10">
                <div className="absolute inset-0 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
              </div>

              {/* Content card */}
              <motion.div
                className={`w-full md:w-5/12 ml-12 sm:ml-16 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/10">
                  {/* Header */}
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <Briefcase className="text-cyan-400 mr-2" size={20} />
                      <span className="text-cyan-400 text-sm font-medium">{exp.type}</span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-white mb-1">{exp.title}</h3>
                    <p className="text-purple-300 font-medium">{exp.company}</p>
                  </div>

                  {/* Details */}
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-white/70 text-sm">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      {exp.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {exp.location}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-4">
                    <h4 className="text-white font-medium mb-2 flex items-center">
                      <Star className="text-yellow-400 mr-2" size={16} />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-white/80 text-sm flex">
                          <span className="text-cyan-400 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full text-xs font-medium text-white border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Summary stats */}
        <motion.div
          className="mt-8 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { number: "3+", label: "Years Experience", color: "from-cyan-400 to-blue-400" },
            { number: "15+", label: "AI Tools Mastered", color: "from-purple-400 to-pink-400" },
            { number: "50+", label: "Projects Completed", color: "from-green-400 to-cyan-400" },
            { number: "5+", label: "Domains Expertise", color: "from-orange-400 to-red-400" }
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
                transition={{ delay: 1.2 + index * 0.1, type: "spring", bounce: 0.6 }}
              >
                {stat.number}
              </motion.div>
              <p className="text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Scroll to Next Section */}
      {(goToNextSection && nextSectionName) && (
        <ScrollToNext goToNextSection={goToNextSection} nextSectionName={nextSectionName} />
      )}
    </section>
  )
}

export default ExperienceSection