import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import dp from "../assets/dp.png"
import { IoIosSearch } from 'react-icons/io'
import { RxCross2 } from "react-icons/rx"
import { BiLogOutCircle } from "react-icons/bi"
import axios from 'axios'
import { serverurl } from '../main'
import { useNavigate } from 'react-router-dom'
import { setotherUsers, setUserData,setSelectedUser } from '../redux/userSlice'


const Sidebar = () => {
    let { userData, otherUsers,selectedUser } = useSelector(state => state.user)
    let [search, setSearch] = useState(false)
    let dispatch = useDispatch()
    let navigate = useNavigate()

    const handleLogout = async () => {
        try {
            let result = await axios.get(`${serverurl}/api/auth/logout`, { withCredentials: true })
            dispatch(setUserData(null))
            dispatch(setotherUsers(null))
            navigate("/login")
        } catch (error) {
            console.log(error)

        }
    }

    return (

        <div className={`lg:w-[30%] w-full h-full bg-slate-200 ${!selectedUser?"block":"hidden"} lg:block `}>
            <div className='w-[60px] h-[60px]  rounded-full overflow-hidden flex justify-center items-center shadow-lg shadow-gray-500 fixed bottom-[20px] left-[10px] bg-[#20c7ff]' onClick={handleLogout}>
                <BiLogOutCircle className='w-[25px] h-[25px] text-[white]' /></div>
            <div className='w-full h-[300px] bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-[20px] '>
                <h1 className='text-white font-bold text-[25px]'>chatly</h1>
                <div className='w-full flex justify-between items-center'>
                    <h1 className='text-gray-800 font-bold text-[25px]'>Hii , {userData.name}</h1>
                    <div className='w-[60px] h-[60px] rounded-full overflow-hidden flex justify-center items-center shadow-lg shadow-gray-500' onClick={() => navigate("/profile")}>
                        <img src={userData.image || dp} className='h-[100%]' />
                    </div>


                </div>
                <div className='flex items-center gap-[10px]'>
                    {!search && <div className='w-[60px] h-[60px] bg-white rounded-full overflow-hidden flex justify-center items-center shadow-lg shadow-gray-500' onClick={() => setSearch(prev => !prev)}>
                        <IoIosSearch className='w-[25px] h-[25px]' /></div>}

                    {search &&
                        <form className='w-full h-[60px] bg-white shadow-gray-500 shadow-lg flex items-center gap-[10px] mt-[10px] rounded-full overflow-hidden px-[20px]'>
                            <IoIosSearch className='w-[25px] h-[25px]' />
                            <input type='text' placeholder='search user...' className='w-full h-full p-[10px] text-[17px] outline-none border-none' />
                            <RxCross2 className="w-[25px] h-[25px] cursor-pointer" onClick={() => setSearch(prev => !prev)} />
                        </form>

                    }
                    {!search && otherUsers?.map((user) => (
                        <div className='w-[60px] h-[60px] mt-[10px] rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg'>
                            <img src={user.image || dp} className='h-[100%]' />
                        </div>
                    ))
                    }


                </div>

            </div>
            <div className='w-full h-[60vh] overflow-auto flex flex-col gap-[20px] items-center mt-[20px]'>

                {otherUsers?.map((user) => (
                    <div className='w-[95%] h-[60px] flex justify-start items-center gap-[20px] shadow-gray-500 bg-white shadow-lg rounded-full hover:bg-gray-300 cursor-pointer' onClick={()=>dispatch(setSelectedUser(user))}>
                        <div className='w-[60px] h-[60px]  rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg'>
                            <img src={user.image || dp} className='h-[100%]' />
                        </div>
                        <h1 className='text-gray-800 font-bold text-[20px]'>{user.name || user.userName}</h1>
                    </div>

                ))}


            </div>
        </div>
    )
}

export default Sidebar