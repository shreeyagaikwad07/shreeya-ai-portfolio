'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const AIAvatar = () => {
  const [isThinking, setIsThinking] = useState(false)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsThinking(prev => !prev)
    }, 3000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative">
      <motion.div
        className="w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem] ai-avatar flex items-center justify-center"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Professional AI Avatar with Real Image */}
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          {/* Animated background elements behind the image */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-blue-800/20">
            {/* Animated circuit patterns */}
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 300 300">
              <motion.path
                d="M50 100 L100 100 L120 80 L150 80 L170 60 L220 60"
                stroke="cyan"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
              />
              <motion.path
                d="M80 200 L130 200 L150 220 L200 220 L220 240 L270 240"
                stroke="cyan"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "loop", delay: 1 }}
              />
              
              <motion.circle cx="100" cy="100" r="3" fill="cyan" 
                animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.circle cx="200" cy="220" r="3" fill="cyan"
                animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </svg>
          </div>

          {/* Main profile image */}
          <motion.div
            className="relative z-10 w-full h-full overflow-hidden"
            animate={{
              scale: [1, 1.01, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img 
              src="/shreeya-avatar.jpeg"
              alt="Shreeya - AI Specialist"
              className="w-full h-full object-cover object-center"
              style={{
                filter: 'brightness(1.1) contrast(1.1) saturate(1.2)'
              }}
            />
            
            {/* Glowing border overlay */}
            <motion.div
              className="absolute inset-0 border-2 border-cyan-400/60"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34, 211, 238, 0.3)",
                  "0 0 40px rgba(34, 211, 238, 0.7)",
                  "0 0 20px rgba(34, 211, 238, 0.3)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          {/* Floating tech badges around the image */}
          <motion.div
            className="absolute -top-2 -left-2 bg-cyan-400/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-black border border-cyan-300"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity }
            }}
          >
            AI
          </motion.div>

          <motion.div
            className="absolute -top-2 -right-2 bg-purple-400/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-white border border-purple-300"
            animate={{ 
              rotate: [360, 0],
              y: [0, -5, 0]
            }}
            transition={{ 
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              y: { duration: 3, repeat: Infinity }
            }}
          >
            ML
          </motion.div>

          <motion.div
            className="absolute -bottom-2 -left-2 bg-green-400/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-black border border-green-300"
            animate={{ 
              rotate: [0, -360],
              x: [0, 3, 0]
            }}
            transition={{ 
              rotate: { duration: 18, repeat: Infinity, ease: "linear" },
              x: { duration: 2.5, repeat: Infinity }
            }}
          >
            DEV
          </motion.div>

          <motion.div
            className="absolute -bottom-2 -right-2 bg-pink-400/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-black border border-pink-300"
            animate={{ 
              rotate: [360, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              rotate: { duration: 22, repeat: Infinity, ease: "linear" },
              scale: { duration: 2.8, repeat: Infinity }
            }}
          >
            OPS
          </motion.div>
        </div>
      </motion.div>
      
      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-cyan-400 rounded-full opacity-60"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-15, 15, -15],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3
          }}
        />
      ))}
      
      {/* Status indicator */}
      <motion.div
        className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-cyan-400 text-sm font-mono tracking-wider border border-cyan-400/20"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {isThinking ? 'Processing...' : 'AI Ready'}
      </motion.div>
    </div>
  )
}

export default AIAvatar