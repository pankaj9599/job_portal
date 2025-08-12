import React from 'react'
import Talentcards from './Talentcards'
import {talentList} from '../../Data/Data'
function Recommendtalent() {
  return (
    <div>
      <div className='text-mine-shaft-200 font-semibold text-4xl ml-3'>Recommended Talents</div>
      <div className='flex flex-col justify-center '>
        {talentList.slice(0, 5).map((talent, index) =>( <div key={index}>
            <Talentcards key={index} {...talent}/>

        </div>
            ))}

      </div>
    </div>
  ) 
}

export default Recommendtalent
