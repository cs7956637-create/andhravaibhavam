import React from 'react'
import places from "../data/places"
import { Link } from 'react-router'

const Places = () => {
  return (
    <div>
      <div>
          <div>
            <h1 className='text-center font-bold m-2 text-3xl uppercase'> famous temples  </h1>
            
            <div  className=' justify-evenly font-medium grid grid-cols-3 p-3 m-5  text-white ' >
              
              {
                
                places.map((item)=>(
                  <div key={item.id} className=' m-5 bg-yellow-400 flex flex-col   p-9 rounded-md font-bold  bg-cover bg-no-repeat bg-center justify-center ' style={{ backgroundImage:`url(${item.image}) `}}>
                    
                     <h1 className=' text-center top-3 bg-blue-600 bg-transparent'>{item.name}</h1>
                      <Link to={`/places/${item.id}`} className='flex justify-center'><button className='border-1 border-solid pr-4 pl-4 mt-3 text bg-orange-400'>viwe</button></Link>         
                    
                  </div>
                ))
              }
            </div>
          </div>
              

    </div>

    </div>
  )
}

export default Places