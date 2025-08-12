import React, { useState } from 'react';
import Multiinput from '../Findjobs/Multiinput';
import {searchFields} from '../../Data/Data';

import {IconUserCircle}from '@tabler/icons-react'
import { Divider, RangeSlider,Input } from '@mantine/core';

function Searchtalent() {
  const [value, setValue] = useState([20, 80]);
 
  return (
    <div className='flex  px-6 py-8 flex-wrap gap-4 items-start justify-between'>
      <div className='flex items-center gap-3'>
        <div className='text-bright-sun-400  bg-mine-shaft-800 rounded-full'><IconUserCircle  size="45px"className='' stroke={1.5}/></div>
        <div><Input className="[&_input] : ! placeholder-mine-shaft-300" variant="unstyled" radius="xs" placeholder="Talent Name" /></div>
      </div>
      {searchFields.map((item, index) => (
        <div key={index} className='flex items-center w-[18%] min-w-[180px]'>
          <Multiinput options={item.options} placeholder={item.title} icon={item.icon}  />
          {index < searchFields.length - 1 && (
            <Divider size="sm" orientation="vertical" className="mx-2 hidden sm:block" />
          )}
        </div>
      ))} 

      <div className="w-[18%] min-w-[180px]">
        <div className="mb-2 flex items-center gap-3">
          <div className="text-sm font-medium text-white">Salary</div>
          <div className="text-xs text-gray-300">
            &#8377; {value[0]}L - &#8377; {value[1]}L
          </div>
        </div>
        <RangeSlider
          color="yellow"
          size="xs"
          value={value}
          onChange={setValue}
          min={0}
          max={100}
          step={1}
        />
      </div>
    </div>
  );
}

export default Searchtalent;
