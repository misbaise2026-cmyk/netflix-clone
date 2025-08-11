import { User } from "../modelss/userModel.js";
import bycrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const Login=async(req ,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(401).json({
                message:"invalid data",
                success:false
            })
        }
        // user email not found for login purpose
        const user=await User.findOne({email});
        if(!user){
            
            return res.status(401).json({
                message:"invalid email or password you cannot login. try again!",
                success:false
            })

        }

        const isMatch=await bycrypt.compare(password,user.password);
        //comparing the plain text password entered by the user with the hashed password stored in the database.
        if(!isMatch){
            return res.status(401).json({
                message:"invalid email or password",
                success:false
            })
        }
        const tokendata={
            id:user._id
        }
        const token =await jwt.sign(tokendata,"qwertyuiop",{expiresIn:"1d"});//based on this token we decide if user is logged in or not 
        
        return res.status(200).cookie("token", token ,{httpOnly:true}).json({
            message:`welcome back ${user.fullName}`,
            success:true
        });//stores token in coookie
    
    }
        catch(error){
            console.log(error);
            
        }
    }

export const Logout=async(req,res)=>{
    return res.status(200).cookie("token","",{expiresIn:new Date(Date.now()),httpOnly:true}).json({
        message:"user logged out successfully",
        success:true
    })
}

export const register=async(req ,res)=>{
    try{
        const {fullName,email,password}=req.body;
        if(!fullName || !email || !password){
            return res.status(401).json({
                message:"invalid data",
                success:false
            })
        }
        //finding similar user email
        const user=await User.findOne({email});
        if(user){
            //if alreay a user with the same email exixst
            return res.status(401).json({
                message:"user already exist",
                success:false
            })

        }
        const hashedpassword=await bycrypt.hash(password,16 )
            //creating a user
            await User.create({
                fullName,
                email,
                password:hashedpassword,
            });
        return res.status(201).json({
            message:"account created succesfully",
            success:true,
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Server error. Please try again later.",
            success: false,
        });
    }
}