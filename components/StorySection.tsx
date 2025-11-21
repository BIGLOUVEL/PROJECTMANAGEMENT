'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function StorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="story" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-terracotta/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-deep-brown/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-deep-brown mb-6">
            The Story
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* TODO: Replace with actual image */}
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/40 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="font-serif text-3xl md:text-4xl text-deep-brown mb-4">
              Italy's Passion for Coffee<br />
              <span className="text-terracotta italic">Meets</span> Sweden's Fika Tradition
            </h3>
            <p className="text-deep-brown/80 text-lg leading-relaxed">
              In Italy, coffee is not just a beverage—it's a ritual, an art form, a moment of
              pure pleasure savored at the bar. Each espresso tells a story of tradition,
              craftsmanship, and passion passed down through generations.
            </p>
            <p className="text-deep-brown/80 text-lg leading-relaxed">
              In Sweden, <em>fika</em> is the sacred pause in the day—a moment to slow down,
              connect with friends, and appreciate life's simple pleasures over coffee and pastries.
            </p>
            <p className="text-deep-brown/80 text-lg leading-relaxed font-medium">
              Our pop-up café brings these two cultures together, creating an authentic space
              where Italian espresso culture and Swedish fika tradition unite in perfect harmony.
            </p>
          </motion.div>
        </div>

        {/* Illustrated Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {/* Coffee Bean Icon */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-terracotta/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-terracotta" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C10.9 2 10 2.9 10 4C10 4.5 10.2 4.9 10.5 5.3C9.6 5.8 9 6.8 9 8C9 9.7 10.3 11 12 11C13.7 11 15 9.7 15 8C15 6.8 14.4 5.8 13.5 5.3C13.8 4.9 14 4.5 14 4C14 2.9 13.1 2 12 2M12 13C8.7 13 6 15.7 6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19C18 15.7 15.3 13 12 13Z"/>
              </svg>
            </div>
            <h4 className="font-serif text-xl text-deep-brown">Premium Beans</h4>
            <p className="text-deep-brown/70">Sourced from Italy's finest roasters</p>
          </div>

          {/* Cup Icon */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-deep-brown/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-deep-brown" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
              </svg>
            </div>
            <h4 className="font-serif text-xl text-deep-brown">Artisan Craft</h4>
            <p className="text-deep-brown/70">Every cup made with precision and care</p>
          </div>

          {/* Community Icon */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-terracotta/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-terracotta" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16,17V19H2V17S2,13 9,13 16,17 16,17M12.5,7.5A3.5,3.5 0 0,1 9,11A3.5,3.5 0 0,1 5.5,7.5A3.5,3.5 0 0,1 9,4A3.5,3.5 0 0,1 12.5,7.5M15.94,13C16.62,13.67 17,14.5 17,15.5V19H22V17S22,13.37 15.94,13M15,4A3.39,3.39 0 0,0 13.07,4.59A5,5 0 0,1 13.07,10.41A3.39,3.39 0 0,0 15,11A3.5,3.5 0 0,0 18.5,7.5A3.5,3.5 0 0,0 15,4Z"/>
              </svg>
            </div>
            <h4 className="font-serif text-xl text-deep-brown">Community Spirit</h4>
            <p className="text-deep-brown/70">A gathering place for coffee lovers</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
