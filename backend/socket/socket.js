import http from "http"
import express from "express"
let app = express()
import { Server } from "socket.io"

const server = http.createServer(app)
const io = new Server(server,{
    cors:{
        origin:" http://localhost:5173"
    }
})
io.on("connection",(socket)=>{
    const userId=socket.handshake.query.userId
    if(userId!=undefined){
        console.log(userId)
    }
})


export {app,server,io}