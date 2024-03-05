const express =require('express');
const User =require('../Models/user');
const bcrypt = require('bcrypt');





//affichage users
const affichageUsers =async(req,res)=>{
    try{
        const foundUsers =await User.find({role:{$ne:'admin'}});
        res.status(200).json(foundUsers);
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Internal Server Error'});
    }
};
//ajout user
const ajoutUser=async(req,res)=>{
    try{
        const{firstName,lastName,birthDate,username,email,password,role,image,status,gender,location,phoneNumber,title,experience,education,project}=req.body;
        const hashedPassword=await bcrypt.hash(password,10);
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const newUser = new User({
            firstName,
            lastName,
            birthDate,
            username,                                  
            email,
            password:hashedPassword,
            role,
            image,
            status,
            gender,
            location,
            phoneNumber,
            title,
            experience,
            education,
            project,
        });
        await newUser.save();
        res.status(201).json({message:'User added successfully'});
    }catch (error){
        console.error(error);
        res.status(500).json({error:'Internal Server Error'});
    }
};
//get user by ID
const getuserById= async(req,res)=>{
    try{
        const userId =req.params.id;
        const user = await User.findById(userId);

        if(!user){
            return res.status(404).json({error:'User not found'});

        }
        return res.status(200).json(user);
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Internal Server Error'});
    }
};

//suppression d'un user 
const deleteUserById = async (req,res)=>{
    try{
        const userId =req.params.id;
        const user =await User.findById(userId);

        if(!user){
            return res.status(404).json({ error:'User not Found'});
        }
        await User.findByIdAndDelete(userId);
        return res.status(200).json({message:'User deleted successfuly'});
    }catch(error){
        console.error(error);
        res.status(500).json({error:'Internal Server Error'});
    }
};
//update user by Id 
const updateUserRoleById = async(req,res)=>{
    try{
        const userId=req.params.id;
        const{role}=req.body;

        if(!role || !['jobSeeker','professional','teacher'].includes(role)){
            return res.status(400).json({error:'Invalid role'});
        }
        const user =await User.findByIdAndUpdate(userId,{role},{new:true});

        if(!user){
            return res.status(404).json({error:'User not Found'});
        }
        return res.status(200).json(user);
    }catch (error){
        console.error(error);
        res.status(500).json({error:'Internal Server Error'});
    }
};

module.exports ={
    affichageUsers,
    ajoutUser,
    getuserById,
    deleteUserById,
    updateUserRoleById,
};