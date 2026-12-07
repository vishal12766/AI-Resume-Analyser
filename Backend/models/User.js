import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    Name:{
        type: String,
        required: true
    },
    Email:{
        type: String,
        required: true,
        unique: true,
    },
    Role:{
        type: String,
        required: true
    },
    Password:{
        type: String,
        required: false,
    }
})

const userModel= new mongoose.model("UserModel",userSchema,"user")

export default userModel;