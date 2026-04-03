import React from 'react'
import data from "../data/data"
import { Link } from 'react-router'
import logo from  "../assets/andra.png"
import Food from './Food'

const Home = () => {
 
  
  return (
    <div>
          <div>
            <h1 className='text-center font-bold m-2 text-3xl uppercase'> famous temples  </h1>
            
            <div  className=' justify-evenly font-medium grid grid-cols-3 text-white sm:items-start' >
              
              {
                
                data.map((item)=>(
                  <div key={item.id} className=' m-5 bg-yellow-400 flex flex-col   p-9 rounded-md font-bold  bg-cover bg-no-repeat bg-center justify-center sm:justify-start ' style={{ backgroundImage:`url(${item.images}) `}}>
                    
                     <h1 className=' text-center top-3 bg-blue-600 bg-transparent'>{item.name}</h1>
                      <Link to={`/temples/${item.id}`} className='flex justify-center'><button className='border-1 border-solid pr-4 pl-4 mt-3 text bg-orange-400'>viwe</button></Link>         
                    
                  </div>
                ))
              }
            </div>
          </div>
              

    </div>
  )
}

export default Home