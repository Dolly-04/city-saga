const jwt=require("jsonwebtoken");
const User=require("../models/user");
const brcypt=require("bcrypt");

exports.registerUser= async(req, res)=>{
    const {name,email,pass}=req.body;

    try{
        const userExists=await User.findOne({email});
        if(userExists)
            return res.status(400).json({message:"User already Exists"});

        const hashPassword= await brcypt.hash(pass,10);

        const user= await new User({name,email,pass:hashPassword});

        const userSave=await user.save();

        res.status(201).json(userSave);
    }
    catch(err){
        res.status(500).json({ message: "Server Error",error:err.message});
    }
};

exports.loginUser =async(req,res) =>{
    const{email,pass}=req.body;

    try{
        const userExists=await User.findOne({email});
        if(!userExists){
            return res.status(401).json({message:"user does not exists"});
        }

        const isPasswordCorrect=await brcypt.compare(pass,userExists.pass);

        if(!isPasswordCorrect){
            return res.status(401).json({message:"password is Incorrect"});
        };

        const token=jwt.sign({email:userExists.email},"hello",{
            expiresIn:"30m"
        });

        return res.status(201).json({
            _id:userExists._id,
            name:userExists.name,
            email:userExists.email,
            token
        });
    }
    catch(err){
        res.status(500).json({message:"Server error",error:err.message});
    }
};