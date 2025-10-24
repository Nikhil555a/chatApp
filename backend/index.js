import express from "express"
import dotenv from "dotenv"
import ConnectDB from "./Config/db.js"
import authRouter from "./Routes/authroute.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./Routes/userroute.js"
import messageRouter from "./Routes/messageroute.js"
import { app, server } from "./socket/socket.js"
dotenv.config()

const port = process.env.Port




app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))


app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)

server.listen(port,()=>{
    ConnectDB()
    console.log(`Server Started at ${port}`)
})