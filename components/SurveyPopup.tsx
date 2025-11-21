'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SurveyPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [responses, setResponses] = useState({
    permanentCafe: '',
    onlineBeans: '',
    email: '',
  })

  useEffect(() => {
    // Check if user has already seen the popup
    const hasSeenSurvey = localStorage.getItem('hasSeenSurvey')

    if (!hasSeenSurvey) {
      // Show popup after 3 seconds
      const timer = setTimeout(() => {
        setIsOpen(true)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    localStorage.setItem('hasSeenSurvey', 'true')
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // TODO: Implement actual submission logic (send to backend/email service)
    console.log('Survey responses:', responses)

    // Close popup and mark as seen
    handleClose()

    // Show thank you message
    alert('Thank you for your participation! We will keep you informed.')
  }

  const updateResponse = (field: keyof typeof responses, value: string) => {
    setResponses(prev => ({ ...prev, [field]: value }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-cream rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-deep-brown/10 hover:bg-deep-brown/20 transition-colors text-deep-brown"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Content */}
              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-terracotta rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-cream" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
                    </svg>
                  </div>
                  <h2 className="font-serif text-3xl text-deep-brown mb-2">
                    Your Opinion Matters!
                  </h2>
                  <p className="text-deep-brown/70">
                    Help us shape the future of Fika di Roma
                  </p>
                </div>

                {/* Progress indicator */}
                <div className="flex gap-2 mb-8">
                  {[1, 2, 3].map((step) => (
                    <div
                      key={step}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        step <= currentStep ? 'bg-terracotta' : 'bg-deep-brown/20'
                      }`}
                    />
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Step 1: Permanent Café */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-serif text-2xl text-deep-brown mb-4">
                          A Permanent Café in Stockholm?
                        </h3>
                        <p className="text-deep-brown/70 mb-6">
                          Would you be interested in a permanent Fika di Roma café opening after our pop-up?
                        </p>
                        <div className="space-y-3">
                          {[
                            { value: 'very-interested', label: 'Very interested!' },
                            { value: 'interested', label: 'Somewhat interested' },
                            { value: 'maybe', label: 'Maybe' },
                            { value: 'not-interested', label: 'Not really' },
                          ].map((option) => (
                            <label
                              key={option.value}
                              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                responses.permanentCafe === option.value
                                  ? 'border-terracotta bg-terracotta/10'
                                  : 'border-deep-brown/20 hover:border-terracotta/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="permanentCafe"
                                value={option.value}
                                checked={responses.permanentCafe === option.value}
                                onChange={(e) => updateResponse('permanentCafe', e.target.value)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                                responses.permanentCafe === option.value
                                  ? 'border-terracotta'
                                  : 'border-deep-brown/40'
                              }`}>
                                {responses.permanentCafe === option.value && (
                                  <div className="w-3 h-3 rounded-full bg-terracotta" />
                                )}
                              </div>
                              <span className="text-deep-brown font-medium">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={!responses.permanentCafe}
                        className={`w-full py-4 rounded-full font-medium transition-all ${
                          responses.permanentCafe
                            ? 'bg-terracotta text-cream hover:bg-terracotta/90 hover:scale-105'
                            : 'bg-deep-brown/20 text-deep-brown/40 cursor-not-allowed'
                        }`}
                      >
                        Next
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Online Coffee Beans */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-serif text-2xl text-deep-brown mb-4">
                          Coffee Beans Online?
                        </h3>
                        <p className="text-deep-brown/70 mb-6">
                          Would you be interested in buying our Italian coffee beans online to make your espresso at home?
                        </p>
                        <div className="space-y-3">
                          {[
                            { value: 'definitely', label: 'Yes, definitely!' },
                            { value: 'probably', label: 'Probably' },
                            { value: 'maybe', label: 'Maybe' },
                            { value: 'no', label: 'No, not for me' },
                          ].map((option) => (
                            <label
                              key={option.value}
                              className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                responses.onlineBeans === option.value
                                  ? 'border-terracotta bg-terracotta/10'
                                  : 'border-deep-brown/20 hover:border-terracotta/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="onlineBeans"
                                value={option.value}
                                checked={responses.onlineBeans === option.value}
                                onChange={(e) => updateResponse('onlineBeans', e.target.value)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                                responses.onlineBeans === option.value
                                  ? 'border-terracotta'
                                  : 'border-deep-brown/40'
                              }`}>
                                {responses.onlineBeans === option.value && (
                                  <div className="w-3 h-3 rounded-full bg-terracotta" />
                                )}
                              </div>
                              <span className="text-deep-brown font-medium">{option.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex-1 py-4 rounded-full font-medium bg-deep-brown/10 text-deep-brown hover:bg-deep-brown/20 transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={!responses.onlineBeans}
                          className={`flex-1 py-4 rounded-full font-medium transition-all ${
                            responses.onlineBeans
                              ? 'bg-terracotta text-cream hover:bg-terracotta/90 hover:scale-105'
                              : 'bg-deep-brown/20 text-deep-brown/40 cursor-not-allowed'
                          }`}
                        >
                          Next
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Email */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="font-serif text-2xl text-deep-brown mb-4">
                          Stay in Touch!
                        </h3>
                        <p className="text-deep-brown/70 mb-6">
                          Leave us your email to be informed about our news and the pop-up opening.
                        </p>
                        <input
                          type="email"
                          value={responses.email}
                          onChange={(e) => updateResponse('email', e.target.value)}
                          placeholder="your.email@example.com"
                          required
                          className="w-full px-6 py-4 rounded-full border-2 border-deep-brown/20 focus:border-terracotta focus:outline-none transition-colors bg-white text-deep-brown"
                        />
                        <p className="text-deep-brown/50 text-sm mt-3 text-center">
                          We respect your privacy. No spam, promise! ☕
                        </p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="flex-1 py-4 rounded-full font-medium bg-deep-brown/10 text-deep-brown hover:bg-deep-brown/20 transition-all"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={!responses.email}
                          className={`flex-1 py-4 rounded-full font-medium transition-all ${
                            responses.email
                              ? 'bg-terracotta text-cream hover:bg-terracotta/90 hover:scale-105 shadow-lg'
                              : 'bg-deep-brown/20 text-deep-brown/40 cursor-not-allowed'
                          }`}
                        >
                          Submit
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>

                {/* Skip option */}
                <button
                  onClick={handleClose}
                  className="w-full text-center text-deep-brown/50 hover:text-deep-brown/70 text-sm mt-4 transition-colors"
                >
                  Skip for now
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
