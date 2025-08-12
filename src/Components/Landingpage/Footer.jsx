import React from "react";
import { IconFishHook } from "@tabler/icons-react";
import {Divider} from "@mantine/core"
// import {Poppins} from 'next/font/google'
import {useLocation}from "react-router-dom"
function Footer() {
  const location =useLocation();
  return  location.pathname!="/signup"&& location.pathname!="/login"&&(
    <div className="bg-mine-shaft-950 pt-5 text-white font-['Poppins']">
      <div className="flex justify-between ml-10 mr-10  ">
        {/* 1 */}
        <div className="flex flex-col gap-3 w-[40%]">
          <div className="flex gap-2">
            {" "}
            <div>
              {" "}
              <IconFishHook
                className="text-bright-sun-400 h-7 w-7"
                stroke={3}
              />
            </div>
            <div className="text-bright-sun-400 text-2xl font-bold">
              JOB_HooK
            </div>
          </div>
          <div className="text-mine-shaft-300 text-sm  text-start">
            {" "}
            Comprehensive job portal featuring user profile management, skills
            tracking, certification verification, experience documentation, and
            administrative job posting capabilities.
          </div>
          <div className="flex gap-2"> 
<div className="w-12 h-12 bg-bright-sun-400 hover:cursor-pointer rounded-full hover:scale-105 hover:bg-bright-sun-500 transition-all duration-300 ease-in-out">
  <img src="insta.png" alt="" />
</div>            
            
<div className=" flex w-12 h-12 bg-bright-sun-400 hover:cursor-pointer justify-center rounded-full  items-center hover:scale-105 hover:bg-bright-sun-500 transition-all duration-300 ease-in-out">
  <img src="git.png" alt="" className="w-10 h-10" />
</div>            
<div className=" flex w-12 h-12 bg-bright-sun-400 hover:cursor-pointer justify-center rounded-full  items-center hover:scale-105 hover:bg-bright-sun-500 transition-all duration-300 ease-in-out">
  <img src="link.png" alt="" className="w-10 h-10" />
</div>            
          </div>
        </div>


        <div className="flex flex-col gap-3">
            <div className="text-bright-sun-400 text-xl font-bold">Product</div>
            <div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Find Job</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Find Company</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Find Employee</div>

            </div>
        </div>
        <Divider size="xs" orientation="vertical"  opacity={.8} />
        <div className="flex flex-col gap-3 ">
            <div className="text-bright-sun-400 text-xl font-bold">Company</div>
            <div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">About Us</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Contact Us</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out"> Privacy Policy </div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out"> Term & Conditions </div>
 
            </div>  
        </div>
        <Divider size="xs" orientation="vertical" opacity={.8}/>
        <div className="flex flex-col gap-3">
            <div className="text-bright-sun-400 text-xl font-bold">Support</div>
            <div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Help & Support</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">Feedback</div>
            <div className="text-sm text-mine-shaft-200 hover:translate-x-2 transition duration-300 ease-in-out">FAQs</div>

            </div>
        </div>
        
      </div>
      <div className="border-t mt-10 border-0.2 border-mine-shaft-200 flex justify-center items-center "><div className="text-xl text-mine-shaft-200 mt-10 mb-10">Designed & Developed By <span className="text-xl text-bright-sun-400">Pankaj Kumar</span></div></div>
    </div>

  );
}

export default Footer;
