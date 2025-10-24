import uploadOnCloudinary from "../Config/Cloudinary.js"
import User from "../Models/usermodel.js"

export const getCurrentUser = async(req,res)=>{
    try {
        let userId = req.userId
        let user = await User.findById(userId).select("-password")
       
        if(!user){
            return res.status(400).json({message:"User Not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        console.log(error)
        
    }
}
export const editProfile = async(req,res)=>{
    try {
        let {name}= req.body;
        let image;
        if(req.file){
            image= await uploadOnCloudinary(req.file.path)
        }
        let user = await User.findByIdAndUpdate(req.userId,{
            name,
            image
        },{new:true})
        if(!user){
            return res.status(400).json({message:"User Not Found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        console.log(error)
        
    }
}

export const getOtherUsers = async(req,res)=>{
    try {
        let users = await User.find({
            _id:{$ne:req.userId}
        }).select("-password")
        return res.status(200).json(users)
    } catch (error) {
        console.log(error)
        
    }
}