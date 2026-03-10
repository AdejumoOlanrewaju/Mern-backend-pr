import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connnectionInstance = await mongoose.connect(`${process.env.MONGO_URI}`)
        console.log(`\n MongoDB connected ${connnectionInstance.connection.host}`)
    }catch(err){
        console.error("MongoDB connection error: ", err)
        process.exit(1)
    }
}

export default connectDB;