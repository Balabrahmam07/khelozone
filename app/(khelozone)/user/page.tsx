import SearchSports from "../../components/UserPage/SearchSports"
import SportsMarquee from "../../components/landing/SportsMarquee"
import NearMeSection from "../../components/landing/NearMeSection"

const userPage = () => {
  return (
    <div>
      <SearchSports />
      <SportsMarquee />
      <div className="pt-0 mt-0">
        <NearMeSection/>
      </div>
      
    </div>
  )
}

export default userPage
