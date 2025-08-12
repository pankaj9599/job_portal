import { jobList } from "../../Data/Data";
import Jobcards from "../FindJobs/Jobcards";
import { Button } from '@mantine/core';
import { useState } from 'react';
  
const CompanyJobs = () => {
  const [value, setValue] = useState(6);

  const handleSlice = () => {
    setValue(prev => prev + 6);
  };
  const handleReset = () => {
    setValue(6);
  };

  return (
    <div className="flex  flex-col  mt-10 justify-center">
        <div className=" flex flex-wrap ">

      {jobList.slice(0, value).map((job, index) => (
        <Jobcards key={index} {...job} />
      ))}
        </div>
<div className="flex justify-center mt-5">

      {value < jobList.length && (
        <Button variant="light" color="yellow" className="mx-auto m-10" onClick={handleSlice}>
          More...
        </Button>
      )}
       {value >= jobList.length && (
              <Button variant="light" color="yellow" className="!w-[120px] mx-auto" onClick={handleReset}>
                Show Less
              </Button>
            )}
</div>
    </div>
  );
};

export default CompanyJobs;
