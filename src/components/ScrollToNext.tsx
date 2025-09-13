'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface ScrollToNextProps {
  goToNextSection: () => void
  nextSectionName: string
}

const ScrollToNext = ({ goToNextSection, nextSectionName }: ScrollToNextProps) => {
  return (
    <motion.div
      className="absolute bottom-6 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      onClick={goToNextSection}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="flex flex-col items-center text-white/50 hover:text-cyan-400 transition-colors duration-300">
        <span className="text-xs mb-1 font-medium tracking-wide">
          Explore {nextSectionName}
        </span>
        <ChevronDown size={20} />
      </div>
    </motion.div>
  )
}

export default ScrollToNext