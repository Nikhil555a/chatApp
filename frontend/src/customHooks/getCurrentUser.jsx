import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { serverurl } from "../main"
import { setUserData } from "../redux/userSlice"



const getCurrentUser =()=>{
    let{userData}=useSelector(state=>state.user)
    let dispatch = useDispatch()
    useEffect(()=>{
        const fetchUser = async()=>{
            try {
                let result = await axios.get(`${serverurl}/api/user/currentuser`,{withCredentials:true})
                dispatch(setUserData(result.data))
            } catch (error) {
                console.log(error)
                
            }
        }
        fetchUser()
    },[])
}
export default getCurrentUser