'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function WhyStockholmSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-deep-brown/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-deep-brown mb-6">
            Why Stockholm?
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6" />
          <p className="text-deep-brown/70 text-xl max-w-3xl mx-auto">
            A market opportunity hiding in plain sight
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* High Coffee Consumption */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border-2 border-terracotta/20 hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-terracotta/10 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-terracotta" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
                </svg>
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-5xl md:text-6xl text-terracotta mb-4">3rd</h3>
              <p className="text-deep-brown text-xl font-semibold mb-3">
                In the World
              </p>
              <p className="text-deep-brown/70 text-lg leading-relaxed">
                Sweden ranks <strong className="text-terracotta">3rd globally</strong> for coffee consumption per capita. Swedes are passionate coffee lovers.
              </p>
            </div>
          </motion.div>

          {/* Low Café Density */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border-2 border-deep-brown/20 hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-deep-brown/10 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-deep-brown" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                </svg>
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-serif text-5xl md:text-6xl text-deep-brown mb-4">Lower</h3>
              <p className="text-deep-brown text-xl font-semibold mb-3">
                Café Density
              </p>
              <p className="text-deep-brown/70 text-lg leading-relaxed">
                Yet Stockholm has <strong className="text-deep-brown">fewer coffee shops per inhabitant</strong> than other European capitals.
              </p>
            </div>
          </motion.div>
        </div>

        {/* The Opportunity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-terracotta/10 to-deep-brown/10 rounded-2xl p-8 md:p-12 border border-terracotta/20">
            <svg className="w-12 h-12 text-terracotta mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9,1V2H15V1H17V2H20A2,2 0 0,1 22,4V7H2V4A2,2 0 0,1 4,2H7V1H9M2,9H22V20A2,2 0 0,1 20,22H4A2,2 0 0,1 2,20V9M12,10L8,14H11V18H13V14H16L12,10Z"/>
            </svg>
            <h3 className="font-serif text-3xl md:text-4xl text-deep-brown mb-4">
              The Perfect Market Gap
            </h3>
            <p className="text-deep-brown/80 text-lg md:text-xl leading-relaxed">
              High demand for coffee experiences meets limited specialty café offerings.
              <strong className="text-terracotta"> This is where Italian espresso culture can thrive.</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
