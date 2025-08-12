import React from "react";
import {
  IconFishHook,
  IconBellFilled,
  IconSettingsFilled,
} from "@tabler/icons-react";
import { Avatar, Indicator } from "@mantine/core";
import Profilemenu from "./Profilemenu";
import Navlinks from "./Navlinks";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
const Header = () => {
  const location = useLocation();
  return (
    location.pathname != "/signup" &&
    location.pathname != "/login" && (
      <div className="">
        {/* logo */}
        <div
          style={{ height: "90px" }}
          className="w-full  text-white bg-mine-shaft-950 flex justify-between items-center px-4"
        >
          <div className="flex gap-1 px-2 item-center text-bright-sun-600">
            <div>
              <IconFishHook className="h-9 w-9 " stroke={3.4} />{" "}
            </div>
            <div className="text-2xl  font-semibold ">JOB_HooK</div>
          </div>
          <Navlinks />

          {/* right */}
          <div className="flex gap-5  font-semibold pr-4 items-center">
            <div className="flex gap-2 items-center">
              <div>
                <Profilemenu />
              </div>
            </div>
            {/* setting  */}
            <div className="p-2 bg-mine-shaft-800 rounded-full">
              <IconSettingsFilled />
            </div>
            {/* bell */}
            <div className="p-2 bg-mine-shaft-800 rounded-full">
              {" "}
              <Indicator processing>
                <IconBellFilled />
              </Indicator>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default Header;

// const Header = () => {
//   const location = useLocation();

//   return location.pathname === "/signup" ? null : (
//     <div className="">
//       {/* logo */}
//       <div
//         style={{ height: "90px" }}
//         className="w-full text-white bg-mine-shaft-950 flex justify-between items-center px-4"
//       >
//         <div className="flex gap-1 px-2 item-center text-bright-sun-600">
//           <div>
//             <IconFishHook className="h-9 w-9 " stroke={3.4} />
//           </div>
//           <div className="text-2xl font-semibold">JOB_HooK</div>
//         </div>
//         <Navlinks />

//         {/* right */}
//         <div className="flex gap-5 font-semibold pr-4 items-center">
//           <div className="flex gap-2 items-center">
//             <div className="text-white hover:text-bright-sun-400 hover:underline transition duration-300">
//               Pankaj
//             </div>
//             <div>
//               <Avatar src="avatar.png" alt="it's me" />
//             </div>
//           </div>
//           {/* setting */}
//           <div className="p-2 bg-mine-shaft-800 rounded-full">
//             <IconSettingsFilled />
//           </div>
//           {/* bell */}
//           <div className="p-2 bg-mine-shaft-800 rounded-full">
//             <Indicator processing>
//               <IconBellFilled />
//             </Indicator>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
