'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const risks = [
  {
    title: 'Coffee Preferences',
    challenge: 'Swedes may prefer filter coffee over espresso',
    solution: 'Educational tastings and cultural storytelling',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
      </svg>
    ),
  },
  {
    title: 'Market Competition',
    challenge: 'Established cafés and chains in Stockholm',
    solution: 'Unique cultural fusion and limited-time exclusivity',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5,3C3.89,3 3,3.9 3,5V19C3,20.1 3.89,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.9 20.1,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z"/>
      </svg>
    ),
  },
  {
    title: 'Logistics & Supply',
    challenge: 'Importing authentic Italian products',
    solution: 'Established partnerships with Italian suppliers',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18,18.5A1.5,1.5 0 0,1 16.5,17A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 19.5,17A1.5,1.5 0 0,1 18,18.5M19.5,9.5L21.46,12H17V9.5M6,18.5A1.5,1.5 0 0,1 4.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,17A1.5,1.5 0 0,1 6,18.5M20,8H17V4H3C1.89,4 1,4.89 1,6V17H3A3,3 0 0,0 6,20A3,3 0 0,0 9,17H15A3,3 0 0,0 18,20A3,3 0 0,0 21,17H23V12L20,8Z"/>
      </svg>
    ),
  },
  {
    title: 'Regulatory Compliance',
    challenge: 'Food safety and business permits',
    solution: 'Early coordination with local authorities',
    icon: (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z"/>
      </svg>
    ),
  },
]

export default function RisksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-bone relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-harvest-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-dusk-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-dusk-blue mb-6">
            Challenges & Solutions
          </h2>
          <div className="w-20 h-1 bg-harvest-gold mx-auto mb-6" />
          <p className="text-dusk-blue/70 text-xl max-w-3xl mx-auto">
            Every great venture faces obstacles—here's how we're prepared
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-harvest-gold via-dusk-blue to-harvest-gold opacity-30" />

          {risks.map((risk, index) => (
            <motion.div
              key={risk.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-20 ${
                index % 2 === 0 ? 'md:pr-[calc(50%+3rem)]' : 'md:pl-[calc(50%+3rem)] md:ml-auto'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 bg-harvest-gold rounded-full border-4 border-bone shadow-lg z-10 flex items-center justify-center text-white">
                {index + 1}
              </div>

              {/* Content card */}
              <div className={`ml-16 md:ml-0 bg-white rounded-xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-dusk-blue/10`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 flex-shrink-0 bg-harvest-gold/10 rounded-lg flex items-center justify-center text-harvest-gold">
                    {risk.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-2xl text-dusk-blue mb-2">
                      {risk.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="inline-block text-xs uppercase tracking-wider text-dusk-blue/50 mb-1 font-semibold">
                      Challenge
                    </span>
                    <p className="text-dusk-blue/80">
                      {risk.challenge}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-dusk-blue/10">
                    <span className="inline-block text-xs uppercase tracking-wider text-harvest-gold mb-1 font-semibold">
                      Solution
                    </span>
                    <p className="text-dusk-blue font-medium">
                      {risk.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-harvest-gold/10 to-dusk-blue/10 rounded-2xl p-8 text-center"
        >
          <h3 className="font-serif text-2xl md:text-3xl text-dusk-blue mb-4">
            Prepared for Success
          </h3>
          <p className="text-dusk-blue/80 text-lg max-w-3xl mx-auto">
            Through careful planning, strong partnerships, and adaptive strategies,
            we're ready to navigate challenges and deliver an exceptional experience.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
