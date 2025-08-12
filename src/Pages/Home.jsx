import Findjob from '../Components/Landingpage/Findjob'
import Companies from '../Components/Landingpage/Companies'
import Jobcategory from '../Components/Landingpage/Jobcategory'
import Working from '../Components/Landingpage/Working'
import Testmonials from '../Components/Landingpage/Testimonials'
const Home = () => {
  return (
   <div className="bg-mine-shaft-950 min-h-[100vh] text-white font-['Poppins']">


      <Findjob/>
      <Companies/>
      <Jobcategory/>
      <Working/>
      <Testmonials/>
   
    </div>
  )
}

export default Home
