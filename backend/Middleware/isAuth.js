import jwt from "jsonwebtoken"

const isAuth = async(req,res,next)=>{
    try {
       let {token}= req.cookies;
       if(!token){
        return res.status(400).json({message:"Token Not Found"})
       } 
       let verifyToken = await jwt.verify(token,process.env.SECERT_URL)
       if(!verifyToken){
        return res.status(400).json({message:"User found Not valid Token"})
       }
       req.userId = verifyToken.userId
       next()
    } catch (error) {
        console.log("IsAuth Error",error)
        
    }
}
export default isAuth