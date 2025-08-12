import {IconExternalLink}from '@tabler/icons-react'
import {Link } from 'react-router-dom'
function Similarcompanies(props) {
  return (

        <div className='flex gap-2 m-2 bg-mine-shaft-900 p-3 rounded-xl'>
  <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-mine-shaft-600 p-1'>
    <img
      src={`/Icons/${props.name}.png`} 
      alt={`${props.name} logo`}
      className='rounded-xl w-full h-full object-cover'
    />
  </div>
  <div className='flex flex-col flex-grow'>
    <div className='font-semibold'>{props.name}</div>
    <div>{props.employees}</div>
  </div>
  <div className='hover:cursor-pointer hover:scale-105 text-blue-500 hover:text-bright-sun-400 flex items-center'>
    <Link to={"/findjob"}>
    <IconExternalLink />
    </Link>
  </div>
</div>

  )
}

export default Similarcompanies