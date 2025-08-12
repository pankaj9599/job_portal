import React from 'react'
import {IconStarFilled} from '@tabler/icons-react';
import { TextInput } from '@mantine/core'
function Testimonials() {
  return (
    <div className=' flex flex-col gap-20 mt-23'>
<div className="text-4xl text-center font-semibold mb-5 text-mine-shaft-100 ">
       Discover what our users say about their <span className="text-bright-sun-400">journey</span> with us.  
      </div>
      <div className='flex  gap-12 justify-center'>

        <div className='flex flex-col items-center w-[20%] border-2 border-bright-sun-300 rounded-xl p-2' >
            <div className='flex  gap-3 items-start' >
                <div className='h-12 w-12 rounded-full'><img src="avatar1.png" alt="profile"  className='rounded-full'/></div>
                <div className='flex flex-col  gap-1.2'>
                    <div>Raja</div>
                    <div className='flex w-14'><IconStarFilled className='text-bright-sun-500'/> <IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled /></div>

                </div>
            </div>
            <div className='text-sm text-mine-shaft-300 text-center m-1.4'> Found my dream job within days—smooth process and excellent recommendations.</div>
        </div>
        <div className='flex flex-col items-center w-[20%] border-2 border-bright-sun-300 rounded-xl p-2' >
            <div className='flex  gap-3 items-start' >
                <div className='h-12 w-12 rounded-full '><img src="avatar1.png" alt="profile"  className='rounded-full'/></div>
                <div className='flex flex-col  gap-1.2'>
                    <div>Ritesh</div>
                    <div className='flex w-14'><IconStarFilled className='text-bright-sun-500'/> <IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/></div>

                </div>
            </div>
            <div className='text-sm text-mine-shaft-300 text-center m-1.4'> User-friendly interface made job hunting fast, easy, and effective.</div>
        </div>
        <div className='flex flex-col items-center w-[20%] border-2 border-bright-sun-300 rounded-xl p-2' >
            <div className='flex  gap-3 items-start' >
                <div className='h-12 w-12 rounded-full'><img src="avatar1.png" alt="profile"  className='rounded-full'/></div>
                <div className='flex flex-col  gap-1.2'>
                    <div>Piyush</div>
                    <div className='flex w-14'><IconStarFilled className='text-bright-sun-500'/> <IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/></div>
                </div>
            </div>
            <div className='text-sm text-mine-shaft-300 text-center m-1.4'> Great platform with relevant job matches and timely notifications.</div>
        </div>
        <div className='flex flex-col items-center w-[20%] border-2 border-bright-sun-300 rounded-xl p-2' >
            <div className='flex  gap-3 ' >

                <div className='h-12 w-12 rounded-full'><img src="avatar1.png" alt="profile"  className='rounded-full'/></div>
                <div className='flex flex-col  gap-1.2'>
                    <div>Kalson</div>
                                       <div className='flex w-14'><IconStarFilled className='text-bright-sun-500'/> <IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled className='text-bright-sun-500'/><IconStarFilled/></div>

                </div>
            </div>
            <div className='text-sm text-mine-shaft-300 text-center m-1.4'> Helped me connect with top companies quickly and effortlessly.</div>
        </div>

      </div>


      {/* email */}


      <div className="flex w-full h-[120px] items-center justify-center bg-mine-shaft-950  mb-20">
  <div className="flex w-[80%] h-32 items-center justify-between bg-mine-shaft-800 rounded-lg px-6">
    <div className="text-white   text-3xl font-medium">
      Stay Updated with the Latest Job <span className='text-bright-sun-400'>Opportunities</span> and Career News.
    </div>
    <div className="flex items-center h-[70%] w-[70%] gap-3 bg-mine-shaft-600 p-2 rounded-md">
     <TextInput
  type="email"
  placeholder="Enter your email"
  className="px-4 py-2 text-base rounded-md w-[70%] outline-none bg-mine-shaft-300 text-mine-shaft-100 placeholder:text-sm placeholder:text-mine-shaft-900"

  required
/>
      <button className="bg-bright-sun-400 text-black px-5 py-2 text-base rounded-md hover:bg-bright-sun-500 transition">
        Subscribe
      </button>
    </div>
  </div>
</div>



    </div>
  )
}

export default Testimonials
