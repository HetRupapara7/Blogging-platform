const mongoose = require("mongoose");
const { findByIdAndRemove } = require("../model/Blog");
const Blog = require("../model/Blog");
const User = require("../model/User");

const getAllBlogs = async(req,res,next) =>{
    let blogs;
    try{
        blogs = await Blog.find().populate('user');
    }catch(e){
        console.log(e);
        return res.status(500).json({message: "Internal server error"});
    }

    if(!blogs){
        return res.status(404).json({message : "No blogs found"});
    }

    return res.status(200).json({blogs});
}

// const addBlog = async(req,res,next) =>{

//     const { title , desc , img , user } = req.body;

//     let existingUser;
//     try {
//         existingUser = await User.findById(user);
//     } catch (e) {
//         return console.log(e);
//     }

//     if(!existingUser){
//         return res.status(400).json({message: " Unautorized"});
//     }
//     const blog = new Blog({
//         title ,desc , img , user
//     });

//     try {
//       const session = await mongoose.startSession();
//       session.startTransaction();
//       await  blog.save({session});
//       existingUser.blogs.push(blog);
//       await existingUser.save({session});
//       await session.commitTransaction();
//     } catch (e) {
//        return res.status(500).json({message:e})
//     }

//     return res.status(200).json({blog});
// }


const addBlog = async(req,res,next) =>{

    const { title , desc , img , user } = req.body;

    const currentDate = new Date();

    let existingUser;
    try {
        existingUser = await User.findById(user);
    } catch (e) {
        console.log(e);
        return res.status(500).json({message: "Internal server error"});
    }
    
    if(!existingUser){
        return res.status(400).json({message: "Unauthorized"});
    }

    const blog = new Blog({
        title ,desc , img , user, date: currentDate
    });

    try {
        const session = await mongoose.startSession();
        session.startTransaction();
        await blog.save(session);
        existingUser.blogs.push(blog);
        await existingUser.save(session);
        await session.commitTransaction();
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Failed to create blog" });
    }
    
    return res.status(200).json({blog});
}

const updateBlog = async(req,res,next) => {
    const blogId = req.params.id;
    const { title , desc  } = req.body;
   
    let blog;

    try {
         blog = await Blog.findByIdAndUpdate(blogId , {title,desc}, { new: true, runValidators: true});
    } catch (e) {
        console.log(e);
        return res.status(500).json({message: "Internal server error"});
    }

    if(!blog){
        return res.status(404).json({message : "Blog not found"})
    }
    
    return res.status(200).json({blog});
}

const getById = async (req,res,next) =>{
    const id = req.params.id;
    let blog;

    try{
        blog = await Blog.findById(id).populate('user');
    }
    catch(e){
        console.log(e);
        return res.status(500).json({message: "Internal server error"});
    }

    if(!blog){
        return res.status(404).json({ message : "Blog not found"});
    }
    
    return res.status(200).json({blog});
}

const deleteBlog = async (req, res, next) => {

    const id = req.params.id;
    
    // Check if ID is valid
    if (!id || id === 'undefined') {
        return res.status(400).json({ message: "Invalid blog ID" });
    }
    
    try {
        const blog = await Blog.findByIdAndDelete(id).populate('user');

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        // Remove the blog from the user's blogs array
        const user = blog.user;
        if (user) {
            user.blogs.pull(blog);
            await user.save();
        }

        return res.status(200).json({ message: "Successfully deleted" });

    } catch (e) {
        console.error(e);
        return res.status(500).json({ message: "Unable to delete" });

    }
}


const getByUserId = async (req, res, next) => {
    const userId = req.params.id;
    let userBlogs;
    try {
      userBlogs = await User.findById(userId).populate("blogs");
    } catch (err) {
      return console.log(err);
    }
    if (!userBlogs) {
      return res.status(404).json({ message: "No Blog Found" });
    }
    return res.status(200).json({ user: userBlogs });
  };

module.exports = { getAllBlogs ,addBlog , updateBlog , getById ,deleteBlog , getByUserId} ;