import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { serverurl } from "../main"
import { setotherUsers, setUserData } from "../redux/userSlice"
import { setMessages } from "../redux/messageSlice"



const getMessages =()=>{
    let{userData,selectedUser}=useSelector(state=>state.user)
    let dispatch = useDispatch()
    useEffect(()=>{
        const fetchMessage = async()=>{
            try {
                 if (!selectedUser || !selectedUser._id) return;
                let result = await axios.get(`${serverurl}/api/message/get/${selectedUser._id}`,{withCredentials:true})
                dispatch(setMessages(result.data))
                
            } catch (error) {
                console.log(error)
                
            }
        }
        fetchMessage()
    },[selectedUser,userData])
}
export default getMessages