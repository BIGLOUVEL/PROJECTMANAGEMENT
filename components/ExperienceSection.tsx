'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
      </svg>
    ),
    title: 'Authentic Italian Coffee',
    description: 'Experience the true essence of Italian coffee culture with expertly crafted espresso, cappuccino, and ristretto. Each cup honors centuries of Italian barista tradition.',
    gradient: 'from-terracotta/20 to-terracotta/5',
    borderColor: 'border-terracotta/30',
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z"/>
      </svg>
    ),
    title: 'The Spirit of Fika',
    description: 'Embrace Sweden\'s beloved tradition of pausing to connect over coffee. Our cozy space invites you to slow down, savor, and share moments with friends.',
    gradient: 'from-deep-brown/20 to-deep-brown/5',
    borderColor: 'border-deep-brown/30',
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
      </svg>
    ),
    title: 'Limited-Time Pop-Up',
    description: 'This exclusive cultural experience is fleeting by design. Visit us in central Stockholm from April to June 2026 for a unique fusion you won\'t find anywhere else.',
    gradient: 'from-deep-brown/20 to-deep-brown/5',
    borderColor: 'border-deep-brown/30',
  },
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-cream to-white relative">
      <div className="container mx-auto px-4 max-w-7xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-deep-brown mb-6">
            The Experience
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6" />
          <p className="text-deep-brown/70 text-xl max-w-3xl mx-auto">
            Three pillars of an unforgettable coffee journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`bg-gradient-to-br ${exp.gradient} backdrop-blur-sm rounded-2xl p-8 border-2 ${exp.borderColor} hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 text-deep-brown shadow-lg group-hover:scale-110 transition-transform duration-300">
                {exp.icon}
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-deep-brown mb-4">
                {exp.title}
              </h3>

              <p className="text-deep-brown/80 leading-relaxed text-lg">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Decorative quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="font-serif text-2xl md:text-4xl text-deep-brown/60 italic max-w-4xl mx-auto">
            "Coffee is a language in itself."
          </p>
          <cite className="text-terracotta text-lg mt-4 block not-italic">
            — Jackie Chan
          </cite>
        </motion.blockquote>
      </div>
    </section>
  )
}
