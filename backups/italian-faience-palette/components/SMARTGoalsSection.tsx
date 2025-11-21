'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const goals = [
  {
    id: 1,
    title: 'Visitor Experience Excellence',
    metric: '2,000',
    unit: 'visitors',
    satisfaction: 85,
    description: 'Welcome 2,000 visitors with 85% satisfaction rate',
    details: [
      'Authentic Italian coffee experience',
      'Premium service standards',
      'Cultural immersion',
    ],
    color: 'harvest-gold',
  },
  {
    id: 2,
    title: 'Social Impact & Media Reach',
    metric: '500+',
    unit: 'social interactions',
    mediaFeatures: 3,
    description: '500+ social media interactions and 3 media features',
    details: [
      'Instagram & social media engagement',
      'Food & culture publications',
      'Community storytelling',
    ],
    color: 'dusk-blue',
  },
]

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

  return <span ref={ref}>{count}</span>
}

export default function SMARTGoalsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-olive-bark text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-harvest-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-dusk-blue/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Our Goals</h2>
          <div className="w-20 h-1 bg-harvest-gold mx-auto mb-6" />
          <p className="text-white/80 text-xl max-w-3xl mx-auto">
            Measurable objectives for a meaningful cultural experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              <div className="mb-6">
                <h3 className="font-serif text-3xl mb-4">{goal.title}</h3>
                <p className="text-white/70 text-lg">{goal.description}</p>
              </div>

              {/* Metric Display */}
              <div className={`text-center py-8 px-6 rounded-xl mb-6 ${
                goal.color === 'harvest-gold' ? 'bg-harvest-gold/20' : 'bg-dusk-blue/20'
              }`}>
                <div className="font-serif text-6xl md:text-7xl mb-2">
                  {goal.metric}
                </div>
                <div className="text-white/80 text-xl uppercase tracking-wider">
                  {goal.unit}
                </div>
              </div>

              {/* Progress Bars */}
              {goal.satisfaction && (
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-white/90">Customer Satisfaction</span>
                    <span className="font-semibold">
                      <CountUpAnimation end={goal.satisfaction} />%
                    </span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${goal.satisfaction}%` } : {}}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                      className="h-full bg-gradient-to-r from-harvest-gold to-harvest-gold/70 rounded-full"
                    />
                  </div>
                </div>
              )}

              {goal.mediaFeatures && (
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-white/90">Media Features</span>
                    <span className="font-semibold">
                      <CountUpAnimation end={goal.mediaFeatures} duration={1500} /> publications
                    </span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${(goal.mediaFeatures / 5) * 100}%` } : {}}
                      transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                      className="h-full bg-gradient-to-r from-dusk-blue to-dusk-blue/70 rounded-full"
                    />
                  </div>
                </div>
              )}

              {/* Details List */}
              <ul className="space-y-3">
                {goal.details.map((detail, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.1 + index * 0.2 }}
                    className="flex items-center text-white/80"
                  >
                    <svg className="w-5 h-5 text-harvest-gold mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {detail}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Success Metrics Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-harvest-gold/20 to-dusk-blue/20 rounded-2xl p-8 text-center"
        >
          <h3 className="font-serif text-2xl md:text-3xl mb-4">
            Bringing Italian Coffee Culture to Stockholm
          </h3>
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            Every metric reflects our commitment to authenticity, community, and excellence.
            We're not just serving coffee—we're creating cultural connections.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
