import React from 'react'
import Searchtalent from '../Findtalents/Searchtalent'
import {Divider,Button} from '@mantine/core'

import {Link} from 'react-router-dom'
import { IconArrowLeft } from '@tabler/icons-react';
import Profile from '../Talentprofile/Profile'
import {profile} from "../../Data/Data"
import Recommendtalent from './Recommendtalent'

function Talentprofile() {
  return (
  
<div className="bg-mine-shaft-950 min-h-[150vh]  pb-20 font-poppins">
 
    <Divider size="xs" mx="md"/>
    <div className='w-24 mx-4 my-4'>
    <Link to="/findtalent" className="flex-1 gap-2">
    <Button color="brightSun.4"   variant="light" fullWidth>
     <IconArrowLeft /> Back
    </Button>
  </Link>

    </div>

    <div className='flex gap-5'>
     <Profile {...profile[0]}/>
     <Divider size="sm" orientation="vertical" />
     <Recommendtalent />
    </div>
    </div>
  )
}

export default Talentprofile
