import { User } from "../models/user.model.js"

const registerUser = async (req, res) => {
    try {
        const { email, username, password } = req.body
        if (!email || !username || !password) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const exsitingUserEmail = await User.findOne({ email: email.toLowerCase() })
        if(exsitingUserEmail){
            return res.status(400).json({ message: "User with this email already exists" })
        }

        const exsitingUserUsername = await User.findOne({ username: username.toLowerCase() })
        if(exsitingUserUsername){
            return res.status(400).json({ message: "User with this username already exists" })
        }

        const newUser = await User.create({
            email: email.toLowerCase(),
            username,
            password
        })
        res.status(201).json({ message: "User registered successfully", user : {id : newUser._id, email: newUser.email, username: newUser.username} })
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error: ", error: err.message })
    }
}

const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body
    
        const userExists = await User.findOne({email : email.toLowerCase()})
        if(!userExists){
            return res.status(400).json({message : "Invalid email or password"})
        }
    
        const passwordMatch = await userExists.comparePassword(password)
        if(!passwordMatch){
            return res.status(400).json({message : "Invalid email or password"})
        }
    
        res.status(200).json({message: "Login successful", user: {id : userExists._id, email : userExists.email, username: userExists.username}})
    }catch(err){
        res.status(500).json({message: "Internal Server Error: ", error: err.message})
    }

}   

const logoutUser = async (req, res) => {
    try{
        const {email} = req.body
        
        const userExists = await User.findOne({email : email.toLowerCase()})
        if(!userExists){
            return res.status(404).json({message : "User does not exist"})
        }

        res.status(200).json({message : "Logout successful", user : {email : userExists.email}})
    }catch(err){
        res.status(500).json({message : "Internal Server Error", error : err.message})
    }
}

export { registerUser, loginUser, logoutUser }