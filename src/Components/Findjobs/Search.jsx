import React from 'react'
import Multiinput from './Multiinput'
import { dropdowndata } from '../../Data/Data';
import { Divider,RangeSlider } from '@mantine/core'
import {IconCoinRupee} from '@tabler/icons-react'
import { useState } from 'react';
function Search() {
const [value, setValue] = useState([20, 80]);  return (
    <div className='flex px-6 py-8'>
      {dropdowndata.map((item, index) => (
        <div key={index} className='flex items-center w-1/5'>
          <Multiinput options={item.options} placeholder={item.title} icon={item.icon} />
          {index < dropdowndata.length - 1 && (
            <Divider size="sm" orientation="vertical" className="mx-2" />
          )}
        </div> 
      ))} 
     <div className="w-1/5">
  <div className="mb-2 flex items-center gap-3">
    <div className="text-sm font-medium text-white">Salary</div>
    <div className="text-xs text-gray-300">&#8377; {value[0]}L - &#8377; {value[1]}L</div>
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

export default Search;
