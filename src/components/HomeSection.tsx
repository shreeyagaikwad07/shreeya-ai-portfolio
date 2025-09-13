'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Sparkles, Zap, Target, Users } from 'lucide-react'
import AIAvatar from './AIAvatar'
import ScrollToNext from './ScrollToNext'

interface HomeSectionProps {
  onTabChange: (tab: string) => void
  goToNextSection?: () => void
  nextSectionName?: string
}

const HomeSection = ({ onTabChange, goToNextSection, nextSectionName }: HomeSectionProps) => {
  const highlights = [
    "AI Optimization Specialist",
    "Full Stack Developer", 
    "Project Manager",
    "Blockchain Engineer",
    "Team Leader"
  ]

  const achievements = [
    { icon: Zap, text: "2x Faster Results", subtext: "with AI automation" },
    { icon: Target, text: "50+ Projects", subtext: "successfully delivered" },
    { icon: Users, text: "Cross-functional", subtext: "team leadership" },
    { icon: Sparkles, text: "15+ AI Tools", subtext: "expertise mastered" }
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center min-h-[70vh] sm:min-h-[80vh]">
        {/* Text Content */}
        <motion.div
          className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Title */}
          <motion.div variants={itemVariants}>
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight tracking-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className="block mb-2 sm:mb-3 font-poppins font-light text-xl sm:text-2xl md:text-3xl">Hi, I'm</span>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-poppins font-bold">
                Shreeya
              </span>
            </motion.h1>
          </motion.div>

          {/* Mobile AI Avatar - shown right after name */}
          <motion.div
            className="block lg:hidden flex justify-center mb-6"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
          >
            <div className="scale-75">
              <AIAvatar />
            </div>
          </motion.div>

          {/* Animated Role Text */}
          <motion.div 
            className="mb-6 sm:mb-10"
            variants={itemVariants}
          >
            <div className="text-base sm:text-lg md:text-xl text-white/90 font-medium mb-2 sm:mb-3 font-poppins tracking-wide text-center lg:text-left">
              Dynamic AI Enthusiast &
            </div>
            <motion.div className="text-lg sm:text-xl md:text-2xl font-semibold font-poppins h-6 sm:h-8 text-center lg:text-left relative">
              {highlights.map((highlight, index) => (
                <motion.span
                  key={highlight}
                  className="absolute bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent w-full left-0 lg:w-auto lg:left-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: index === 0 ? [0, 1, 1, 0] : 0,
                    y: index === 0 ? [20, 0, 0, -20] : 20
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: index * 4,
                    times: [0, 0.1, 0.9, 1]
                  }}
                  style={{
                    animationDelay: `${index * 4}s`
                  }}
                >
                  {highlight}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.div 
            className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-10 leading-relaxed font-light"
            variants={itemVariants}
          >
            <p className="font-inter leading-[1.6] mb-4">
              Transforming organizations with <span className="text-cyan-400 font-medium">cutting-edge AI solutions</span>. 
              From development to marketing, DevOps to strategy — I optimize workflows and lead teams to 
              achieve <span className="text-cyan-400 font-semibold">2x faster results</span> in this AI era.
            </p>
            <p className="text-white/80 font-inter leading-[1.6]">
              Expertise in <span className="text-purple-400 font-medium">AI automation</span>, 
              <span className="text-green-400 font-medium">full-stack development</span>, and 
              <span className="text-pink-400 font-medium">blockchain solutions</span> with a proven track record in fast-paced startup environments.
            </p>
          </motion.div>

          {/* Achievement Pills */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-10"
            variants={itemVariants}
          >
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <motion.div
                  key={index}
                  className="bg-black/25 backdrop-blur-sm rounded-lg p-3 border border-white/10 text-center"
                  whileHover={{ scale: 1.02, y: -2 }}
                  transition={{ type: "spring", bounce: 0.4 }}
                >
                  <IconComponent className="text-cyan-400 mx-auto mb-1" size={20} />
                  <div className="text-white font-medium text-sm">{achievement.text}</div>
                  <div className="text-white/60 text-xs">{achievement.subtext}</div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            variants={itemVariants}
          >
            <motion.button
              className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-purple-400 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-cyan-400/20 transition-all duration-300 text-sm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onTabChange('projects')}
            >
              <span className="flex items-center justify-center">
                View My Work
                <motion.div
                  className="ml-2"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </span>
            </motion.button>
            
            <motion.button
              className="px-6 py-3 bg-transparent border border-white/40 text-white font-semibold rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 text-sm"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onTabChange('contact')}
            >
              Let's Connect
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Desktop AI Avatar */}
        <motion.div
          className="hidden lg:flex lg:col-span-5 justify-center items-center"
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
        >
          <AIAvatar />
        </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {(goToNextSection && nextSectionName) && (
        <ScrollToNext goToNextSection={goToNextSection} nextSectionName={nextSectionName} />
      )}
    </section>
  )
}

export default HomeSection