
import {Divider,Button} from '@mantine/core'
import Selectoptions from "./Selectoptions"
import Richtexteditor from './Richtexteditor'
import  data  from "../../Data/Data"
import { TagsInput } from '@mantine/core'
function Postjobs() {
  const select=data.fields
  return (
 <div className="bg-mine-shaft-950 min-h-100  pb-10 font-poppins w-4/5 mx-auto">
<div className='text-4xl text-mine-shaft-200 font-semibold px-4 py-5'>Post a Job</div>
<div className='flex flex-col gap-10'>

<div className='flex gap-10 [&>*]:w-1/2'>

<Selectoptions  {...select[0]}/>
<Selectoptions {...select[1]}/>
</div>
<div className='flex gap-10 [&>*]:w-1/2'>

<Selectoptions {...select[2]}/>
<Selectoptions {...select[3]}/>
</div>
<div className='flex gap-10 [&>*]:w-1/2'>

<Selectoptions {...select[4]}/>
<Selectoptions {...select[5]}/>
</div>
<TagsInput label="Skills" placeholder="Enter Skills" clearable  splitChars={[',', ' ', '|']}
  allowDuplicates={false} acceptValueOnBlur />
</div>
<div className="flex flex-col gap-5 mt-10 [&_button[data-active='true']]:!bg-bright-sun-400/50 [&_button[data-active='true']]:!text-bright-sun-400">
  <div className="text-4xl font-semibold text-mine-shaft-300">Job Description</div>
  <Richtexteditor />
</div>

<div className='flex gap-5 mt-10 justify-end'>
  <Button color="brightSun.4" variant="light">Publish Job</Button> 
<Button color="brightSun.4" variant="outline">Save as Draft</Button>
</div>


    </div>
  )
}

export default Postjobs;
  