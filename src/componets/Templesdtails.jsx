import React from 'react'
import { useParams } from 'react-router-dom'
import data from "../data/data"

const Templesdtails = () => {
    const{ id }= useParams()
   
    const product= data.find((item)=>(item.id)==id)
console.log(product);
  return (
    <div>
       <h1 className='text-center font-bold'>Templesdtails</h1>
       <div>
        <div className='flex justify-center rounded-md flex-col   '>
        <div className=' flex justify-center rounded-md  '>
          <img src={product.images} alt=""  className=' w-3/4 rounded-md  h-[100%] items-center '/>
            
        </div>
           <h1 className='text-center uppercase '>NAME:<mark>{product.name}</mark></h1>
           <h1 className='text-center uppercase'>  SPECIAL:{product. special}</h1>
           <h1 className='text-center uppercase'>   places: <span>  </span>   {product. places }</h1><br></br>
           <h1 className='text-center font-extrabold bg-yellow-500 uppercase'>story</h1>
           <p className='text-center uppercase'> {product. story }</p>

           

       <div >
        </div>
       
       </div>
       </div>
         

    </div>
      
  )
}

export default Templesdtails