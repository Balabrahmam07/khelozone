import FeaturesSection from "./components/landing/FeaturesSection"
import NearMeSection from "./components/landing/NearMeSection"
import SportsMarquee from "./components/landing/SportsMarquee"
import WelcomeSection from "./components/landing/WelcomeSection"

const Homepage = () => {
  return (
    <div className=''>
      <WelcomeSection/>
      <SportsMarquee/>
      <NearMeSection/>
      <FeaturesSection/>
    </div>
  )
}

export default Homepage