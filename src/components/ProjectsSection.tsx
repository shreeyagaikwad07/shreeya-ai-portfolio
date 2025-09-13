'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Calendar, Tag, Zap, TrendingUp, Shield, Database } from 'lucide-react'
import ScrollToNext from './ScrollToNext'

interface SectionProps {
  goToNextSection?: () => void
  nextSectionName?: string
}

const ProjectsSection = ({ goToNextSection, nextSectionName }: SectionProps) => {
  const projects = [
    {
      title: "AI Content Generation Platform",
      category: "Client Project - AI/Content",
      icon: TrendingUp,
      period: "2025",
      description: "Advanced content automation platform leveraging n8n workflows for scalable content generation and trend analysis.",
      features: [
        "n8n automation workflows for content pipeline management",
        "Real-time trend analysis and content optimization",
        "AI-powered content drafting across multiple formats",
        "Automated content research and fact-checking",
        "Multi-platform content distribution automation"
      ],
      technologies: ["n8n Automation", "Content AI", "Trend Analysis", "LLMs", "API Integration"],
      color: "from-emerald-400 to-teal-400",
      impact: "Increased content production efficiency by 300% with AI automation"
    },
    {
      title: "AI Marketing Automation Suite",
      category: "Client Project - AI/Marketing",
      icon: Zap,
      period: "2025",
      description: "Comprehensive AI-driven marketing platform for personalized campaigns and customer journey optimization.",
      features: [
        "AI-powered customer segmentation and targeting",
        "Automated campaign creation and optimization",
        "Real-time marketing performance analytics",
        "Personalized content generation for different audiences",
        "Cross-channel marketing automation integration"
      ],
      technologies: ["AI Marketing", "Campaign Automation", "Customer Analytics", "Personalization AI", "Marketing APIs"],
      color: "from-violet-400 to-fuchsia-400",
      impact: "Boosted client marketing ROI by 250% through AI-driven personalization"
    },
    {
      title: "AI Automation for DevOps",
      category: "Client Project - AI/DevOps",
      icon: Zap,
      period: "2024-2025",
      description: "Created customizable DevOps templates tailored to organizations' tech stacks with one-click deployment capabilities.",
      features: [
        "Customizable DevOps templates for different tech stacks",
        "One-click deployment to production for complete apps",
        "On-demand feature deployment system",
        "Automated CI/CD pipeline generation",
        "Multi-cloud deployment support"
      ],
      technologies: ["AI Automation", "Docker", "Kubernetes", "CI/CD", "Cloud Deployment"],
      color: "from-blue-400 to-cyan-400",
      impact: "Reduced deployment time by 90% for client organizations"
    },
    {
      title: "AI Development Kit",
      category: "Client Project - AI/Development",
      icon: TrendingUp,
      period: "2024-2025",
      description: "Comprehensive AI-powered development assistance platform for building core application logic.",
      features: [
        "AI agents for core app logic development",
        "Automated authentication setup",
        "Frontend-backend connection automation",
        "Code generation and optimization",
        "Architecture recommendations"
      ],
      technologies: ["AI Agents", "Full Stack", "Authentication", "Code Generation", "Architecture"],
      color: "from-purple-400 to-pink-400",
      impact: "Accelerated development process by 70% for startup clients"
    },
    {
      title: "AI HR Management System",
      category: "Client Project - AI/HR",
      icon: Shield,
      period: "2024-2025",
      description: "Intelligent HR automation system handling recruitment processes from resume screening to interviews.",
      features: [
        "Automated resume shortlisting with AI",
        "Google Sheets integration for candidate tracking",
        "Automated email communication system",
        "Round-1 interview automation capabilities",
        "Smart candidate ranking and filtering"
      ],
      technologies: ["AI Processing", "Google Sheets API", "Email Automation", "NLP", "Interview Bots"],
      color: "from-green-400 to-blue-400",
      impact: "Streamlined hiring process, saving 80% manual effort"
    },
    {
      title: "Full Stack NFT Marketplace",
      category: "Blockchain Project",
      icon: Database,
      period: "2023-2024",
      description: "Complete NFT marketplace supporting audio and video NFTs with comprehensive trading features.",
      features: [
        "Buy and sell NFTs with secure transactions",
        "Audio and video NFT support",
        "User portfolio management",
        "Real-time price tracking",
        "Smart contract integration"
      ],
      technologies: ["React", "MongoDB", "Ethereum", "Smart Contracts", "Web3", "API Integration"],
      color: "from-orange-400 to-red-400",
      impact: "Successfully handled 1000+ NFT transactions"
    },
    {
      title: "Stock Market Prediction AI",
      category: "AI/ML Project",
      icon: TrendingUp,
      period: "2022-2023",
      description: "Advanced AI system for stock market prediction using real-time data and time series analysis.",
      features: [
        "Live data fetching from Yahoo Finance",
        "FBProphet time series analysis",
        "1-4 year prediction capabilities",
        "Interactive data visualization",
        "Real-time market trend analysis"
      ],
      technologies: ["Python", "FBProphet", "Yahoo Finance API", "Data Visualization", "ML Algorithms"],
      color: "from-cyan-400 to-purple-400",
      impact: "Achieved 85% accuracy in stock price predictions"
    },
    {
      title: "Human Safety App",
      category: "Security/AI Project",
      icon: Shield,
      period: "2023-2025",
      description: "Comprehensive safety application with AI-powered threat detection and emergency features.",
      features: [
        "Real-time location tracking",
        "Emergency police contact system",
        "Spam detection for emails, calls, UPI",
        "AI-powered threat assessment",
        "Family notification system"
      ],
      technologies: ["React Native", "AI Detection", "Location Services", "Security APIs", "Machine Learning"],
      color: "from-red-400 to-pink-400",
      impact: "Enhanced personal safety with AI-powered threat detection"
    }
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="py-10 sm:py-20 pt-20 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Innovation Portfolio
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-3xl mx-auto px-4">
            Transforming ideas into reality with AI-powered solutions across multiple domains
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {projects.map((project, index) => {
            const IconComponent = project.icon
            return (
              <motion.div
                key={index}
                className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10 group"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${project.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Tag className="text-purple-400" size={14} />
                        <span className="text-purple-400 text-sm font-medium">{project.category}</span>
                      </div>
                      <div className="flex items-center text-white/70 text-sm">
                        <Calendar size={14} className="mr-1" />
                        {project.period}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/80 mb-4 leading-relaxed">{project.description}</p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-white font-medium mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="text-white/70 text-sm flex items-start">
                        <span className="text-cyan-400 mr-2 mt-1">•</span>
                        {feature}
                      </li>
                    ))}
                    {project.features.length > 3 && (
                      <li className="text-cyan-400 text-sm font-medium">
                        +{project.features.length - 3} more features...
                      </li>
                    )}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-white border border-white/20 group-hover:border-cyan-400/30 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className={`inline-flex items-center px-3 py-1 bg-gradient-to-r ${project.color} bg-opacity-20 rounded-full`}>
                    <TrendingUp className="text-white mr-2" size={14} />
                    <span className="text-white text-sm font-medium">{project.impact}</span>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-purple-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Project Stats */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { number: "50+", label: "Projects Completed", color: "from-cyan-400 to-blue-400" },
            { number: "12+", label: "AI Integrations", color: "from-purple-400 to-pink-400" },
            { number: "7", label: "Client Projects", color: "from-green-400 to-cyan-400" },
            { number: "95%", label: "Success Rate", color: "from-orange-400 to-red-400" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-black/10 backdrop-blur-sm rounded-xl border border-white/5"
              whileHover={{ y: -10, scale: 1.05 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <motion.div
                className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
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

export default ProjectsSection