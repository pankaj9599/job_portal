import React from 'react';
import { IconBookmark, IconClock,IconBookmarkFilled } from '@tabler/icons-react';
import { Divider, Text,Button } from '@mantine/core';
import { Link } from 'react-router-dom';
function Historycard(props) {
  return (
    <Link  to={"/jobdescription"} className='flex flex-col bg-mine-shaft-900 w-80 m-1.5 rounded-xl'>
      {/* Top Row */}
     <div className='flex gap-2 m-2'>
  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-mine-shaft-600 p-1'>
    <img
      src={`/Icons/${props.company}.png`} 
      alt={`${props.company} logo`}
      className='rounded-xl w-full h-full object-cover'
    />
  </div>
  <div className='flex flex-col flex-grow'>
    <div className='font-semibold truncate'>{props.position}</div>
    <div className='text-xs text-mine-shaft-300'>
      {props.company} &#x2022; 25 Applicants
    </div>
  </div>
  {props.offered?<div></div>: <div>

{props.save?<div className='hover:cursor-pointer hover:scale-105 hover:text-bright-sun-400'>
    <IconBookmarkFilled />
    </div>:
    <div className='hover:cursor-pointer hover:scale-105 hover:text-bright-sun-400'>
    <IconBookmark />
  </div>
}
        </div>
}
</div>


      {/* Tags */}
      <div className='flex justify-start items-center gap-2 m-2 text-sm  text-bright-sun-400'>
        <div className='bg-mine-shaft-800 rounded-xl p-1 '>{props.experience}</div>
        <div className='bg-mine-shaft-800 rounded-xl p-1 truncate'>{props.type}</div>
        <div className='bg-mine-shaft-800 rounded-xl p-1 truncate'>{props.location}</div>
      </div>

      {/* Description */}
     
      <div className='text-xs m-3'>
        <Text size="xs" lineClamp={3}>
          This is a great opportunity to work with a leading company in {props.location}.
        </Text>
      </div>

      <Divider size="sm" color="mineShaft.5" className="mx-3 my-2" />

      {/* Footer */}
      <div className='flex justify-between px-2 mb-3 text-sm'>
        <div>{props.salary}</div>
        {props.offered?<div ><Button variant="light" color="green">Offered</Button></div>:
        <div>
        {props.save?<div ><Button variant="light" color="yellow">Saved for later</Button></div>:
        <div>
        {props.applied?<div ><Button variant="light" color="green">Applied</Button></div>:
        <div className='flex items-center text-mine-shaft-500 text-xs'>
          <IconClock size={14} className='mr-1' />
          <div>{props.posted}</div>
        </div>}
            </div>
        }
        </div>}
      </div>
    </Link>
  );
}

export default Historycard;

