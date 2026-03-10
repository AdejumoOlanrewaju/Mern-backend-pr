import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
    path : './.env'
});

const startServer = async () => {
    try{
        const port = process.env.PORT
        await connectDB()
        app.on("error", (err) => {
            console.log("Error starting server: ", err)
        })

        app.listen(port || 8000, () => {
            console.log(`Serving running at PORT : ${port}`)
        })
    }catch(err){
        console.error("Error starting server: ", err)
    }
}

startServer();