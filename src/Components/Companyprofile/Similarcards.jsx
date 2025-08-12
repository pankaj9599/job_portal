import React from 'react';
import { similar } from "../../Data/Data";
import Similarcompanies from "./Similarcompanies";
import { Button } from '@mantine/core';
import { useState } from 'react';
function Similarcards() {
     const [value, setValue] = useState(7);
 
  const handleSlice = () => {
    setValue(prev => prev + 5);
  };
  const handleReset = () => {
    setValue(6);
  };
  return (
    <div className="flex flex-col">
        <div>

      {similar.slice(0,value).map((sim, index) => (
          <Similarcompanies key={index} {...sim} />
        ))}
        </div>
        <div className="flex justify-center mt-2">
        
              {value < similar.length && (
                <Button variant="light" color="yellow" className="mx-auto m-10" onClick={handleSlice}>
                  More...
                </Button>
              )}
               {value >= similar.length && (
                      <Button variant="light" color="yellow" className="!w-[120px] mx-auto" onClick={handleReset}>
                        Show Less
                      </Button>
                    )}
        </div>

    </div>
  );
}

export default Similarcards;
