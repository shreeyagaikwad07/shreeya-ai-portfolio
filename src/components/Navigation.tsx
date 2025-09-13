'use client'

import { motion } from 'framer-motion'
import { Brain, Code, Briefcase, GraduationCap, FolderOpen, Mail, Home, Zap } from 'lucide-react'

interface NavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'skills', label: 'Skills', icon: Brain },
    { id: 'ai-automation', label: 'AI', icon: Zap },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'contact', label: 'Contact', icon: Mail }
  ]

  return (
    <nav className="fixed top-2 sm:top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95vw] sm:w-auto">
      <div className="bg-black/30 backdrop-blur-xl rounded-full px-2 sm:px-6 py-2 sm:py-3 border border-white/20 shadow-2xl">
        <div className="flex space-x-1 sm:space-x-2 justify-center overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center space-x-1 sm:space-x-2 whitespace-nowrap min-w-fit ${
                  activeTab === tab.id
                    ? 'text-cyan-400'
                    : 'text-white/70 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute inset-0 bg-cyan-400/20 rounded-full"
                    layoutId="activeTab"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:block md:block">{tab.label}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default Navigation