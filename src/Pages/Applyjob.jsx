import {Link} from "react-router-dom"
import {IconArrowLeft} from "@tabler/icons-react"
import {Button} from "@mantine/core"
import Apply from "../Components/Applyjobs/Apply"
function Applyjob() {
  return (
   
<div className="bg-mine-shaft-950 min-h-[100vh]  pb-20 font-poppins ">
     <div className='w-24 mx-4 py-4'>
    <Link to="/findjob" className="flex-1 gap-2">
    <Button color="brightSun.4"   variant="light" fullWidth>
     <IconArrowLeft /> Back
    </Button>
  </Link>
    </div>
    <div className=''>
    <div className='flex flex-col  w-2/3'>
<Apply/>
    </div>

    </div>

    </div>
  )
}

export default Applyjob
