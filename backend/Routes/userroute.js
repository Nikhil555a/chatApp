import express from "express"
import isAuth from "../Middleware/isAuth.js"
import { editProfile, getCurrentUser, getOtherUsers } from "../Controllers/usercontroller.js"
import upload from "../Middleware/multer.js"

const userRouter = express.Router()

userRouter.get("/currentuser",isAuth,getCurrentUser)
userRouter.put("/profile",isAuth,upload.single("image"),editProfile)
userRouter.get("/others",isAuth,getOtherUsers)

export default userRouter