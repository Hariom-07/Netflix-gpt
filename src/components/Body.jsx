import React from 'react'
import Login from './Login'
import Browse from './Browse'
import { Routes, Route, Link } from 'react-router-dom';


const Body = () => {


  return (
    <div>
    
        <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/browse' element={<Browse />} />
        </Routes>
        
    </div>
  )
}

export default Body