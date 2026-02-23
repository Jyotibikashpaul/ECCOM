import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
let url=process.env.MONGO_URL
let dbconnect=async()=>{
    try {
      let connect=await mongoose.connect(url) 
      console.log(`Database connected ${connect.connection.host}`);
      
    } catch (error) {
        console.log(`error while connecting database ${error}`);
    }
}
export default dbconnect