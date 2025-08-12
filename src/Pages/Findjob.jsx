import React from 'react'
import Search from '../Components/Findjobs/Search'
import {Divider}from '@mantine/core'
import Jobs from '../Components/Findjobs/Jobs'
function Findjob() {
  return (
    <div className='bg-mine-shaft-950 min-h-[100vh]'>

      <Search/>
<Divider size="sm"  className="mx-3" />
      <Jobs/>
    </div>
  )
}

export default Findjob
