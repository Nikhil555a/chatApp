import axios from 'axios'
import React from 'react'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'

import { serverurl } from '../main';
import { setUserData } from '../redux/userSlice'


const Login = () => {
  let navigate = useNavigate()
  let[show,setShow]=useState(false)
  let[email,setEmail]=useState("")
  let[password,setPassword]=useState("")
  let[loading,setLoading]=useState(false)
  
  
  let[err,setErr]=useState("")
  let dispatch = useDispatch()
  let{selectedUser}=useSelector(state=>state.user)
  // console.log("userData",userData)

  const handleLogin = async(e)=>{
    setLoading(true)
    e.preventDefault()
    try {
      let result = await axios.post(`${serverurl}/api/auth/signin`,{
        email,
        password
      },{withCredentials:true})
      setLoading(false)
          dispatch(setUserData(result.data))
          dispatch(selectedUser(null))
      // console.log(result)
      setPassword("")
      setEmail("")
      navigate("/")
    } catch (error) {
      console.log(error)
       setErr(error.response.data.message)
       setLoading(false)
      
    }
  }
  return (
   <div className='w-full h-[100vh] bg-slate-200 flex items-center justify-center'>
            <div className='w-full max-w-[500px] h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[10px]'>
                <div className='w-full h-[200px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center'>
                    <h1 className='text-gary-600 font-bold text-[30px]'>Welcome To <span className='text-white'>Chatly</span></h1>
                </div>
                <form className='w-full flex flex-col gap-[20px] p-[20px] items-center justify-center '>

                  <input type='text' placeholder='email'  required className='w-[90%] h-[50px] border-2 border-[#20c7ff] px-[20px] py-[10px] bg-white rounded-lg shadow-gray-200 shadow-lg text-gray-700 text-[19px] outline-none'value={email} onChange={(e)=>setEmail(e.target.value)}/>
                  <div className='relative w-[90%] h-[50px] border-2 border-[#20c7ff] rounded-lg shadow-gray-200 overflow-hidden shadow-lg' >
                  <input type={show?"text":"password"} required  placeholder='password' className='w-full h-full  px-[20px] py-[10px] bg-white  text-gray-700 text-[19px] outline-none'value={password} onChange={(e)=>setPassword(e.target.value)}/>
                  <span onClick={()=>setShow(prev=>!prev)} className='absolute top-[10px] right-[20px] cursor-pointer'>{show?"Hidden":"Show"}</span>

                  </div>
                  {err && <p className='flex items-start justify-center text-[red] text-[17px]'>{err}</p>}
                  <button onClick={handleLogin}  className='p-[20px] py-[10px] bg-[#20c7ff] rounded-2xl shadow-gray-400 shadow-lg text-[20px] w-[200px] mt-[20px] font-semibold hover:shadow-inner'disabled={loading}>{loading?"Loading...":"Login"}</button>
                  <p onClick={()=>navigate('/signup')} className='text-[18px] cursor-pointer'>Create a new Account ? <span className='text-[#20c7ff] text-[semibold]'>Sign up</span></p>

                </form>
            </div>

        </div>
  )
}

export default Login