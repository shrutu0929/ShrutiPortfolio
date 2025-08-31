import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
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

  const skillCategories = [
    {
      title: "Frontend",
      icon: "🎨",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "UI/UX"]
    },
    {
      title: "Backend",
      icon: "⚙️",
      skills: ["Node.js", "Express.js", "Supabase", "Firebase"]
    },
    {
      title: "Database",
      icon: "🗄️",
      skills: ["MySQL", "MongoDB"]
    },
    {
      title: "Programming",
      icon: "💻",
      skills: ["Java", "C", "Python (Basics)"]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      skills: ["Git", "GitHub", "Postman", "Vercel", "Netlify", "Figma"]
    },
    {
      title: "CS Fundamentals",
      icon: "🧠",
      skills: ["OOP", "Operating Systems", "DBMS", "DSA"]
    }
  ]

  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Title */}
          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            Technical Skills
          </motion.h2>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-secondary/30 to-dark/40 rounded-2xl p-6 shadow-lg border border-primary/10 hover:shadow-xl transition-all duration-300"
              >
                {/* Category Header */}
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-bold text-accent neon-text">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-3 p-2 rounded-lg bg-dark/40 hover:bg-primary/20 transition-colors duration-200"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-accent font-medium text-sm">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-dark mb-4">
                Continuous Learning
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                I'm constantly expanding my skill set and staying updated with the latest technologies. 
                My focus is on building robust, scalable applications while maintaining clean and efficient code practices.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
