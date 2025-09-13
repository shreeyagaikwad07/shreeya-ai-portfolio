'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from '@/components/Navigation'
import HomeSection from '@/components/HomeSection'
import SkillsSection from '@/components/SkillsSection'
import AIAutomationSection from '@/components/AIAutomationSection'
import ExperienceSection from '@/components/ExperienceSection'
import EducationSection from '@/components/EducationSection'
import ProjectsSection from '@/components/ProjectsSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')

  // Enhanced tab change function with smooth scrolling
  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab)
    // Smooth scroll to top when changing tabs
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Section order for sequential navigation
  const sectionOrder = ['home', 'skills', 'ai-automation', 'experience', 'education', 'projects', 'contact']

  // Function to navigate to next section
  const goToNextSection = () => {
    const currentIndex = sectionOrder.indexOf(activeTab)
    const nextIndex = (currentIndex + 1) % sectionOrder.length
    setActiveTab(sectionOrder[nextIndex])
    
    // Smooth scroll to top after section change
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 100)
  }

  // Get next section name for display
  const getNextSectionName = () => {
    const currentIndex = sectionOrder.indexOf(activeTab)
    const nextIndex = (currentIndex + 1) % sectionOrder.length
    const nextSection = sectionOrder[nextIndex]
    
    const sectionNames = {
      'home': 'Home',
      'skills': 'Skills',
      'ai-automation': 'AI-usecase',
      'experience': 'Experience', 
      'education': 'Education',
      'projects': 'Projects',
      'contact': 'Contact'
    }
    
    return sectionNames[nextSection as keyof typeof sectionNames]
  }

  const renderSection = () => {
    const isLastSection = activeTab === 'contact'
    
    const sections = {
      home: <HomeSection onTabChange={handleTabChange} goToNextSection={goToNextSection} nextSectionName={getNextSectionName()} />,
      skills: <SkillsSection goToNextSection={isLastSection ? undefined : goToNextSection} nextSectionName={isLastSection ? undefined : getNextSectionName()} />,
      'ai-automation': <AIAutomationSection goToNextSection={isLastSection ? undefined : goToNextSection} nextSectionName={isLastSection ? undefined : getNextSectionName()} />,
      experience: <ExperienceSection goToNextSection={isLastSection ? undefined : goToNextSection} nextSectionName={isLastSection ? undefined : getNextSectionName()} />,
      education: <EducationSection goToNextSection={isLastSection ? undefined : goToNextSection} nextSectionName={isLastSection ? undefined : getNextSectionName()} />,
      projects: <ProjectsSection goToNextSection={isLastSection ? undefined : goToNextSection} nextSectionName={isLastSection ? undefined : getNextSectionName()} />,
      contact: <ContactSection />
    }

    return sections[activeTab as keyof typeof sections] || sections.home
  }

  return (
    <main className="relative">
      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />
      
      {/* Animated Section Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen"
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
      
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Neural Network Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" style={{ zIndex: -1 }}>
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </main>
  )
}