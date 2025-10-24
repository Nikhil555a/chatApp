import express from "express"
import isAuth from "../Middleware/isAuth.js"
import upload from "../Middleware/multer.js"
import { getMessage, sendMessage } from "../Controllers/messagecontroller.js"

const messageRouter = express.Router()

messageRouter.post("/send/:receiver",isAuth,upload.single("image"),sendMessage)
messageRouter.get("/get/:receiver",isAuth,getMessage)

export default messageRouter