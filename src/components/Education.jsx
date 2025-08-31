import React from 'react'
import { motion } from 'framer-motion'

const Education = () => {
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

  const coursework = [
    "Data Structures & Algorithms",
    "Operating Systems",
    "DBMS",
    "OOP",
    "Machine Learning",
    "Web Technologies"
  ]

  return (
    <section id="education" className="section-padding">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <motion.h2
            variants={itemVariants}
            className="section-title mb-12"
          >
            Education
          </motion.h2>

          {/* Education Card */}
          <motion.div
            variants={itemVariants}
            className="bg-light/20 rounded-2xl shadow-xl p-8 md:p-12 border border-primary/10"
          >
            {/* Degree Info */}
            <div className="text-center mb-8">
              <motion.h3
                variants={itemVariants}
                className="text-2xl md:text-3xl font-bold text-primary mb-4"
              >
                Bachelor of Technology – Computer Science & Engineering
              </motion.h3>
              
              <motion.p
                variants={itemVariants}
                className="text-xl text-accent/90 mb-2"
              >
                Shri Guru Gobind Singhji Institute of Engineering & Technology
              </motion.p>
              
              <motion.p
                variants={itemVariants}
                className="text-lg text-accent/80 mb-4"
              >
                Nanded, Maharashtra
              </motion.p>
              
              <motion.div
                variants={itemVariants}
                className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold"
              >
                2022 – 2026 (expected)
              </motion.div>
            </div>

            {/* Relevant Coursework */}
            <motion.div
              variants={itemVariants}
              className="border-t border-primary/10 pt-8"
            >
              <h4 className="text-xl font-semibold text-dark mb-6 text-center">
                Relevant Coursework
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coursework.map((course, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-3 p-3 bg-dark/40 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-accent font-medium">{course}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-secondary/30 to-dark/40 rounded-xl p-6 border border-primary/10">
              <h4 className="text-lg font-semibold text-dark mb-3">
                Current Focus Areas
              </h4>
              <p className="text-accent/80">
                Actively pursuing advanced studies in Full Stack Development, Machine Learning, and Data Structures & Algorithms to enhance my technical expertise.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
