import React from 'react'
import Navbar from './Navbar'
import { createBrowserRouter,RouterProvider } from 'react-router'
import Home from './componets/Home'
import About from './componets/About'
import Food from './componets/Food'
import Places from './componets/Places'
import Temples from './componets/Temples'
import Templesdtails from './componets/Templesdtails'
import Foodditails from './componets/Foodditails'
import Copiright from './componets/Copiright'
import PlacesDtails from './componets/PlacesDtails'




const App = () => {
    const router=createBrowserRouter([
      {
        path:"/",
        element:<div>
      <Navbar/>
       
      <Home/>
      <Food/>
      <Places/>
      <Copiright/>
       
          
        </div>
      },
       {
        path:"/aboute",
        element:<div>
        
          <Navbar/>
          <About/>
           <Copiright/>
        </div>
      },
 
       {
        path:"/temples",
        element:<div>
          <Navbar/>
          <Temples/>
           <Copiright/>
        </div>
      },
       {
        path:"/temples/:id",
        element:<div>
          <Navbar/>
          <Templesdtails/>
           <Copiright/>
        </div>
      },
      {
        path:"/food/:id",
        element:<div>
          <Navbar/>
          <Foodditails/>
           <Copiright/>
        </div>
      },
      {
        path:"/food",
        element:<div>
          <Navbar/>
          <Food/>
          
           <Copiright/>
        </div>
      },
       {
        path:"/places",
        element:<div>
          <Navbar/>
          <Places/>
          
           <Copiright/>
        </div>
      },
       {
        path:"/places/:id",
        element:<div>
          <Navbar/>
        <PlacesDtails/>
          
           <Copiright/>
        </div>
      }
    ])
  return (
    <div>

      <RouterProvider router={router}/>
    </div>
  )
}

export default App