import mongoose from "mongoose";
import dotenv from "dotenv"



dotenv.config()

export const db = async ()=>{

    try {
        await mongoose.connect(process.env.DBLNK);
        console.log("data is ready");
        
    } catch (error) {
        console.log("fatal error",error);
    }

}