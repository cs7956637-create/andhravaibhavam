import React from 'react'
import { useParams } from 'react-router'
import places from "../data/places"

const PlacesDtails = () => {
    const {id}=useParams()
    console.log(id)
     const product1= places.find((item)=>(item.id)==id)
   
  return (
    <div>

      <div className='  flex items-center flex-col font-bold  mt-4'>
        <img src={product1.image} className='md:w-[420px]  h-[200px]'/>
        <h1>  NAME:{product1.name}</h1>
       <mark> <h1>description</h1></mark>
        <p>{product1.description}</p>
        <h1><span className='bg-yellow-500 uppercase rounded-md'>category:</span> {product1.category}</h1>
       <strong> <p>Location:{product1.location}</p></strong>
      </div>
         
    </div>
  )
}

export default PlacesDtails