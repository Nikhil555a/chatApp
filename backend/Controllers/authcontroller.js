import genToken from "../Config/token.js";
import User from "../Models/usermodel.js";
import bcrypt from "bcryptjs"


export const signUp = async(req,res)=>{
    try {
        let {userName,email,password}=req.body;
        const emailExist = await User.findOne({email})
        const userNameExist = await User.findOne({userName})
        if(emailExist){
            return res.status(400).json({message:"User Already Exist"})
        }
        if(userNameExist){
            return res.status(400).json({message:"userName Already Exist"})
        }

        const hassedPassword = await bcrypt.hash(password,10)
        if(password.length < 8){
            return res.status(400).json({message:"Make Strong Password!"})
        }
        const user = await User.create({
           
            userName,
            email,
            password:hassedPassword
        })
        let token = await genToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge: 7*24*60*60*100,
            sameSite:"Strict",
            secure:true
        })
        return res.status(200).json(user)
    } catch (error) {
        console.log("SignUp Error",error)
        
    }
}

export const signin = async(req,res)=>{
    try {
        let {email,password}=req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Incorrect Email"})
        }

        const comparePassword = await bcrypt.compare(password,user.password)
        if(!comparePassword){
            return res.status(400).json({message:"Incorrect Password"})
        }
         let token = await genToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            maxAge: 7*24*60*60*100,
            sameSite:"Strict",
            secure:true
        })
        return res.status(200).json(user)

    } catch (error) {
        console.log("Signin Error",error)
        
    }
}
export const logOut = async(req,res)=>{
    try {
       await res.clearCookie("token")
       return res.status(200).json("Logout Successfully")
    } catch (error) {
        console.log("Logout Error".error)
        
    }

}