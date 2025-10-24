import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { serverurl } from "../main"
import { setotherUsers, setUserData } from "../redux/userSlice"



const getOtherUsers =()=>{
    let{userData}=useSelector(state=>state.user)
    let dispatch = useDispatch()
    useEffect(()=>{
        const fetchUser = async()=>{
            try {
                let result = await axios.get(`${serverurl}/api/user/others`,{withCredentials:true})
                dispatch(setotherUsers(result.data))
                
            } catch (error) {
                console.log(error)
                
            }
        }
        fetchUser()
    },[userData])
}
export default getOtherUsers