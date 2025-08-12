import { Tabs, Badge, Button } from "@mantine/core";
import Description from "../Descriptions/Description";
import { talentList } from "../../Data/Data";
import Talentcards from "../Findtalents/Talentcards";
import React, { useState } from "react";
const PostedJobTabs = () => {
  const [value, setValue] = useState(4);
  const handleSlice = () => {
    setValue((prev) => prev + 4);
  }; 

  const handleReset = () => {
    setValue(4);
  };
  return (
    <div className="mt-5  px-5 ">
      <div className="text-2xl font-semibold flex items-center gap-2 whitespace-nowrap overflow-hidden text-ellipsis">
        Software Engineer
        <Badge variant="light" color="brightSun.4" size="sm">
          Badge
        </Badge>
      </div>

      <div className="font-medium text-mine-shaft-300 mb-5">
        New York, United States
      </div>

      <Tabs variant="outline" radius="lg" defaultValue="overview">
        <Tabs.List className="[&>button]:!text-lg font-semibold mb-5 [&>button[data-active='true']]:text-bright-sun-400">
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="applicants">Applicants</Tabs.Tab>
          <Tabs.Tab value="invited">Invited</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel className="[&>div]:w-full" value="overview">
          <Description edit />
        </Tabs.Panel>

        <Tabs.Panel value="applicants" className="flex flex-wrap gap-8">
          {talentList.slice(0, value).map((job, index) => (
            <div
              key={index}
              className="w-1/3  hover:scale-105 transition duration-300  hover:cursor-pointer justify-around "
            >
              <Talentcards {...job} posted />
            </div>
          ))}
        </Tabs.Panel>

        <Tabs.Panel value="invited" className="flex flex-wrap gap-8">
         {talentList.slice(0, value).map((job, index) => (
            <div
              key={index}
              className="w-1/3  hover:scale-105 transition duration-300  hover:cursor-pointer justify-around "
            >
              <Talentcards {...job} invited />
            </div>
          ))}
        </Tabs.Panel>
      </Tabs>

      <div className="flex justify-center pt-5">
        {value < talentList.length && (
          <Button
            variant="light"
            color="yellow"
            className="!w-[100px] mx-auto"
            onClick={handleSlice}
          >
            More...
          </Button>
        )}

        {value >= talentList.length && (
          <Button
            variant="light"
            color="yellow"
            className="!w-[120px] mx-auto"
            onClick={handleReset}
          >
            Show Less
          </Button>
        )}
      </div>
    </div>
  );
};

export default PostedJobTabs;
