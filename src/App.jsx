import React from 'react'
import HomePage from './Pages/HomePage'
import Login from './Pages/Login'
import Profile from './Pages/Profile'
import { Routes, Route } from 'react-router-dom'
import PrivateRoute from './Private/PrivateRoute'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='homepage' element={<PrivateRoute><HomePage/></PrivateRoute>}/>
        <Route path='/profile' element={<PrivateRoute><Profile/></PrivateRoute>}/>
      </Routes>
    </>
  )
}

export default App
