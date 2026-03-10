import { Post } from "../models/post.model.js"

const createPost = async (req, res) => {
    try {
        const { name, description, age } = req.body

        if(!name || !description || !age){
            return res.status(400).json({ message : "All fields are required" })
        }

        const newPost = await Post.create({ name, description, age })
        res.status(201).json({ message : "Post created successfully", post : newPost })
    } catch (err) {
        res.status(500).json({ message : "Internal Server Error", error : err.message })
    }
}

const getPosts = async (req, res) => {
    try{
        const posts = await Post.find()
        res.status(200).json({ message : "Posts retrieved successfully", posts })
    }catch(err){
        res.status(500).json({ message : "Internal Server Error", error : err.message })
    }
}

const updatePost = async (req, res) => {
    try{
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({ message : "No data available for update" })
        }

        const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, { new : true })
        if(!updatedPost){
            return res.status(404).json({ message : "Post not found" })
        }

        res.status(201).json({ message : "Post updated successfully", post: updatedPost })
    }catch(err){
        res.status(500).json({ message : "Internal Server Error", error : err.message })
    }
}

const deletePost = async (req, res) => {
    try{
        const deleted = await Post.findByIdAndDelete(req.params.id)
        if(!deleted){
            return res.status(404).json({message : "Post not found"})
        }

        res.status(200).json({ message : "Post deleted successfully.", post : deleted})
    }catch(err){
        res.status(500).json({ message : "Internal Server Error" })
    }
}

export { createPost, getPosts, updatePost, deletePost }