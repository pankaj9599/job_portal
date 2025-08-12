import React from 'react'
import {talentList} from "../../Data/Data"
import Jobcards from "../Findjobs/Jobcards"
import {Link} from 'react-router-dom'
function Recommendedjob() {
  return (
     <Link to={"/jobdescription"}>
      <div className='text-mine-shaft-200 font-semibold text-4xl ml-3'>Recommended Jobs</div>
      <div className='flex flex-col justify-center '>
        {talentList.slice(0, 6).map((talent, index) =>( <div key={index}>
            <Jobcards key={index} {...talent}/>
 
        </div>
            ))}

      </div>
    </Link>
  )
}

export default Recommendedjob
