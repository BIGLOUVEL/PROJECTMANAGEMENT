'use client'

import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import StorySection from '@/components/StorySection'
import WhyStockholmSection from '@/components/WhyStockholmSection'
import ExperienceSection from '@/components/ExperienceSection'
import KeyFiguresSection from '@/components/KeyFiguresSection'
import ImpactSection from '@/components/ImpactSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import SurveyPopup from '@/components/SurveyPopup'

export default function Home() {
  return (
    <main className="relative">
      {/* Survey Popup */}
      <SurveyPopup />

      {/* Sticky Navigation */}
      <Navbar />

      {/* All Sections in Logical Order */}
      <HeroSection />
      <StorySection />
      <WhyStockholmSection />
      <div id="experience">
        <ExperienceSection />
      </div>
      <KeyFiguresSection />
      <ImpactSection />
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
