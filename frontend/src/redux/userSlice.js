import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData:null,
        otherUsers:null,
        selectedUser:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData=action.payload
        },
         setotherUsers:(state,action)=>{
            state.otherUsers=action.payload
        },
         setSelectedUser:(state,action)=>{
            state.selectedUser=action.payload
        }
    }
})
export const {setUserData,setotherUsers,setSelectedUser} =userSlice.actions
export default userSlice.reducer