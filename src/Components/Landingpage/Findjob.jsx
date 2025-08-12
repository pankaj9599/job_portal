import React from 'react'
import {TextInput} from '@mantine/core'
import {IconWorldSearch}from '@tabler/icons-react'
import { Avatar } from '@mantine/core'
function Findjob() {
  return (
    
    <div className='bg-mine-shaft-950 h-[88vh] flex justify-around items-center p-20 font-["Poppings"]'>
        
{/* left */}
    <div  className= 'flex flex-col w-[45%] gap-3 '>
        
        <div className='text-7xl '>Your  <span className='text-bright-sun-400'>Dream Job</span> is just one click away. </div>
        <div className=' text-l text-mine-shaft-250  '>Don’t chase jobs blindly — let us connect you with meaningful, purpose-driven opportunities today.</div>
        <div className="flex gap-3">
  <TextInput
    className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100"
    variant="unstyled"
    label="Job Title"
    placeholder="Software Engineer"
  />
  <TextInput
    className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100"
    variant="unstyled"
    label="Job Type"
    placeholder="Fulltime"
  />
  <div  className='flex items-center justify-center w-20 h-full bg-bright-sun-400 rounded-full hover:bg-bright-sun-500'> <IconWorldSearch className='w-[150%] h-[100%] p-2' stroke={0.8}/></div>
</div>

    </div>

      {/* right */}
    <div  className=' w-[55%] p-10 flex justify-center items-center' >

    <div  className='w-[35rem] relative'  ><img src="Boy.png" alt="" />
   <div className="w-fit border-2 absolute  -right-10 top-[50%] border-bright-sun-400 rounded-lg p-3 backdrop-blur-md">
  <div className="text-mine-shaft-100 mb-2 text-lg font-medium">12k+  got job</div>
  <Avatar.Group spacing="sm">
    <Avatar src="kakashi.webp" />
    <Avatar src="naruto.webp" />
    <Avatar src="goku.webp" />
    <Avatar src="madara.webp" />
    <Avatar>5k+</Avatar>
  </Avatar.Group>
</div>


  <div className="w-fit border absolute left-2 top-1/2 transform -translate-y-1/2 border-bright-sun-400 rounded-lg p-2 backdrop-blur-sm bg-white/10 shadow-sm">
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 p-1 rounded-full bg-white/20">
        <img src="google1.webp" alt="Company Logo" className="w-full h-full object-contain" />
      </div>
      <div className="text-xs text-mine-shaft-100 leading-tight">
        <div className="font-medium">Software Engineer</div>
        <div className="text-mine-shaft-200 text-[10px]">New York</div>
      </div>
    </div>
    <div className="text-right text-[10px] text-gray-100">
      <span className="block">1 day ago</span>
      <span className="block">120 Applicants</span>
    </div>
  </div>
</div>

    </div>


    </div>



    </div> 
  )
}

export default Findjob
