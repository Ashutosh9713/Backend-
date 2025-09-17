// require('dotenv').config({path: './.env' });



import dotenv from 'dotenv'
import connectToDB from "./db/index.js";



// import mongoose from "mongoose";
// import { DB_NAME } from "./constants";
dotenv.config({ path: './env' });

connectToDB();

/* 
import express from "express";
const app = express();
const PORT = process.env.PORT || 5000;


// use effi ()() to immidiately invoke the function
;(async()=>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("error", (err)=>{console.log("Error while connecting to the database", err); throw err;})

        app.listen(PORT, ()=>{
            console.log(`Server is running on port ${PORT}`);
        });
        console.log("Connected to the database successfully");
    }catch(err){
        console.log("Error while connecting to the database", err);
        throw err;
    }
})()
*/