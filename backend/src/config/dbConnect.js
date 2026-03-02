import mongoose from "mongoose";
import "dotenv/config";

const url = process.env.URL;

const dbConnect = async(req, res) => {
    try {
        await mongoose.connect(url);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("MongoDB could not be connected", error.message);
    }
}

export default dbConnect;