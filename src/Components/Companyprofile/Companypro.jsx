import React from "react";
import { Button,Avatar, Divider,Tabs } from "@mantine/core";
import {  IconMapPin } from "@tabler/icons-react";
import { useState } from "react";
import About from './About'
import Companyjobs from "./Companyjobs"
import Companyemployees from './Companyemployees'
function Companypro() {
  const [activeTab, setActiveTab] = useState('about');
  return (
    <div className="relative ml-5">
      <img
        src="/Background/2.jpeg"
        alt=""
        className="rounded-t-3xl rounded-b-sm w-full h-60"
      />

      <img
        src="../Icons/Google.png"
        alt="avatar"
        className="w-[200px] h-[200px] rounded-3xl absolute  bg-mine-shaft-800 top-[120px] m-3 border-8 border-mine-shaft-900"
      />

      <div className="flex flex-col gap-3 ml-5 mt-[100px]">
        <div className="flex items-center justify-between text-6xl font-bold text-mine-shaft-200">
          <div>Google</div>
          <div className="mr-20">
           <Avatar.Group>
      <Avatar src="avatar1.png" />
      <Avatar src="avatar2.png" />
      <Avatar src="avatar3.png" />
      <Avatar>22k+</Avatar>
    </Avatar.Group>
          </div>
        </div>
        <div className="flex items-center text-lg text-mine-shaft-500">
          <div className="mr-2 flex mb-8">
            <IconMapPin size={24} className="mr-1 hover:text-bright-sun-400" />
New York,United States
          </div>
        </div>
      </div>
      {/* <Divider/> */}
      <div>
         <Tabs  className="text-lg text-mine-shaft-300" variant="outline" radius="md" defaultValue="gallery" value={activeTab} onChange={setActiveTab}>
<Tabs.List className="[&_button]:text-xl font-semibold text-mine-shaft-100 [&_button:hover]:text-bright-sun-400 [&_button[data-active=true]]:text-bright-sun-400">
        <Tabs.Tab value="about">About</Tabs.Tab>
        <Tabs.Tab value="jobs">Jobs </Tabs.Tab>
        <Tabs.Tab value="employees">Employees </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="about" className="p-3"><About/> </Tabs.Panel>
      <Tabs.Panel value="jobs"><Companyjobs/></Tabs.Panel>
      <Tabs.Panel value="employees"><Companyemployees/></Tabs.Panel>
    </Tabs>
      </div>
    </div>
  );
}

export default Companypro;
