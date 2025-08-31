import React from 'react'
import { motion } from 'framer-motion'
import profilePhoto from '../images/profile-photo.jpg'
const Hero = () => {
  const GITHUB_URL = 'https://github.com/shrutu0929'
  const LINKEDIN_URL = 'https://www.linkedin.com/in/shruti-kulkarni-179a28341'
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="home" className="section-padding min-h-screen flex items-center bg-gradient-to-br from-[#0b0618] via-[#141027] to-[#1a0f32] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          {/* Left: Text */}
          <div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold mb-6 text-accent neon-text"
          >
            Shruti Kulkarni
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-lg md:text-xl font-semibold mb-6 text-accent/90"
          >
            Computer Science Engineering Student | Full Stack Developer | AI/ML Enthusiast
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-accent/80 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Passionate about building scalable web apps and solving real-world problems through clean and efficient code.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 md:justify-start items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-glow btn-glow-purple"
              onClick={() => window.open('/shrutiiii.pdf', '_blank')}
            >
              Download Resume
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-glow btn-glow-blue"
              onClick={() => window.open(GITHUB_URL, '_blank')}
            >
              GitHub
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-glow btn-glow-blue"
              onClick={() => window.open(LINKEDIN_URL, '_blank')}
            >
              LinkedIn
            </motion.button>
          </motion.div>
          </div>

          {/* Right: Profile image */}
          <motion.div variants={itemVariants} className="flex justify-center md:justify-end">
            <div className="relative rounded-2xl overflow-hidden neon-border p-1">
              <img
                src={profilePhoto}
                alt="profile"
                className="w-72 h-72 md:w-96 md:h-96 object-contain rounded-xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
