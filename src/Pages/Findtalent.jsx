import React from 'react'
import Searchtalent from '../Components/Findtalents/Searchtalent'
import {Divider} from '@mantine/core'
import Talent from '../Components/Findtalents/Talent'
function Findtalent() {
  return (
 
<div className="bg-mine-shaft-950 h-fit font-poppins">
      <Searchtalent />
    <Divider size="xs" mx="md"/>
    <Talent />
    </div>
  )
}

export default Findtalent
