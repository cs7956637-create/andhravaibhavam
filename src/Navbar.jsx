import React from 'react'
import { Link } from 'react-router'
import logo from "./assets/andra.png"
import manu from "./assets/manu.png"
import cross from "./assets/lcross.png"
'use client';
import { useState,useEffect } from 'react';





const Navbar = () => {

 const [isopen ,setISopen]=useState(false)

const [isDarkMode, setIsDarkMode] = useState(() => {
    // Initial check: local storage or system preference
    return localStorage.getItem('theme') === 'dark' || 
           (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
  
     <div>
     
        <div >
          <nav className={`${isDarkMode? 'bg-red-600':'bg-gray-700'}`}>   
    
             <div className=" drop container mx-auto px-5 py-3 flex justify-between items-center">
             
                <div className="flex gap-1">
                 <Link to="/" > <img src={logo} alt=""  className="w-[40px] cursor-pointer"/></Link>          
               
                <Link to="/"  className="text-2xl mt-1 font-sans font-bold tracking-wider">ANDHRA <span className="text-yellow-300">PRADESH</span></Link>
                </div>
                <div className="hidden  md:flex space-x-8 font-medium lg:mr-[300px]">
                   
                       <Link to="/" className='hover:text-yellow-200'>Home</Link>
                       <Link to="/aboute" className='hover:text-yellow-200'>Aboute</Link>
  
                      <Link to="/temples" className='hover:text-yellow-200'>Temples</Link>
                      <Link to="/food" className='hover:text-yellow-500'>Foods</Link>
                      <Link to="/places" className='hover:text-yellow-500'>Places</Link>
                       
                       <div className=' ml-[200px]'>
                                        <button 
         onClick={() => setIsDarkMode(!isDarkMode)}
         className=" mb-2"
         >
           {isDarkMode ? '🌙 ' : '☀️ '}
          </button></div> 
                </div>
           
            
                {/* <img src={manu} alt=""  /> */}
               
                <div className='md:hidden   mr-10'>
                <button onClick={()=>{setISopen(!isopen)}}>{isopen ? <img src={cross} alt=""  />:<img src={manu} alt=""  /> }</button>
                   <div className={`sm-flex ${isopen ? 'flex-col' :'hidden'}  absolute  md:static  md:tranparent l md:w-auto justify-center `}>
                 <div className='bg-[#FB3640] mr-[80px] mt-9 p-5 font-bold ' >
                   <h1><Link to="/" className='hover:text-yellow-500'>Home</Link></h1>  
                   <h1><Link to="/aboute" className='hover:text-yellow-500'>Aboute</Link></h1> 
                   <h1> <Link to="/temples" className='hover:text-yellow-500'>Temples</Link></h1>
                   <h1> <Link to="/food" className='hover:text-yellow-500'>Foods</Link></h1>
                   <h1> <Link to="/places" className='hover:text-yellow-500'>Places</Link></h1>
                   
           
                 </div>
                          
                   </div>
                   
                                         
   
                    
                </div>
                
            </div>
          </nav>
        </div>
      </div>
  )
}

export default Navbar
