import User from '../model/userSchema.js'

//Create user
export const adduser=async(req,res)=>{
    let user=await User.create(req.body)
    res.send(user)
}

//All users
export const users=async(req,res)=>{
    let {size,page}=req.body
    let user=await User.find().skip((page-1)*size).limit(size)
    res.send(user)
}

//Single user
export const singleuser=async(req,res)=>{
    let user=await User.findById(req.params.id)
    res.send(user)
}

// Update user
export const updateuser=async(req,res)=>{
    let user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.send(user)
}

//Delete user
export const deleteuser=async(req,res)=>{
    let user=await User.findByIdAndDelete(req.params.id)
    res.send(user)
}