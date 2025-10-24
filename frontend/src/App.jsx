import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'

import Signup from './Pages/Signup'
import Login from './Pages/Login'
import getCurrentUser from './customHooks/getCurrentUser'
import Profile from './Pages/Profile'
import { useSelector } from 'react-redux'
import getOtherUsers from './customHooks/getOtherUsers'
import {io} from "socket.io-client"
import { server } from '../../backend/socket/socket'

const App = () => {
  getCurrentUser()
  getOtherUsers()
  let{userData}=useSelector(state=>state.user)
  useEffect(()=>{
    const socket= io(`${server}`,{
      query:{
        userId:userData?._id
      }
    })
   
  
  },[userData])
  return (
    
    <Routes>
      <Route path="/" element={userData?<Home/>:<Login/>}/>
      <Route path="/signup" element={!userData?<Signup/>:<Navigate to ="/profile"/>}/>
      <Route path="/login" element={!userData?<Login/>:<Navigate to ="/"/>}/>
      {/* <Route path='/login'element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/> */}
      <Route path='/profile' element={userData?<Profile/>:<Signup/>}/>
    </Routes>
  )
}

export default App