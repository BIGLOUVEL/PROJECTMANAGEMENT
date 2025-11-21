'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stakeholders = [
  {
    name: 'Italian Coffee Suppliers',
    description: 'Premium beans and authentic Italian products',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C10.9 2 10 2.9 10 4C10 4.5 10.2 4.9 10.5 5.3C9.6 5.8 9 6.8 9 8C9 9.7 10.3 11 12 11C13.7 11 15 9.7 15 8C15 6.8 14.4 5.8 13.5 5.3C13.8 4.9 14 4.5 14 4C14 2.9 13.1 2 12 2M12 13C8.7 13 6 15.7 6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19C18 15.7 15.3 13 12 13Z"/>
      </svg>
    ),
  },
  {
    name: 'Stockholm Partners',
    description: 'Local venues and community collaborators',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
      </svg>
    ),
  },
  {
    name: 'Local Authorities',
    description: 'City of Stockholm support and permits',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,3L2,12H5V20H19V12H22L12,3M11,8H13V13H11V8M11,15H13V17H11V15Z"/>
      </svg>
    ),
  },
  {
    name: 'Student Team',
    description: 'Passionate founders bringing cultures together',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z"/>
      </svg>
    ),
  },
]

export default function StakeholdersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-cream relative">
      <div className="container mx-auto px-4 max-w-7xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-deep-brown mb-6">
            Our Partners
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6" />
          <p className="text-deep-brown/70 text-xl max-w-3xl mx-auto">
            A collaboration of passionate people bringing authentic Italian coffee culture to Stockholm
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stakeholders.map((stakeholder, index) => (
            <motion.div
              key={stakeholder.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center text-terracotta mb-4 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                {stakeholder.icon}
              </div>
              <h3 className="font-serif text-lg md:text-xl text-deep-brown mb-2">
                {stakeholder.name}
              </h3>
              <p className="text-deep-brown/70 text-sm">
                {stakeholder.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white rounded-2xl p-12 shadow-lg"
        >
          <p className="text-center text-deep-brown/60 mb-8 text-sm uppercase tracking-wider">
            In Collaboration With
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {/* TODO: Replace with actual partner logos */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-20 bg-deep-brown/5 rounded-lg flex items-center justify-center text-deep-brown/30 hover:bg-deep-brown/10 transition-colors"
              >
                <span className="text-xs">Partner Logo {i}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="font-serif text-xl md:text-2xl text-deep-brown/60 italic max-w-3xl mx-auto">
            "Together, we're creating more than a café—we're building a bridge between cultures, one espresso at a time."
          </p>
        </motion.blockquote>
      </div>
    </section>
  )
}
