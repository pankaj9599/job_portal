import { jobList } from "../../Data/Data"; // ✅ correct
import Jobcards from './Jobcards';
import Sort from './Sort';
function Jobs() {
  return (
  
    <div className=' px-3 p-9'>
        <div className='flex justify-between m-3'>

      <div className='text-4xl font-bold text-bright-sun-500'>Recommended Jobs</div>
        <Sort/> 
        </div>
       <div className="flex flex-wrap gap-4 justify-start items-center ">
  {jobList.map((job, index) => (
    <div key={index} className="w-[23%] h-[25%] min-w-[250px] hover:scale-105 transition duration-300  hover:cursor-pointer  ">
      <Jobcards {...job} />
    </div>
  ))} 
</div>


    </div>
  )
}

export default Jobs
