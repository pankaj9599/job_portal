import React from 'react'

function Working() {
  return (
    <div>

    <div className=" flex flex-col items-center mt-20 pb-5">
       <div className="text-4xl text-center font-semibold mb-5 text-mine-shaft-100">
        How It <span className="text-bright-sun-400">Works</span> 
      </div>
      <div className="text-center text-mine-shaft-200 text-lg w-1/2 mx-auto">
Turn job searching into success with our streamlined proven process.      </div>
    </div>

    <div className='flex  items-center gap-10 '>
        {/* left */}

        <div className='w-[46%] relative'> <img src="Girl.png" alt="girl" />
     
     <div className='flex flex-col w-[25%]  h-[25%]justify-center items-center absolute left-1/2 top-1/3 border-2 border-bright-sun-400 rounded-xl backdrop-blur-sm bg-white/10 p-6'>          
  <div className='h-12 w-12 rounded-full bg-mine-shaft-900 flex items-center justify-center overflow-hidden'>
    <img src="avatar5.png" alt="" className='w-full h-full object-cover' />
  </div>         
  <div className='text-xl text-mine-shaft-100 font-semibold text-center mt-4'>Complete your profile</div>         
  <div className='text-mine-shaft-200 text-sm'>75% completed</div>         
</div>
        </div>







        {/* right  */}
        <div className=' flex flex-col items-start w-[54%] gap-5  ml-10 pl-23'> 
<div className='flex justify-center items-center gap-5'>  
 <div className='bg-bright-sun-400 p-3 h-20 w-20 rounded-full'><img src="foundation.png" alt="resume" /></div>    
 <div className='gap-2'>
   <div className='text-3xl font-semibold text-mine-shaft-200'> Build Your <span className='text-bright-sun-400'>Foundation</span></div>  
   <div className='text-sm text-mine-shaft-200 '> Create an outstanding resume and professional brand.</div>
 </div>
</div>

<div className='flex justify-center items-center gap-5'>  
 <div className='bg-bright-sun-400 p-3 h-20 w-20 rounded-full'><img src="resume.png" alt="resume" /></div>    
 <div className='gap-2'>
   <div className='text-3xl font-semibold text-mine-shaft-200'> Discover <span className='text-bright-sun-400'> Opportunities</span></div>  
   <div className='text-sm text-mine-shaft-200 '> Research companies and identify roles that align with your goals.</div>
 </div>
</div>

<div className='flex justify-center items-center gap-5'>  
 <div className='bg-bright-sun-400 p-3 h-20 w-20 rounded-full'><img src="strategically.png" alt="resume" /></div>    
 <div className='gap-2'>
   <div className='text-3xl font-semibold text-mine-shaft-200'> Apply <span className='text-bright-sun-400'>Strategically</span></div>  
   <div className='text-sm text-mine-shaft-200 '> Submit targeted applications that showcase your perfect fit.</div>
 </div>
</div>

<div className='flex justify-center items-center gap-5'>  
 <div className='bg-bright-sun-400 p-3 h-20 w-20 rounded-full'><img src="interview.png" alt="resume" /></div>    
 <div className='gap-2'>
   <div className='text-3xl font-semibold text-mine-shaft-200'> <span className='text-bright-sun-400'> Ace</span> Your Interviews</div>  
   <div className='text-sm text-mine-shaft-200 '> Prepare confidently and make a lasting impression on employers.</div>
 </div>
</div>

<div className='flex justify-center items-center gap-5'>  
 <div className='bg-bright-sun-400 p-3 h-20 w-20 rounded-full'><img src="futute.png" alt="resume" /></div>    
 <div className='gap-2'>
   <div className='text-3xl font-semibold text-mine-shaft-200'> Secure Your <span className='text-bright-sun-400'>Future</span></div>  
   <div className='text-sm text-mine-shaft-200 '> Negotiate your offer and begin your exciting new career.</div>
 </div>
</div>
            
        </div>
    </div>


    </div>
  )
}

export default Working
