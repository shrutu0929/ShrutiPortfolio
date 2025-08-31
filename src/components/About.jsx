import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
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
    <section id="about" className="section-padding">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Section Title */}
          <motion.h2
            variants={itemVariants}
            className="section-title mb-8"
          >
            About Me
          </motion.h2>

          {/* About Content */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-secondary/30 to-dark/40 rounded-2xl p-8 md:p-12 border border-primary/10"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-accent/90 leading-relaxed mb-6"
            >
              Motivated and detail-oriented third-year Computer Science Engineering student specializing in Full Stack Web Development and Artificial Intelligence & Machine Learning.
            </motion.p>
            
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-accent/90 leading-relaxed"
            >
              Strong foundation in Data Structures & Algorithms (DSA) and hands-on experience in solving real-world problems through innovative projects. Passionate about writing clean, efficient, and maintainable code.
            </motion.p>
          </motion.div>

          {/* Key Highlights */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            {[
              {
                icon: "🚀",
                title: "Full Stack Development",
                description: "Building scalable web applications with modern technologies"
              },
              {
                icon: "🤖",
                title: "AI/ML Enthusiast",
                description: "Exploring machine learning and artificial intelligence solutions"
              },
              {
                icon: "💻",
                title: "Problem Solver",
                description: "Strong DSA foundation and real-world project experience"
              }
            ].map((highlight, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-light/20 p-6 rounded-xl shadow-lg border border-primary/10"
              >
                <div className="text-4xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-semibold text-accent neon-text mb-2">{highlight.title}</h3>
                <p className="text-accent/80">{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
