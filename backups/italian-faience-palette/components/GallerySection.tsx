'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

// TODO: Replace these placeholder images with actual project photos
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2340',
    caption: 'Authentic Italian espresso crafted with passion',
    category: 'coffee',
  },
  {
    src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2187',
    caption: 'The art of the perfect cappuccino',
    category: 'coffee',
  },
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2347',
    caption: 'Cozy Nordic-inspired interior',
    category: 'atmosphere',
  },
  {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2187',
    caption: 'Fresh pastries for your fika moment',
    category: 'food',
  },
  {
    src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2340',
    caption: 'Master baristas at work',
    category: 'people',
  },
  {
    src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=2232',
    caption: 'Where Stockholm meets Italian tradition',
    category: 'atmosphere',
  },
]

export default function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-bone relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-dusk-blue mb-6">
            A Taste of Italy, A Feeling of Sweden
          </h2>
          <div className="w-20 h-1 bg-harvest-gold mx-auto mb-6" />
          <p className="text-dusk-blue/70 text-xl max-w-3xl mx-auto">
            Step inside our world where every detail tells a story
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Main Image Container */}
          <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${image.src}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-olive-bark/80 via-olive-bark/20 to-transparent" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-20">
                  <motion.p
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="font-serif text-2xl md:text-4xl mb-2"
                  >
                    {image.caption}
                  </motion.p>
                  <span className="inline-block bg-harvest-gold/80 px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                    {image.category}
                  </span>
                </div>
              </div>
            ))}

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-bone/90 hover:bg-bone rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6 text-dusk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-bone/90 hover:bg-bone rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
              aria-label="Next image"
            >
              <svg className="w-6 h-6 text-dusk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-12 h-3 bg-harvest-gold'
                    : 'w-3 h-3 bg-dusk-blue/30 hover:bg-dusk-blue/50'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Thumbnail Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-12 max-w-5xl mx-auto"
        >
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`aspect-square rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 ${
                index === currentIndex ? 'ring-4 ring-harvest-gold shadow-xl' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${image.src}')` }}
              />
            </button>
          ))}
        </motion.div>

        {/* Instagram Feed Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-dusk-blue/70 text-lg mb-4">
            Follow our journey on Instagram
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-harvest-gold hover:text-harvest-gold/80 text-xl font-medium transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            #ItalianFikaStockholm
          </a>
        </motion.div>
      </div>
    </section>
  )
}
