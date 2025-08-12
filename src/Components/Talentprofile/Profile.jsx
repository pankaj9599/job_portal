import React from "react";
import { IconMapPin, IconSend, IconCheck } from "@tabler/icons-react";
import { Button, Divider } from "@mantine/core";
import Experience from '../Talentprofile/Experience'
import Certicard from "./Certicard"

function Profile(props) {
  return (
    <div className="w-2/3">
      <div className="relative ml-5 ">
        <img
          src="/Background/2.jpeg"
          alt=""
          className="rounded-t-3xl rounded-b-sm w-full h-60"
        />
        <img
          src="avatar1.png"
          alt="avatar"
          className="w-[200px] h-[200px] rounded-full absolute top-20 m-3 border-8 border-mine-shaft-900"
        />

        <div className=" flex flex-col gap-3 ml-10 mt-20">
          <div className=" flex items-center justify-between text-6xl text-bold text-mine-shaft-300">
            <div>{props.name}</div>
            <div className="mr-20">
              <Button color="brightSun.4" variant="outline" fullWidth>
                Message <IconSend size={18} />
              </Button>
            </div>
          </div>
          <div className="text-md text-mine-shaft-500">
            {props.role} &bull; {props.company}
          </div>
          <div className="flex items-center text-lg text-mine-shaft-500   ">
            <div className="mr-2 flex mb-8">
              <IconMapPin
                size={24}
                className="mr-1 hover:text-bright-sun-400"
              />
              {props.location}{" "}
            </div>
           
          </div>
        </div>
        {/* about  */}
        <Divider size="xs" mx="md" />
        <div className="mt-10 ml-5 text-mine-shaft-300 mb-5">
          <div className="text-2xl text-mine-shaft-100 font-semibold">About</div>
          <div className="text-mine-shaft-300">
            {props.about}
          </div>
        </div>
        <Divider size="xs" mx="md" />
        {/* skills  */}
       <div className="mt-10 ml-5 text-mine-shaft-300 mb-5">
  <div className="text-2xl text-mine-shaft-100 mb-2 font-semibold">Skills</div>
  <div className="flex gap-3 bg-mine-shaft-800 rounded-2xl p-4 flex-wrap">
    {props.skills?.map((skill, index) => (
      <div
        key={index}
        className="flex gap-2 text-sm items-center bg-opacity-5 bg-bright-sun-300 rounded-xl text-bright-sun-400 px-3 py-1"
      >
        <div>{skill}</div>
        {/* <IconCheck size={17} /> */}
      </div>
    ))}
  </div>
</div>

        {/* experience  */}
        <Divider size="xs" mx="md" />
        <div className="mt-10 ml-5 mb-5 text-mine-shaft-300">
          <div className="text-2xl text-mine-shaft-100 font-semibold mb-4">Experience</div>
        {/* <Experience {(...props.experience)}/> */}

        {props.experience?.map((exp,index)=> (<div className="m-6">
     <Experience key={index}{...exp}/>
   {index !== props.experience.length - 1 && (
      <Divider size="sm" mx="md" className="m-2" />
    )}
        </div> ))}
        </div>
        {/* certifications  */}
        <Divider size="sm" mx="md" />
        <div className="mt-10 ml-5 text-mine-shaft-300">
          <div className="text-2xl text-mine-shaft-100 font-semibold mb-4">Certifications</div>
        {props.certifications?.map((certi,index)=> (<div className="m-6">
     <Certicard key={index}{...certi}/>
 
        </div> ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;
