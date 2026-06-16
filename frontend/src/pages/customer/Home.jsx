import HeroSection from './HomeSections/HeroSection'
import OurCategoriesSections from './HomeSections/OurCategoriesSections'
import TopRestaurantsSection from './HomeSections/TopRestaurantsSection'
import SpecialOffers from './HomeSections/SpecialOffers'
// import AppDownloadSection from './HomeSections/AppDownloadSection'
import MobileAppDownload from './HomeSections/MobileAppDownload'
import WhyChooseUsSection from './HomeSections/WhyChooseUsSection'

/**
 * Home Page Component
 * 
 * Main landing page displaying the complete user journey:
 * 1. Hero section - eye-catching welcome banner with call-to-action
 * 2. Category sections - food categories for easy navigation
 * 3. Special offers - promotional deals and discounts
 * 4. Top restaurants - featured restaurant listings
 * 5. Mobile app download - encourage users to order from the app
 * 6. Why choose us - value propositions and trust building
 * 
 * Uses gradient background for visual appeal and responsive design
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8E7] to-white">
      {/* Hero Section - First impression and main CTA */}
      <HeroSection />
      
      {/* Categories Section - Help users find what they're looking for */}
      <OurCategoriesSections />
      
      {/* Special Offers Section - Drive conversions with promotions */}
      <SpecialOffers />
      
      {/* Top Restaurants Section - Showcase best performing restaurants */}
      <TopRestaurantsSection />
      
      {/* Download App Section - Mobile app promotion with phone mockup */}
      {/* <AppDownloadSection /> */}
      <MobileAppDownload />

      {/* Why Choose Us Section - Build trust and confidence in the platform */}
      <WhyChooseUsSection />
    </div>
  )
}
