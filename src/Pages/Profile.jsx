import React from 'react'
import Userprofile from "../Components/Profile/Userprofile"
import {profile} from "@/Data/Data"
function Profile() {
  return (
   <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] ">
      <Userprofile {...profile[0]}/>
    </div>
  )
}

export default Profile
