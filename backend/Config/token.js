import jwt from "jsonwebtoken"

const genToken = async(userId)=>{
    try {
        let token = await jwt.sign({userId},process.env.SECERT_URL,{expiresIn:"7d"})
        return token
    } catch (error) {
        console.log("GenToken Error",error)
        
    }
}
export default genToken