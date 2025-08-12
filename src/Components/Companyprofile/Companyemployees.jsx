import React, { useState } from 'react'
import Talentcards from '../Findtalents/Talentcards'
import { talentList } from '../../Data/Data'
import { Button } from '@mantine/core';
 
function Companyemployees() {
  const [value, setValue] = useState(4);

  const handleSlice = () => {
    setValue(prev => prev + 4);
  };

  const handleReset = () => {
    setValue(6);
  };

  return (
    <div className="flex flex-col w-full gap-10">
      <div className="flex flex-wrap gap-5">
        {talentList.slice(0, value).map((talent, index) => (
          <Talentcards  key={index} {...talent} />
        ))}
      </div>

      {value < talentList.length && (
        <Button variant="light" color="yellow" className="!w-[100px] mx-auto" onClick={handleSlice}>
          More...
        </Button>
      )}

      {value >= talentList.length && (
        <Button variant="light" color="yellow" className="!w-[120px] mx-auto" onClick={handleReset}>
          Show Less
        </Button>
      )}
    </div>
  );
}

export default Companyemployees;
