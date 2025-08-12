import React from 'react'
import { companies } from "../../Data/Data"
import Marquee from "react-fast-marquee"

function Companies() {
  return (
    <div className='mt-20 pb-5'>
      <div className='text-4xl text-mine-shaft-100 flex justify-center'>
        Trusted By<span className='text-bright-sun-400'> 1000+</span> Companies
      </div>

      <Marquee pauseOnHover={true}>
        {companies.map((company, index) => (
          <div key={index} className="mx-8 py-1 px-5 mt-5 hover:scale-110 transition-transform duration-300 hover:bg-mine-shaft-900 rounded-2xl cursor-pointer">
            <img className=' h-14 w-fit' src={`../Companies/${company}.png`} alt={company} />
          </div>
        ))}
      </Marquee>
    </div>
  )
}

export default Companies

