import mongoose from "mongoose";

const ConnectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DB Successfully")
    } catch (error) {
        console.log("DB Not Successfully")
        
    }
}
export default ConnectDB