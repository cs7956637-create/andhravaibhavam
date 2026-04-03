import React from 'react'
import { useParams } from 'react-router'
import food from "../data/food"

const Foodditails = () => {
    const {id}=useParams()
    const data = food.find((item)=>(item.id)==id)
  return (
    <div>
        <div className='mt-9'>
            <img src={data.image} className='md:w-[420px] m-auto h-[200px]'/>
           <div className='text-center font-bold '> 
            <h1 className='uppercase'>name:  {data.name}</h1>
            <p>description:  {data.description}</p>
   <p><mark> type: {data. type}  </mark> </p>
           </div>
        </div>
       




    </div>
  )
}

export default Foodditails