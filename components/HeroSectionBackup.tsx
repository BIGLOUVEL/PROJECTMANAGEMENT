'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function HeroSectionBackup() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image - Replace with actual video */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-deep-brown/40 to-cream/90 z-10" />
        {/* TODO: Replace with actual video element or high-quality image */}
        {/* <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video> */}
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2340')",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream mb-6 leading-tight">
            Where Italian Espresso<br />
            <span className="italic">Meets</span> Swedish Fika
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-cream/90 text-lg md:text-xl lg:text-2xl mb-12 font-light"
        >
          A limited-time experience in the heart of Stockholm — Spring 2026
        </motion.p>

        <motion.a
          href="#story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="inline-block bg-terracotta hover:bg-terracotta/90 text-cream px-10 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 shadow-xl"
        >
          Discover the Experience
        </motion.a>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cream/70 rounded-full mt-2" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
