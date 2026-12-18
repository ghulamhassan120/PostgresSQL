import express from "express"
import { DeleteController, GetUserController, GetUsersController, SignupController, updateController } from "../controller/auth.Controller.js"
const authRouter=express.Router()


authRouter.post("/",SignupController)
authRouter.get("/:id",GetUserController)
authRouter.get("/",GetUsersController)
authRouter.delete("/:id",DeleteController)
authRouter.put("/:id",updateController)

export {authRouter}