'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  Code, 
  Settings, 
  Brain, 
  Mail, 
  Share2, 
  FileText, 
  UserCheck, 
  Bell, 
  Sheet, 
  Rocket, 
  Cloud, 
  Database, 
  Cog, 
  CheckCircle,
  ArrowRight,
  Play,
  Pause,
  Target,
  MessageSquare,
  Calendar,
  BarChart3,
  FileImage,
  Globe,
  Search,
  Filter,
  Send,
  Eye,
  GitBranch,
  Server,
  Monitor,
  AlertTriangle,
  Workflow
} from 'lucide-react'
import ScrollToNext from './ScrollToNext'

interface SectionProps {
  goToNextSection?: () => void
  nextSectionName?: string
}

const AIAutomationSection = ({ goToNextSection, nextSectionName }: SectionProps) => {
  const [activeTab, setActiveTab] = useState('marketing')
  const [isAnimating, setIsAnimating] = useState(true)

  const domains = [
    {
      id: 'marketing',
      title: 'AI Marketing',
      icon: TrendingUp,
      color: 'from-pink-400 to-red-400',
      description: 'Automated lead generation, campaigns, and content creation',
      workflow: {
        nodes: [
          { id: 'trigger', icon: Search, title: 'Lead Research', description: 'Scrape & identify prospects', type: 'trigger', x: 40, y: 60, automated: true },
          { id: 'scoring', icon: Target, title: 'Lead Scoring', description: 'AI qualification model', type: 'process', x: 280, y: 60, automated: true },
          { id: 'email', icon: Mail, title: 'Email Campaign', description: 'Personalized outreach', type: 'action', x: 520, y: 10, automated: true },
          { id: 'social', icon: Share2, title: 'Social Media', description: 'Auto-post content', type: 'action', x: 520, y: 130, automated: true },
          { id: 'content', icon: FileText, title: 'Content Gen', description: 'AI content creation', type: 'process', x: 400, y: 220, automated: true },
          { id: 'analytics', icon: BarChart3, title: 'Analytics', description: 'Track performance', type: 'monitor', x: 640, y: 220, automated: true },
        ],
        connections: [
          { from: 'trigger', to: 'scoring' },
          { from: 'scoring', to: 'email' },
          { from: 'scoring', to: 'social' },
          { from: 'scoring', to: 'content' },
          { from: 'email', to: 'analytics' },
          { from: 'social', to: 'analytics' },
          { from: 'content', to: 'analytics' },
        ]
      }
    },
    {
      id: 'hr',
      title: 'AI in HR',
      icon: Users,
      color: 'from-blue-400 to-cyan-400',
      description: 'Streamlined recruitment and HR management processes',
      workflow: {
        nodes: [
          { id: 'intake', icon: FileText, title: 'Resume Intake', description: 'Collect applications', type: 'trigger', x: 40, y: 100, automated: true },
          { id: 'screening', icon: Filter, title: 'AI Screening', description: 'Automated filtering', type: 'process', x: 240, y: 100, automated: true },
          { id: 'sheet-log', icon: Sheet, title: 'G-Sheet Log', description: 'Track all applicants', type: 'action', x: 440, y: 40, automated: true },
          { id: 'schedule', icon: Calendar, title: 'Schedule Interview', description: 'Book qualified candidates', type: 'action', x: 440, y: 160, automated: true },
          { id: 'approval', icon: UserCheck, title: 'HR Approval', description: 'Human review gate', type: 'approval', x: 640, y: 100, automated: false },
          { id: 'followup', icon: Bell, title: 'Auto Follow-up', description: 'Send updates', type: 'monitor', x: 840, y: 100, automated: true },
        ],
        connections: [
          { from: 'intake', to: 'screening' },
          { from: 'screening', to: 'sheet-log' },
          { from: 'screening', to: 'schedule' },
          { from: 'sheet-log', to: 'approval' },
          { from: 'schedule', to: 'approval' },
          { from: 'approval', to: 'followup' },
        ]
      }
    },
    {
      id: 'development',
      title: 'AI Development',
      icon: Code,
      color: 'from-green-400 to-emerald-400',
      description: 'Rapid application development with AI assistance',
      workflow: {
        nodes: [
          { id: 'idea', icon: Brain, title: 'Idea Analysis', description: 'Process requirements', type: 'trigger', x: 40, y: 120, automated: true },
          { id: 'template', icon: Code, title: 'Template Gen', description: 'AI code scaffolding', type: 'process', x: 260, y: 120, automated: true },
          { id: 'frontend', icon: Globe, title: 'Frontend Setup', description: 'UI generation', type: 'action', x: 480, y: 60, automated: true },
          { id: 'backend', icon: Server, title: 'Backend Setup', description: 'API generation', type: 'action', x: 480, y: 180, automated: true },
          { id: 'deploy', icon: Cloud, title: 'Auto Deploy', description: '15-min cloud deploy', type: 'action', x: 700, y: 120, automated: true },
          { id: 'quality', icon: Eye, title: 'Quality Gate', description: 'Automated testing', type: 'monitor', x: 920, y: 120, automated: true },
        ],
        connections: [
          { from: 'idea', to: 'template' },
          { from: 'template', to: 'frontend' },
          { from: 'template', to: 'backend' },
          { from: 'frontend', to: 'deploy' },
          { from: 'backend', to: 'deploy' },
          { from: 'deploy', to: 'quality' },
        ]
      }
    },
    {
      id: 'devops',
      title: 'AI DevOps',
      icon: Settings,
      color: 'from-purple-400 to-violet-400',
      description: 'Automated infrastructure and deployment management',
      workflow: {
        nodes: [
          { id: 'push', icon: GitBranch, title: 'Code Push', description: 'Git trigger event', type: 'trigger', x: 40, y: 100, automated: true },
          { id: 'ci', icon: Cog, title: 'CI Pipeline', description: 'Build & test', type: 'process', x: 260, y: 50, automated: true },
          { id: 'cd', icon: Rocket, title: 'CD Pipeline', description: 'Deploy process', type: 'process', x: 260, y: 150, automated: true },
          { id: 'db', icon: Database, title: 'DB Migration', description: 'Schema updates', type: 'action', x: 480, y: 100, automated: true },
          { id: 'infra', icon: Server, title: 'Infrastructure', description: 'Auto-scaling', type: 'action', x: 700, y: 50, automated: true },
          { id: 'monitor', icon: Monitor, title: 'Monitoring', description: 'Health checks', type: 'monitor', x: 700, y: 150, automated: true },
          { id: 'alerts', icon: AlertTriangle, title: 'Alert System', description: 'Incident response', type: 'monitor', x: 920, y: 100, automated: true },
        ],
        connections: [
          { from: 'push', to: 'ci' },
          { from: 'push', to: 'cd' },
          { from: 'ci', to: 'db' },
          { from: 'cd', to: 'db' },
          { from: 'db', to: 'infra' },
          { from: 'db', to: 'monitor' },
          { from: 'infra', to: 'alerts' },
          { from: 'monitor', to: 'alerts' },
        ]
      }
    },
    {
      id: 'management',
      title: 'AI Management',
      icon: Brain,
      color: 'from-orange-400 to-yellow-400',
      description: 'Comprehensive AI agent orchestration and workflow automation',
      workflow: {
        nodes: [
          { id: 'task', icon: Workflow, title: 'Task Input', description: 'Receive work request', type: 'trigger', x: 40, y: 120, automated: true },
          { id: 'routing', icon: Brain, title: 'AI Router', description: 'Intelligent task routing', type: 'process', x: 260, y: 120, automated: true },
          { id: 'agent1', icon: Code, title: 'Dev Agent', description: 'Development tasks', type: 'agent', x: 480, y: 40, automated: true },
          { id: 'agent2', icon: TrendingUp, title: 'Marketing Agent', description: 'Marketing tasks', type: 'agent', x: 480, y: 120, automated: true },
          { id: 'agent3', icon: Users, title: 'HR Agent', description: 'HR tasks', type: 'agent', x: 480, y: 200, automated: true },
          { id: 'approval', icon: UserCheck, title: 'Human Gate', description: 'Quality approval', type: 'approval', x: 720, y: 120, automated: false },
          { id: 'execute', icon: CheckCircle, title: 'Execute', description: 'Final automation', type: 'action', x: 940, y: 120, automated: true },
        ],
        connections: [
          { from: 'task', to: 'routing' },
          { from: 'routing', to: 'agent1' },
          { from: 'routing', to: 'agent2' },
          { from: 'routing', to: 'agent3' },
          { from: 'agent1', to: 'approval' },
          { from: 'agent2', to: 'approval' },
          { from: 'agent3', to: 'approval' },
          { from: 'approval', to: 'execute' },
        ]
      }
    }
  ]

  const currentDomain = domains.find(d => d.id === activeTab) || domains[0]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  const processVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section className="py-10 sm:py-20 pt-20 sm:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Automation in Action
            </span>
          </h2>
          <p className="text-base sm:text-xl text-white/80 max-w-4xl mx-auto mb-8 px-4">
            Experience how AI transforms every aspect of business operations with intelligent automation and seamless integration
          </p>
          <div className="bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-lg p-4 max-w-4xl mx-auto border border-cyan-400/20">
            <p className="text-cyan-400 font-semibold text-base sm:text-lg mb-2">🚀 Real-Life Implementation Examples</p>
            <p className="text-white/70">Following are some automation examples which have been successfully implemented by me in production</p>
          </div>
        </motion.div>

        {/* Real-Life Automation Examples Section */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 gap-6 sm:gap-12">
            
            {/* Example 1: AI Agents Team */}
            <motion.div 
              className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
              whileHover={{ scale: 1.01, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-sm sm:text-base">1</span>
                    </div>
                    AI Agents Team Orchestration
                  </h3>
                  <p className="text-white/80 mb-4 text-sm sm:text-base">
                    Complex multi-agent system where specialized AI agents work collaboratively across different business functions
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Finance Tracker Agent**: Monitors financial transactions and generates reports</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Email Management Agent**: Handles email classification, responses, and routing</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Content Creation Agent**: Generates blog posts, social content, and marketing materials</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Research Assistant**: Performs web research and data gathering tasks</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Central Orchestrator**: Coordinates all agents and manages task distribution</p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gray-900/50 rounded-lg p-4 border border-white/10">
                    <img 
                      src="/ai-agents-team.png" 
                      alt="AI Agents Team Orchestration"
                      className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity duration-300"
                      style={{ filter: 'brightness(1.1) contrast(1.1)' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Example 2: Facebook Ad Cloning System */}
            <motion.div 
              className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
              whileHover={{ scale: 1.01, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div className="order-2 lg:order-1">
                  <div className="bg-gray-900/50 rounded-lg p-4 border border-white/10">
                    <img 
                      src="/fb-ad-cloning.png" 
                      alt="Facebook Ad Cloning System"
                      className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity duration-300"
                      style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.2)' }}
                    />
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-sm sm:text-base">2</span>
                    </div>
                    FB Competitor Ad Cloning System
                  </h3>
                  <p className="text-white/80 mb-4 text-sm sm:text-base">
                    Automated system that scrapes competitor's best performing ads and regenerates them featuring your own products
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Apify Integration**: Scrapes competitor Facebook/Instagram ads at scale</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Google Gemini AI**: Analyzes ad performance and identifies top performers</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Nano Banana**: Handles image processing and product replacement</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Automated Generation**: Creates ready-to-use ads with your products</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Performance Optimization**: Continuously learns from successful patterns</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Example 3: Video Content Generation */}
            <motion.div 
              className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
              whileHover={{ scale: 1.01, y: -5 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-sm sm:text-base">3</span>
                    </div>
                    AI Video Content Pipeline
                  </h3>
                  <p className="text-white/80 mb-4 text-sm sm:text-base">
                    End-to-end automated video creation system from script generation to social media publishing
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**AI Script Generation**: Creates engaging video scripts with prompts</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Veo3 Video Creation**: Generates high-quality videos from scripts</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Multi-Platform Publishing**: Automatically posts to 9+ social platforms</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Content Optimization**: Tailors content format for each platform</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-white/70 text-xs sm:text-sm">**Workflow Automation**: Complete hands-off content creation process</p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gray-900/50 rounded-lg p-4 border border-white/10">
                    <img 
                      src="/video-pipeline.png" 
                      alt="AI Video Content Pipeline"
                      className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity duration-300"
                      style={{ filter: 'brightness(1.1) contrast(1.1)' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Domain Selection Tabs */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {domains.map((domain) => {
            const IconComponent = domain.icon
            return (
              <motion.button
                key={domain.id}
                className={`flex items-center px-3 sm:px-6 py-2 sm:py-3 rounded-full transition-all duration-300 text-sm sm:text-base ${
                  activeTab === domain.id
                    ? `bg-gradient-to-r ${domain.color} text-white shadow-lg`
                    : 'bg-black/20 backdrop-blur-sm border border-white/10 text-white/70 hover:text-white hover:border-white/30'
                }`}
                onClick={() => setActiveTab(domain.id)}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent size={16} className="sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                {domain.title}
              </motion.button>
            )
          })}
        </motion.div>

        {/* Animation Control */}
        <div className="flex justify-center mb-8">
          <motion.button
            className="flex items-center px-4 py-2 bg-black/20 backdrop-blur-sm rounded-full border border-white/20 text-white/80 hover:text-white transition-colors duration-300"
            onClick={() => setIsAnimating(!isAnimating)}
            whileHover={{ scale: 1.05 }}
          >
            {isAnimating ? <Pause size={16} className="mr-2" /> : <Play size={16} className="mr-2" />}
            {isAnimating ? 'Pause' : 'Play'} Animation
          </motion.button>
        </div>

        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center"
          >
            {/* Left Side - Domain Info */}
            <div className="space-y-8">
              <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${currentDomain.color} flex items-center justify-center mr-4`}>
                    <currentDomain.icon className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{currentDomain.title}</h3>
                    <p className="text-white/70">{currentDomain.description}</p>
                  </div>
                </div>

                {/* Workflow Process List */}
                <motion.div 
                  className="space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {currentDomain.workflow.nodes.map((node, index) => {
                    const NodeIcon = node.icon
                    const nodeTypeColors = {
                      trigger: 'from-green-500 to-green-400',
                      process: 'from-blue-500 to-blue-400', 
                      action: 'from-purple-500 to-purple-400',
                      monitor: 'from-orange-500 to-orange-400',
                      approval: 'from-yellow-500 to-yellow-400',
                      agent: 'from-indigo-500 to-indigo-400'
                    }
                    return (
                      <motion.div
                        key={index}
                        className="flex items-start p-4 bg-white/5 rounded-lg border border-white/10 group hover:bg-white/10 transition-colors duration-300"
                        variants={processVariants}
                        custom={index}
                        whileHover={{ x: 10 }}
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${nodeTypeColors[node.type as keyof typeof nodeTypeColors]} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <NodeIcon className="text-white" size={20} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <h4 className="text-white font-semibold mr-2">{node.title}</h4>
                            <span className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${nodeTypeColors[node.type as keyof typeof nodeTypeColors]} bg-opacity-20 text-white/80 border border-white/20`}>
                              {node.type}
                            </span>
                          </div>
                          <p className="text-white/60 text-sm">{node.description}</p>
                        </div>
                        <ArrowRight className="text-white/40 group-hover:text-cyan-400 transition-colors duration-300" size={16} />
                      </motion.div>
                    )
                  })}
                </motion.div>
              </div>
            </div>

            {/* Right Side - Realistic n8n Workflow Diagram */}
            <div className="relative">
              <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-3 sm:p-6 border border-white/5 h-[500px] sm:h-[700px] flex flex-col">
                <div className="text-center mb-4">
                  <h4 className="text-xl sm:text-2xl font-bold text-white mb-2">Example Basic AI Workflow</h4>
                  <p className="text-white/60">Real automation patterns for {currentDomain.title}</p>
                </div>

                {/* n8n Style Node Canvas - Scrollable */}
                <div className="relative bg-gray-900/50 rounded-lg p-6 flex-1 overflow-auto custom-scrollbar">
                  {/* Grid Background */}
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '20px 20px'
                    }}
                  />

                  {/* SVG for all connections */}
                  <svg className="absolute inset-0 w-full h-full z-5" style={{ pointerEvents: 'none' }}>
                    {currentDomain.workflow.connections.map((connection, index) => {
                      const fromNode = currentDomain.workflow.nodes.find(n => n.id === connection.from)
                      const toNode = currentDomain.workflow.nodes.find(n => n.id === connection.to)
                      
                      if (!fromNode || !toNode) return null
                      
                      const startX = fromNode.x + 40 // Node center (20px radius)
                      const startY = fromNode.y + 40
                      const endX = toNode.x + 40
                      const endY = toNode.y + 40
                      
                      const midX = (startX + endX) / 2
                      const controlY = Math.abs(endY - startY) > 50 ? Math.min(startY, endY) - 20 : (startY + endY) / 2
                      
                      return (
                        <g key={index}>
                          <motion.path
                            d={`M ${startX} ${startY} Q ${midX} ${controlY} ${endX} ${endY}`}
                            stroke="#22d3ee"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="6,4"
                            className="drop-shadow-sm"
                            initial={{ pathLength: 0 }}
                            animate={isAnimating ? { 
                              pathLength: 1,
                              transition: { 
                                delay: index * 0.3,
                                duration: 1 
                              }
                            } : { pathLength: 1 }}
                          />
                          {/* Animated flow particle */}
                          <motion.circle
                            r="4"
                            fill="#22d3ee"
                            className="drop-shadow-lg"
                            animate={isAnimating ? {
                              offsetDistance: ["0%", "100%"],
                              scale: [1, 1.5, 1],
                              opacity: [0.7, 1, 0.7],
                              transition: {
                                offsetDistance: {
                                  duration: 3,
                                  repeat: Infinity,
                                  delay: index * 0.5,
                                  ease: "easeInOut"
                                },
                                scale: {
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: index * 0.3
                                }
                              }
                            } : {}}
                            style={{
                              offsetPath: `path('M ${startX} ${startY} Q ${midX} ${controlY} ${endX} ${endY}')`
                            }}
                          />
                        </g>
                      )
                    })}
                  </svg>

                  {/* Workflow Nodes Container - Sized for content */}
                  <div className="relative z-10 min-w-[800px] sm:min-w-[1000px] min-h-[250px] sm:min-h-[300px]">
                    {currentDomain.workflow.nodes.map((node, index) => {
                      const NodeIcon = node.icon
                      const nodeTypeColors = {
                        trigger: 'from-green-500 to-green-400',
                        process: 'from-blue-500 to-blue-400', 
                        action: 'from-purple-500 to-purple-400',
                        monitor: 'from-orange-500 to-orange-400',
                        approval: 'from-yellow-500 to-yellow-400',
                        agent: 'from-indigo-500 to-indigo-400'
                      }
                      
                      return (
                        <motion.div
                          key={node.id}
                          className="absolute"
                          style={{
                            left: `${node.x}px`,
                            top: `${node.y}px`
                          }}
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            transition: { 
                              delay: isAnimating ? index * 0.2 : 0,
                              duration: 0.6 
                            }
                          }}
                        >
                          {/* n8n Style Node */}
                          <motion.div
                            className="relative"
                            animate={isAnimating ? {
                              y: [0, -2, 0],
                              transition: {
                                duration: 3 + (index * 0.1),
                                repeat: Infinity,
                                delay: index * 0.2
                              }
                            } : {}}
                          >
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${nodeTypeColors[node.type as keyof typeof nodeTypeColors]} shadow-lg ${node.automated ? 'border-2 border-cyan-400/40' : 'border-4 border-yellow-400/60'} flex items-center justify-center backdrop-blur-sm relative`}>
                              <NodeIcon className="text-white drop-shadow-sm" size={20} />
                              {/* AI/Manual indicator */}
                              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${node.automated ? 'bg-cyan-400 text-black' : 'bg-yellow-400 text-black'}`}>
                                {node.automated ? 'AI' : '👤'}
                              </div>
                            </div>
                            
                            {/* Node Label */}
                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-center min-w-[80px] max-w-[120px]">
                              <div className="bg-black/80 backdrop-blur-sm rounded-lg px-2 py-1 text-xs text-white font-medium border border-white/30 whitespace-nowrap">
                                {node.title}
                              </div>
                              <div className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-gradient-to-r ${nodeTypeColors[node.type as keyof typeof nodeTypeColors]} bg-opacity-20 text-white/80 border border-white/20`}>
                                {node.type}
                              </div>
                            </div>

                            {/* Status Indicator */}
                            <motion.div
                              className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"
                              animate={isAnimating ? {
                                scale: [1, 1.3, 1],
                                boxShadow: [
                                  "0 0 0 0 rgba(34, 197, 94, 0.7)",
                                  "0 0 0 8px rgba(34, 197, 94, 0)",
                                  "0 0 0 0 rgba(34, 197, 94, 0)"
                                ],
                                transition: {
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: index * 0.2
                                }
                              } : {}}
                            />

                            {/* Special indicators for human approval nodes */}
                            {!node.automated && (
                              <motion.div
                                className="absolute -top-2 -left-2 w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center text-black text-xs font-bold border-2 border-yellow-600 shadow-lg"
                                animate={isAnimating ? {
                                  rotate: [0, 8, -8, 0],
                                  scale: [1, 1.1, 1],
                                  transition: {
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: index * 0.3
                                  }
                                } : {}}
                              >
                                ⚠️
                              </motion.div>
                            )}
                          </motion.div>
                        </motion.div>
                      )
                    })}
                  </div>

                </div>

                {/* Workflow Stats - Outside scrollable area */}
                <motion.div
                  className="mt-4 bg-black/60 backdrop-blur-sm rounded-lg p-3 border border-white/20"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: 1,
                    transition: { 
                      delay: isAnimating ? currentDomain.workflow.nodes.length * 0.2 : 0,
                      duration: 0.5 
                    }
                  }}
                >
                  <div className="flex items-center space-x-2 text-xs text-white/80 mb-2">
                    <motion.div
                      className="w-2 h-2 bg-green-400 rounded-full"
                      animate={isAnimating ? {
                        scale: [1, 1.3, 1],
                        opacity: [0.7, 1, 0.7],
                        transition: {
                          duration: 1.5,
                          repeat: Infinity
                        }
                      } : {}}
                    />
                    <span>Live Workflow</span>
                    <span className="text-green-400 font-medium ml-4">
                      {currentDomain.workflow.nodes.length} nodes • {currentDomain.workflow.connections.length} connections
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs space-x-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span className="text-cyan-400">{currentDomain.workflow.nodes.filter(n => n.automated).length} AI Automated</span>
                    </div>
                    {currentDomain.workflow.nodes.filter(n => !n.automated).length > 0 && (
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span className="text-yellow-400">{currentDomain.workflow.nodes.filter(n => !n.automated).length} Manual</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Stats */}
        <motion.div
          className="mt-8 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { number: "90%", label: "Time Saved", color: "from-cyan-400 to-blue-400" },
            { number: "5", label: "AI Domains", color: "from-purple-400 to-pink-400" },
            { number: "24/7", label: "Automation", color: "from-green-400 to-cyan-400" },
            { number: "300%", label: "Efficiency Boost", color: "from-orange-400 to-red-400" }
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

export default AIAutomationSection