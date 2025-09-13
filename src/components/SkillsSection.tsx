'use client'

import { motion } from 'framer-motion'
import { Code, Database, Cloud, Brain, Zap, Users, TrendingUp, Shield } from 'lucide-react'
import ScrollToNext from './ScrollToNext'

interface SkillsSectionProps {
  goToNextSection?: () => void
  nextSectionName?: string
}

const SkillsSection = ({ goToNextSection, nextSectionName }: SkillsSectionProps) => {
  const skillCategories = [
    {
      title: "AI & Development",
      icon: Brain,
      color: "from-purple-400 to-pink-400",
      skills: [
        { name: "AI Web Development", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "Python", level: 85 },
        { name: "Node.js", level: 88 },
        { name: "React", level: 92 }
      ]
    },
    {
      title: "AI Marketing & Strategy",
      icon: TrendingUp,
      color: "from-blue-400 to-cyan-400",
      skills: [
        { name: "AI Marketing", level: 90 },
        { name: "AI Content Generation", level: 88 },
        { name: "Strategy Planning", level: 85 },
        { name: "Project Management", level: 92 },
        { name: "Team Leadership", level: 87 }
      ]
    },
    {
      title: "DevOps & Cloud",
      icon: Cloud,
      color: "from-green-400 to-blue-400",
      skills: [
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 80 },
        { name: "CI/CD", level: 88 },
        { name: "AWS/Digital Ocean", level: 85 },
        { name: "GitHub Actions", level: 90 }
      ]
    },
    {
      title: "Database & Backend",
      icon: Database,
      color: "from-orange-400 to-red-400",
      skills: [
        { name: "PostgreSQL", level: 85 },
        { name: "MongoDB", level: 88 },
        { name: "Express.js", level: 85 },
        { name: "API Design", level: 90 },
        { name: "Blockchain", level: 82 }
      ]
    }
  ]

  const aiTools = [
    "Claude Code CLI", "Cursor", "Gemini CLI", "Grok", "GPT-5", 
    "Vercel AI", "Bolt", "n8n Automation", "Various AI Platforms"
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="py-10 sm:py-20 pt-20 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Multi-Domain Expertise
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto">
            Versatile AI specialist fit for Development, Marketing, Strategy, and Operations
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.title}
                className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/10"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mr-4`}>
                    <IconComponent className="text-white" size={24} />
                  </div>
                  <h3 className="text-base sm:text-xl font-bold text-white">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/90 font-medium">{skill.name}</span>
                        <span className="text-cyan-400 font-mono">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 1.5,
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* AI Tools Section */}
        <motion.div
          className="bg-black/20 backdrop-blur-lg rounded-2xl p-4 sm:p-8 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="flex items-center mb-6">
            <Zap className="text-yellow-400 mr-3" size={28} />
            <h3 className="text-xl sm:text-2xl font-bold text-white">AI Tools Arsenal</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool}
                className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg p-3 sm:p-3 text-center border border-white/10 min-h-[48px] flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              >
                <span className="text-white text-sm font-medium">{tool}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Core Strengths */}
        <motion.div
          className="mt-8 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {[
            { icon: Users, title: "Leadership", desc: "Leading teams of humans and AI agents" },
            { icon: Brain, title: "AI Integration", desc: "Optimizing workflows with cutting-edge AI" },
            { icon: Zap, title: "Productivity", desc: "2x faster results with AI automation" },
            { icon: Shield, title: "Adaptability", desc: "Thriving in fast-paced startup environments" }
          ].map((strength, index) => {
            const StrengthIcon = strength.icon
            return (
              <motion.div
                key={strength.title}
                className="text-center p-4 sm:p-6 bg-black/10 backdrop-blur-sm rounded-xl border border-white/5"
                whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.05)" }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                <StrengthIcon className="text-cyan-400 mx-auto mb-3" size={32} />
                <h4 className="text-white font-bold mb-2">{strength.title}</h4>
                <p className="text-white/70 text-sm">{strength.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Scroll to Next Section */}
      {(goToNextSection && nextSectionName) && (
        <ScrollToNext goToNextSection={goToNextSection} nextSectionName={nextSectionName} />
      )}
    </section>
  )
}

export default SkillsSection