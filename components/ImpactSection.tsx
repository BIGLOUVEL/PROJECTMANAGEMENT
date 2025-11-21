'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const impacts = [
  {
    title: 'Italian Espresso Culture',
    description: 'Introducing authentic Italian coffee traditions to Stockholm, sharing the art and passion of espresso craftsmanship.',
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
      </svg>
    ),
    gradient: 'from-terracotta/20 to-terracotta/5',
    borderColor: 'border-terracotta/30',
  },
  {
    title: 'Multicultural Meeting Point',
    description: 'Creating a temporary space where different cultures connect, exchange, and celebrate shared love for coffee.',
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z"/>
      </svg>
    ),
    gradient: 'from-deep-brown/20 to-deep-brown/5',
    borderColor: 'border-deep-brown/30',
  },
  {
    title: 'Reinventing Fika',
    description: 'Bringing new Italian-inspired flavors to the Swedish fika tradition, enriching the ritual with Mediterranean warmth.',
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8Z"/>
      </svg>
    ),
    gradient: 'from-terracotta/20 to-terracotta/5',
    borderColor: 'border-terracotta/30',
  },
  {
    title: 'Responsible Approach',
    description: 'Operating sustainably with recyclable cups, reduced waste, and conscious choices that respect the environment.',
    icon: (
      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
      </svg>
    ),
    gradient: 'from-deep-brown/20 to-deep-brown/5',
    borderColor: 'border-deep-brown/30',
  },
]

export default function ImpactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-deep-brown/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-deep-brown mb-6">
            Impact & Sustainability
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6" />
          <p className="text-deep-brown/70 text-xl max-w-3xl mx-auto">
            More than coffee — a cultural bridge built responsibly
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {impacts.map((impact, index) => (
            <motion.div
              key={impact.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`bg-gradient-to-br ${impact.gradient} backdrop-blur-sm rounded-2xl p-8 border-2 ${impact.borderColor} hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 bg-white rounded-xl flex items-center justify-center text-deep-brown shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {impact.icon}
                </div>

                <div className="flex-1">
                  <h3 className="font-serif text-2xl md:text-3xl text-deep-brown mb-4">
                    {impact.title}
                  </h3>
                  <p className="text-deep-brown/80 leading-relaxed text-lg">
                    {impact.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 max-w-4xl mx-auto text-center"
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border-2 border-terracotta/20">
            <svg className="w-12 h-12 text-terracotta mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
            </svg>
            <h3 className="font-serif text-3xl md:text-4xl text-deep-brown mb-4">
              Our Commitment
            </h3>
            <p className="text-deep-brown/80 text-lg leading-relaxed">
              Fika di Roma is not just about selling coffee — it's about creating meaningful experiences,
              fostering cultural exchange, and doing so in a way that respects both people and planet.
              Every cup tells a story, every visit builds a bridge.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
