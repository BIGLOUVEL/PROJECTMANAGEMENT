'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

function CountUpAnimation({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end, duration])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

const figures = [
  {
    value: 12,
    suffix: ' weeks',
    label: 'Duration',
    description: 'April to June 2026',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
      </svg>
    ),
    color: 'terracotta',
  },
  {
    value: 6,
    suffix: ' days/week',
    label: 'Opening Schedule',
    description: 'Consistent service',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
      </svg>
    ),
    color: 'deep-brown',
  },
  {
    value: 250,
    suffix: ' visitors/day',
    label: 'Daily Target',
    description: 'Peak experience quality',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16,17V19H2V17S2,13 9,13 16,17 16,17M12.5,7.5A3.5,3.5 0 0,1 9,11A3.5,3.5 0 0,1 5.5,7.5A3.5,3.5 0 0,1 9,4A3.5,3.5 0 0,1 12.5,7.5M15.94,13C16.62,13.67 17,14.5 17,15.5V19H22V17S22,13.37 15.94,13M15,4A3.39,3.39 0 0,0 13.07,4.59A5,5 0 0,1 13.07,10.41A3.39,3.39 0 0,0 15,11A3.5,3.5 0 0,0 18.5,7.5A3.5,3.5 0 0,0 15,4Z"/>
      </svg>
    ),
    color: 'terracotta',
  },
  {
    value: 18000,
    suffix: ' total',
    label: 'Expected Visitors',
    description: 'Throughout the pop-up',
    icon: (
      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z"/>
      </svg>
    ),
    color: 'deep-brown',
  },
]

export default function KeyFiguresSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="goals" className="py-24 md:py-32 bg-gradient-to-b from-cream to-white relative overflow-hidden">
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
            Key Figures & Goals
          </h2>
          <div className="w-20 h-1 bg-terracotta mx-auto mb-6" />
          <p className="text-deep-brown/70 text-xl max-w-3xl mx-auto">
            A clear vision with measurable objectives
          </p>
        </motion.div>

        {/* Key Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {figures.map((figure, index) => (
            <motion.div
              key={figure.label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-xl border-2 border-transparent hover:border-terracotta/30 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className={`w-16 h-16 mx-auto mb-6 bg-${figure.color}/10 rounded-full flex items-center justify-center text-${figure.color}`}>
                {figure.icon}
              </div>
              <div className="text-center">
                <div className={`font-serif text-4xl md:text-5xl text-${figure.color} mb-2`}>
                  <CountUpAnimation end={figure.value} />
                  <span className="text-2xl">{figure.suffix}</span>
                </div>
                <h3 className="font-semibold text-deep-brown text-lg mb-2">
                  {figure.label}
                </h3>
                <p className="text-deep-brown/60 text-sm">
                  {figure.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Satisfaction Goal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-terracotta to-terracotta/90 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-serif text-3xl md:text-4xl mb-4">
                  Our Success Metric
                </h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  We aim to achieve an <strong>85%+ visitor satisfaction rate</strong>, ensuring that every guest leaves with an unforgettable experience of Italian coffee culture meeting Swedish fika tradition.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-4 border-white/40">
                  <div className="text-center">
                    <div className="font-serif text-5xl font-bold">85%</div>
                    <div className="text-sm font-medium mt-1">Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
