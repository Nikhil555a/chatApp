import Conversation from "../Models/conversationmodel.js";
import Message from "../Models/messagemodel.js";
import uploadOnCloudinary from "../Config/Cloudinary.js"


export const sendMessage = async(req,res)=>{
    try {
        let sender = req.userId;
        let {receiver}= req.params;
        let {message}= req.body;

        let image;
        if(req.file){
            image=await uploadOnCloudinary(req.file.path)
        }
        let conversation = await Conversation.findOne({
            partcipants:{$all:[sender,receiver]}
        })
        let newMessage = await Message.create({
            sender,receiver,message,image
        })
        if(!conversation){
            conversation = await Conversation.create({
                partcipants:[sender,receiver],
                messages:[newMessage._id]
            })
        }else{
            conversation.messages.push(newMessage._id)
             await conversation.save()
        }
        return res.status(201).json(newMessage)
        
    } catch (error) {
        console.log(error)
        
    }
}


export const getMessage = async(req,res)=>{
    try {
        let sender = req.userId
        let {receiver} = req.params
        let conversation = await Conversation.findOne({
            partcipants:{$all:[sender,receiver]}
        }).populate("messages")
        if(!conversation){
            return res.status(400).json({message:"conversation not found"})
        }
        return res.status(200).json(conversation?.messages)
    } catch (error) {
        console.log(error)
        
    }
}