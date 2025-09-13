'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, Calendar, MapPin, BookOpen } from 'lucide-react'
import ScrollToNext from './ScrollToNext'

interface SectionProps {
  goToNextSection?: () => void
  nextSectionName?: string
}

const EducationSection = ({ goToNextSection, nextSectionName }: SectionProps) => {
  const education = [
    {
      degree: "B.E in Artificial Intelligence and Data Science",
      institution: "Pune University",
      college: "Matoshri College of Engineering and Research Center",
      period: "2020 - July 2024",
      grade: "First Class",
      location: "Pune, Maharashtra, India",
      subjects: [
        "Machine Learning & Deep Learning",
        "Data Science & Analytics",
        "Artificial Intelligence",
        "Computer Vision & NLP",
        "Big Data Technologies",
        "Software Engineering",
        "Database Management Systems",
        "Web Development"
      ],
      projects: [
        "Stock Market Prediction using AI",
        "Farm Management System",
        "Human Safety App with AI Features"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Dr. Shubhash Gujar High School and Junior College",
      period: "2018 - 2020",
      grade: "78%",
      location: "Nashik, Maharashtra, India",
      subjects: [
        "Physics, Chemistry, Mathematics",
        "Computer Science",
        "English"
      ]
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "St. Patricks Convent High School",
      period: "2017 - 2018",
      grade: "90.60%",
      location: "Nashik, Maharashtra, India",
      achievements: [
        "Outstanding Academic Performance",
        "Active in extracurricular activities"
      ]
    }
  ]

  const certifications = [
    "AI and Machine Learning Specialization",
    "Full Stack Development Certification",
    "Blockchain Development Course",
    "Project Management Fundamentals",
    "DevOps and CI/CD Best Practices"
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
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
              Educational Foundation
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto">
            Strong academic background in AI and Data Science with consistent excellence
          </p>
        </motion.div>

        <motion.div
          className="space-y-6 sm:space-y-8 mb-8 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-8 border border-white/10"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-start mb-4 md:mb-0">
                  <div className="bg-gradient-to-r from-purple-400 to-cyan-400 w-12 h-12 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-purple-300 font-medium">{edu.institution}</p>
                    {edu.college && (
                      <p className="text-white/70 text-sm">{edu.college}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col items-start md:items-end text-white/70 text-sm">
                  <div className="flex items-center mb-1">
                    <Calendar size={14} className="mr-1" />
                    {edu.period}
                  </div>
                  <div className="flex items-center mb-1">
                    <MapPin size={14} className="mr-1" />
                    {edu.location}
                  </div>
                  <div className="flex items-center">
                    <Award className="text-yellow-400 mr-1" size={14} />
                    <span className="text-yellow-400 font-medium">{edu.grade}</span>
                  </div>
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Subjects */}
                {edu.subjects && (
                  <div>
                    <h4 className="text-white font-medium mb-3 flex items-center">
                      <BookOpen className="text-cyan-400 mr-2" size={16} />
                      Key Subjects
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {edu.subjects.map((subject, i) => (
                        <motion.div
                          key={i}
                          className="text-white/80 text-sm bg-white/5 rounded-lg p-2 border border-white/10"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                        >
                          • {subject}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects or Achievements */}
                {(edu.projects || edu.achievements) && (
                  <div>
                    <h4 className="text-white font-medium mb-3 flex items-center">
                      <Award className="text-yellow-400 mr-2" size={16} />
                      {edu.projects ? 'Notable Projects' : 'Achievements'}
                    </h4>
                    <div className="space-y-2">
                      {(edu.projects || edu.achievements)?.map((item, i) => (
                        <motion.div
                          key={i}
                          className="text-white/80 text-sm bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-lg p-3 border border-white/10"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + i * 0.1 }}
                        >
                          • {item}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-8 border border-white/10 mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center">
            <Award className="text-yellow-400 mr-3" size={28} />
            Additional Certifications & Learning
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg p-4 text-center border border-white/10 min-h-[48px] flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <span className="text-white font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {[
            { number: "4", label: "Years of Engineering", color: "from-cyan-400 to-blue-400" },
            { number: "90.6%", label: "Highest Grade (SSC)", color: "from-purple-400 to-pink-400" },
            { number: "15+", label: "Technical Courses", color: "from-green-400 to-cyan-400" }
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
                transition={{ delay: 1.4 + index * 0.1, type: "spring", bounce: 0.6 }}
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

export default EducationSection