import React from 'react'
import {Divider,Button} from '@mantine/core'
import {Link} from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react';
import Description from '../Components/Descriptions/Description'
import Recommendedjob from '../Components/Descriptions/Recommendedjob'
function Jobdescription() {
  return (
 
<div className="bg-mine-shaft-950 min-h-[130vh]  font-poppins ">
 

    <div className='w-24 mx-4 py-4'>
    <Link to="/findjob" className="flex-1 gap-2">
    <Button color="brightSun.4"   variant="light" fullWidth>
     <IconArrowLeft /> Back
    </Button>
  </Link>
    </div>
    <div className='flex justify-around'>
    <div className='w-2/3'>

<Description/>
    </div>
     <Divider size="xs" orientation="vertical" />
    <div className='w-1/3 px-7 flex justify-around'>
        <Recommendedjob/>
    </div>
    </div>

    </div>
  )
}

export default Jobdescription
