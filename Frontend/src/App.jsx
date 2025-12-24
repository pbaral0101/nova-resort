import React from 'react'
import Navbar from './Lalu/Navbar'
import Landingpage from './Lalu/Landingpage'
import Footer from './Lalu/Footer'
import Roomsapp from './Pages/Roomsapp'
import Dinningapp from './Pages/Dinningapp'
import Spaapp from './Pages/Spaapp'
import Contactapp from './Pages/Contactapp'
import SignIn from './Lalu/SignIn'
import SignUp from './Lalu/SignUp'

import { Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashbord'

const App = () => {
  return (
    <div>
    <Navbar/>
    <Routes>
      <Route
         path="/" element={<Landingpage/>}/>
      <Route
         path="/rooms" element={<Roomsapp/>}/>
      <Route
         path="/dining" element={<Dinningapp/>}/>
      <Route
         path="/spa" element={<Spaapp/>}/>
      <Route
         path="/contact" element={<Contactapp/>}/>
         <Route
         path="/signin" element={<SignIn/>}/>
         <Route
         path="/signup" element={<SignUp/>}/>
        <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    
          
      
          
      <Footer/>
    </div>
  )
}

export default App
