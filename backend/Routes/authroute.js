import express from "express"
import { logOut, signin, signUp } from "../Controllers/authcontroller.js"

const authRouter = express.Router()

authRouter.post("/signup",signUp)
authRouter.post("/signin",signin)
authRouter.get("/logout",logOut)


export default authRouter