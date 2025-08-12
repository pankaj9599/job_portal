import React from "react";
import { IconAnchor } from "@tabler/icons-react";
import Signup1 from "../Components/Signup/Signup1";
import Login from "../Components/Signup/Login";
import { useLocation, useNavigate } from "react-router-dom";
import {Button} from "@mantine/core";
import {IconArrowLeft}from "@tabler/icons-react"
function Signup() {
  const location = useLocation();
const navigate=useNavigate();
  return (
    <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] overflow-hidden  relative">
         <Button
      size="sm"
      className="!absolute top-5 left-5 z-10"
      onClick={() => navigate("/")}
      my="lg"
      color="brightSun.4"
      leftSection={<IconArrowLeft size={20} />}
      variant="light"
    >
      Home
    </Button>
       <div
        className={`flex w-[100vw] h-[100vh] [&_*]:flex-shrink-0 transform transition-all duration-500 delay-150 ease-in-out ${
          location.pathname === "/signup" ? "-translate-x-1/2" : "translate-x-0"
        }`}
      >
        <Login />

       <div
  className={`w-[50%] h-full bg-mine-shaft-900 flex flex-col justify-center items-center gap-10 transition-all duration-500 delay-200 ease-in-out ${
    location.pathname === "/signup" ? "rounded-r-[200px]" : "rounded-l-[200px]"
  }`}
>

          <div className="flex flex-col gap-1 items-center text-bright-sun-400">
            <div className="flex gap-5 items-center">
              <IconAnchor className="h-20 w-20" stroke={2.5} />
              <div className="text-8xl font-semibold">JobHook</div>
            </div>
            <div className="text-mine-shaft-400 text-sm">
              "Connecting Talent with Opportunity – Your Career Starts Here!"
            </div>
          </div>
        </div>

        <Signup1 />
      </div>
    </div>
  );
}

export default Signup;
