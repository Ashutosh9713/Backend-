import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


// connect to the database

 const connectToDB = async ()=>{
    try{
       const connectionInstatce =  await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
       console.log(" 🎉SUCCESSFULL Connected to the database ", connectionInstatce.connection.host);
    }catch(err){
        console.log("MONGODB connection FAILD you are on the catch block", err);
        // node process me hota hai usse exit karne ke liye
        process.exit(1);
    }
}
export default connectToDB;