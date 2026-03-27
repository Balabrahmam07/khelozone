import CTABand from "./components/landing/CTABand"
import FAQSection from "./components/landing/FAQSection"
import FeaturesSection from "./components/landing/FeaturesSection"
import Footer from "./components/landing/Footer"
import NearMeSection from "./components/landing/NearMeSection"
import SportsMarquee from "./components/landing/SportsMarquee"
import TestimonialsSection from "./components/landing/TestimonialsSection"
import WelcomeSection from "./components/landing/WelcomeSection"

const Homepage = () => {
  return (
    <div className=''>
      <WelcomeSection/>
      <SportsMarquee/>
      <NearMeSection/>
      <FeaturesSection/>
      <TestimonialsSection/>
      <CTABand/>
      <FAQSection/>
      <Footer/>
    </div>
  )
}

export default Homepage