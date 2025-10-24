import React, { useState,useRef } from 'react'
import { IoIosArrowRoundBack } from "react-icons/io"
import dp from "../assets/dp.png"
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from "../redux/userSlice"
import { RiEmojiStickerLine, RiSendPlane2Fill } from "react-icons/ri"
import { FaImages } from "react-icons/fa6"
import EmojiPicker from "emoji-picker-react"
import SenderMessage from './SenderMessage'
import ReceiverMessage from './ReceiverMessage'
import axios from 'axios'
import { serverurl } from '../main'
import { setMessages } from '../redux/messageSlice'

const MessageArea = () => {
  let {messages}= useSelector(state=>state.message)
  let { selectedUser,userData } = useSelector(state => state.user)
  let dispatch = useDispatch()
  let [showPicker, setShowPicker] = useState(false)
  let[input,setInput]=useState("")
  let[frontendImage,setFrontendImage]=useState(null)
  let[backendImage,setBackendImage]=useState(null)
  let image = useRef()


  const handleImage = (e)=>{
    let file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))

  }
  

  const handleSendMessage = async(e)=>{
    e.preventDefault()
    try {
      let formData = new FormData()
      formData.append("message",input)
      if(backendImage){
        formData.append("image",backendImage)
      }
      let result = await axios.post(`${serverurl}/api/message/send/${selectedUser._id}`,formData,{withCredentials:true})
      // console.log(result.data)
      dispatch(setMessages([...messages,result.data]))
      setInput("")
      setFrontendImage(null)
      setBackendImage(null)
    } catch (error) {
      console.log(error)
      
    }
  }

  const onEmojiCLick = (emojiData)=>{
    setInput(prevInput=>prevInput+emojiData.emoji)
    setShowPicker(false)
  }
  return (
    <div className={`lg:w-[70%] ${selectedUser ? "flex" : "hidden"} lg:flex w-full h-full bg-slate-200 border-2 border-gray-300`}>
      {selectedUser &&
        <div className='w-full h-[100vh] flex flex-col relative'>
          <div className='w-full h-[100px] bg-[#1797c2] rounded-b-[30px] shadow-gray-400 shadow-lg flex items-center px-[20px] gap-[20px]'>
            <div className=' '>
              <IoIosArrowRoundBack className='w-[40px] h-[40px] text-white cursor-pointer' onClick={() => dispatch(setSelectedUser(null))} />

            </div>
            <div className='w-[50px] h-[50px]  rounded-full overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg '>
              <img src={selectedUser?.image || dp} className='h-[100%]' />
            </div>
            <h1 className='text-white font-semibold text-[20px]'>{selectedUser?.name}</h1>

          </div>
          <div className='w-full h-[550px] flex flex-col pt-[30px] py-[70px] pb-[120px] px-[20px] overflow-auto gap-[20px]'>
           {showPicker && <div className='absolute bottom-[120px] left-[20px]'><EmojiPicker width={250} height={350} className='shadow-lg' onEmojiClick={onEmojiCLick}/></div>}
          
           {messages && messages.map((mess)=>(
                mess.sender==userData._id?<SenderMessage image={mess.image} message={mess.message}/>:<ReceiverMessage image={mess.image} message={mess.message}/>
           ))}
          </div>
        </div>
      }
      {!selectedUser &&
        <div className='w-full h-full flex flex-col justify-center items-center'>
          <h1 className='text-gray-700 font-bold text-[50px]'>Welcome to chatly</h1>
          <span className='text-gray-700 font-semibold text-[30px]'>Chat Friendly !</span>
        </div>}
      {selectedUser &&
        <div className='w-full lg:w-[70%] h-[100px] fixed bottom-[20px] flex items-center justify-center marker: '>
          <img src={frontendImage} className='w-[80px] absolute bottom-[100px] right-[20%] rounded-lg shadow-lg shadow-gray-400 '/>
          <form className='w-[95%] lg:w-[70%] h-[60px] bg-[rgb(23,151,194)] shadow-gray-400 shadow-lg rounded-full flex items-center gap-[20px] px-[20px] relative'>
            <input type='file'  accept='image/*' ref={image} hidden onChange={handleImage}/>
            <div onClick={() => setShowPicker(prev => !prev)}>
              <RiEmojiStickerLine className='w-[25px] h-[25px] text-white cursor-pointer' />
            </div>
            <input type='text' className='w-full h-full px-[10px] outline-0 border-0 text-[19px] text-white bg-transparent' value={input} onChange={(e)=>setInput(e.target.value)} />
            <div onClick={()=>image.current.click()}>

              <FaImages className='w-[25px] h-[25px] text-white cursor-pointer' />
            </div>
            <button onClick={handleSendMessage}>
              <RiSendPlane2Fill className='w-[25px] h-[25px] text-white cursor-pointer' />
            </button>
          </form>

        </div>}

    </div>
  )
}

export default MessageArea