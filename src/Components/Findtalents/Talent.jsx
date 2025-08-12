import  {talentList}  from '../../Data/Data'; 
import Talentcards from './Talentcards';
import Sort from '../Findjobs/Sort';
function Talents() {
  return (

    <div className=' px-3 p-9'>
        <div className='flex justify-between m-3'>

      <div className='text-4xl font-bold text-bright-sun-500'>Talents</div>
        <Sort/> 
        </div>
       <div className="flex flex-wrap  justify-start items-center m-10 ">
  {talentList.map((job, index) => (
    <div key={index} className="w-1/3  hover:scale-105 transition duration-300  hover:cursor-pointer  ">
      <Talentcards {...job} />
    </div>
  ))}
  {/* <Talentcards/> */}
</div>


    </div>
  )
}

export default Talents;
