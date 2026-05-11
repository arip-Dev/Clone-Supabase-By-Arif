import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './component/Navbar/Navbar'
import HeroSection from './component/Hero-section/Herosection'
import BrandSection from './component/Brand-section/TrustedBy'
import SupabaseProductsGrid from './component/Cardfunctiongrid/SupabaseProductsGrid'
import Footer from './component/Footer/Footer'
import CallToAction from './component/CTA'
import OpenSourceSection from './component/Opensourcesection'
import TestimonialMarquee from './component/Tweets'
import JoinCommunity from './component/JoinCommunity'
import DashboardFeature from './component/DashboardFeature'
import CardBackgroundSVG from './component/TechCard'
import ExamplesSection from './component/ExamplesSection'
import CustomersMarquee from './component/Customercard'
import FrameworksSection from './component/FrameworksSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <HeroSection />
      <BrandSection />
      {/* <FeaturesGrid /> */}
      <SupabaseProductsGrid />
      <FrameworksSection />
      <CustomersMarquee />
      <ExamplesSection />
      <CardBackgroundSVG />
      <DashboardFeature />
      <JoinCommunity />
      <TestimonialMarquee />
      <OpenSourceSection />
      <CallToAction />
      <Footer />
    </>
  )
}

export default App
