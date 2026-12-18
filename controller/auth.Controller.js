import { where } from "sequelize"
import { User } from "../models/Users.js"

const SignupController=async(req,res)=>{
    const {firstName,lastName}=req.body
    const resp=await User.create({
        firstName,
        lastName
    })
    res.json(resp)
}
const GetUserController=async(req,res)=>{
    const {firstName,lastName}=req.body
    const resp=await User.findByPk(req.params.id,{
        firstName,
        lastName
    })
    res.json(resp)
}
const GetUsersController=async(req,res)=>{
    const {firstName,lastName}=req.body
    const resp=await User.findAll({
        firstName,
        lastName
    })
    res.json(resp)
}
const DeleteController=async(req,res)=>{
    // const {firstName,lastName}=req.body
    const resp=await User.destroy({where:{id:req.params.id}})
    res.json(resp)
}
const updateController=async(req,res)=>{
     const {firstName,lastName}=req.body
    const resp=await User.update({
        firstName,
        lastName
    },{
        where:{id:req.params.id}
    })
    res.json(resp)
}

export{SignupController,updateController,DeleteController,GetUsersController,GetUserController}