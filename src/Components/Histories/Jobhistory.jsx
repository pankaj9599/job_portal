import React from "react";
import { Button, Avatar, Divider, Tabs } from "@mantine/core";
import { useState } from "react";
import { jobList } from "../../Data/Data";
import Historycard from "../Histories/Historycard";
 
function Jobhistory() {
    const [value,setvalue]=useState(12);
    const handlemore=()=>{
        setvalue(value+6);
    }
    const handlereset=()=>{
        setvalue(12);
    }
  const [activeTab, setActiveTab] = useState("applied");
  return (
    <div className="">
      <div className="font-semibold text-4xl px-2 py-4 ">Job History</div>
      <div className="flex justify-center items-center">
        <Tabs
          className="text-lg text-mine-shaft-300"
          variant="outline"
          radius="md"
          defaultValue="gallery"
          value={activeTab}
          onChange={setActiveTab}
        >
          <Tabs.List className="[&_button]:text-xl font-semibold text-mine-shaft-100 [&_button:hover]:text-bright-sun-400 [&_button[data-active=true]]:text-bright-sun-400">
            <Tabs.Tab value="applied">Applied</Tabs.Tab>
            <Tabs.Tab value="saved">Saved</Tabs.Tab>
            <Tabs.Tab value="offered">Offered</Tabs.Tab>
            <Tabs.Tab value="interviening">Interviening</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="applied" className="">
            {" "}
            <div className="flex flex-wrap gap-4 justify-center items-center ">
              {jobList.slice(0, value).map((job, index) => (
                <div
                  key={index}
                  className="w-[23%] h-[25%] min-w-[250px] hover:scale-105 transition duration-300  hover:cursor-pointer  "
                >
                  <Historycard {...job}  applied/>
                </div>
              ))}
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="saved">
            {" "}
            <div className="flex flex-wrap gap-4 justify-center items-center ">
              {jobList.slice(0, value).map((job, index) => (
                <div
                  key={index}
                  className="w-[23%] h-[25%] min-w-[250px] hover:scale-105 transition duration-300  hover:cursor-pointer  "
                >
                  <Historycard {...job} save />
                </div>
              ))}
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="offered">
            {" "}
            <div className="flex flex-wrap gap-4  items-center justify-center ">
              {jobList.slice(0, value).map((job, index) => (
                <div
                  key={index}
                  className="w-[23%] h-[25%] min-w-[250px] hover:scale-105 transition duration-300  hover:cursor-pointer  "
                >
                  <Historycard {...job} offered/>
                </div>
              ))}
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="interviening">
            {" "}
            <div className="flex flex-wrap gap-4 justify-center items-center ">
              {jobList.slice(0, value).map((job, index) => (
                <div
                  key={index}
                  className="w-[23%] h-[25%] min-w-[250px] hover:scale-105 transition duration-300  hover:cursor-pointer  "
                >
                  <Historycard {...job} interview/>
                </div>
              ))}
            </div>
          </Tabs.Panel>
        </Tabs>
      </div>
     <div className="flex justify-center items-center mt-5">

{value < jobList.length && (
    <Button onClick={handlemore}  variant="light" color="yellow">
    More...
  </Button>
)}
{value >= jobList.length && (
    <Button onClick={handlereset} variant="light" color="red">
    show less...
  </Button>
)}
</div>
    </div>
  );
}

export default Jobhistory;
