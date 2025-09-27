const User = require("../model/User");
const bcrypt = require("bcryptjs");

const getAllUser = async(req,res,next) =>{
    let users;

    try{
        users = await User.find();
    }
    catch(err){
        console.log(err);
    }
    if(!users){
        return res.status(404).json({ message : "users are not found"})
    }

    return res.status(200).json({users});
}

const signUp = async(req,res,next) =>{
   const { name , email , password } = req.body;

   // Validate input
   if (!name || !email || !password) {
       return res.status(400).json({message: "Name, email, and password are required"});
   }

   if (password.length < 6) {
       return res.status(400).json({message: "Password must be at least 6 characters long"});
   }

   let existingUser;

   try{
    existingUser = await User.findOne({email})
   }catch(err){
    console.log(err);
    return res.status(500).json({message: "Internal server error"});
   }

   if(existingUser){
       return res.status(400).json({message : "User already exists!"})
   }
   const hashedPassword = bcrypt.hashSync(password);
   const user = new User({
       name,email,
       password: hashedPassword,
       blogs: []
   });

   try{
       await user.save();
       return res.status(201).json({ user })
   }
   catch(e){
       console.log(e);
       return res.status(500).json({message: "Failed to create user"});
   }
}

const logIn = async(req,res,next) => {
    const {email , password} = req.body;
    
    // Validate input
    if (!email || !password) {
        return res.status(400).json({message: "Email and password are required"});
    }
    
    let existingUser;

    try{
     existingUser = await User.findOne({email})
    }catch(err){
     console.log(err);
     return res.status(500).json({message: "Internal server error"});
    }
    if(!existingUser){
        return res.status(400).json({message : "Invalid email or password"})
    }

    const isPasswordCorrect = bcrypt.compareSync(password,existingUser.password);

    if(!isPasswordCorrect){
        return res.status(400).json({message: "Invalid email or password"});
    }

    return res.status(200).json({user: existingUser});
}

module.exports = { getAllUser, signUp , logIn};