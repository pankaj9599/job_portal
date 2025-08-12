import React from "react";
import Postedcard from "./Postedcard";
import {activeJobs} from '../../Data/Data'
import { Tabs } from "@mantine/core";
import Postedjobdesc from './Postedjobdesc';
const Postedjobs = () => {
  return (
    <div className="flex ">

   
    <div className="min-h-[96vh] bg-mine-shaft-950 font-['Poppins']  w-1.5/6">
      <div className="text-2xl font-semibold p-5">Jobs</div>
      <Tabs autoContrast variant="pills" color="brightSun.4" className="pl-5" defaultValue="active">
        <Tabs.List className="[&>button[aria-selected='false']]:bg-mine-shaft-900 font-medium">
          <Tabs.Tab value="active">Active [4]</Tabs.Tab>
          <Tabs.Tab value="draft">Drafts [1]</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="active">
          <div className="flex flex-col gap-4 mt-4">
            {activeJobs.slice(0,6).map((item, index) => (
              <Postedcard key={index} {...item} />
            ))}
          </div>
        </Tabs.Panel>

        <Tabs.Panel value="draft">d</Tabs.Panel>
      </Tabs>
    </div>

    <div className="w-5/6  bg-mine-shaft-950">
    <Postedjobdesc/></div>
     </div>
  );
};

export default Postedjobs;
