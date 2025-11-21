'use client'

import React from 'react'
import { ContainerScroll } from '@/components/ui/container-scroll-animation'
import { Typewriter } from '@/components/ui/typewriter-text'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <div className="flex flex-col overflow-hidden bg-gradient-to-b from-dusk-blue via-dusk-blue/95 to-bone">
      <ContainerScroll
        titleComponent={
          <div className="relative z-20 text-center px-4 pt-20 md:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
                <span className="block">Where Italian Espresso</span>
                <span className="block mt-4">
                  <span className="italic text-harvest-gold">Meets</span>{" "}
                  <Typewriter text={["Swedish Fika", "Nordic Coffee", "Coffee Culture"]} speed={100} loop={true} className="text-white" />
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-white/90 text-lg md:text-xl lg:text-2xl mb-12 font-light max-w-3xl mx-auto"
            >
              A limited-time experience in the heart of Stockholm — Spring 2026
            </motion.p>

            <motion.a
              href="#story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="inline-block bg-harvest-gold hover:bg-harvest-gold/90 text-text-primary px-10 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Discover the Experience
            </motion.a>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }}
              className="mt-16"
            >
              <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center mx-auto">
                <div className="w-1 h-3 bg-white/70 rounded-full mt-2" />
              </div>
            </motion.div>
          </div>
        }
      >
        {/* TODO: Replace with actual café image showcasing your space */}
        <Image
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2340"
          alt="Italian Fika Stockholm - Where espresso meets fika"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-center shadow-2xl"
          draggable={false}
          priority
        />
      </ContainerScroll>
    </div>
  )
}
