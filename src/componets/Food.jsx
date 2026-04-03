import React, { useImperativeHandle } from 'react'
import food from "../data/food"
import { Link } from 'react-router';

const Food = () => {
  console.log(food);
  
  return (
    <div>
  <div>
          <div>
            <h1 className='text-center font-bold m-2 text-3xl uppercase'>  famous foods </h1>
            
            <div  className=' justify-evenly font-medium grid grid-cols-3 p-3 m-5  text-black  sm:grid sm:grid-cols-1' >
                 {
                  food.map((item)=>(
                   <div key={item.id} className='font-bold '>
                     <div className=' flex justify-center rounded-md  '>
                 <img src={item.image} alt=""  className=' w-[120px] rounded-md sm:flex sm:gap-2 h-[120px] items-center '/>
            
                  </div >
                        <h1 className='text-center'>{item.name}</h1>
                      <Link to={`/food/${item.id}`} className='flex justify-center'><button className='border-1 border-solid pr-4 pl-4 mt-1 mb-9 text bg-orange-400'>viwe</button></Link>         
                    </div>
                  ))
                 }
          
               
               
            
            </div>
          </div>


    </div>


    </div>
  )
}

export default Food