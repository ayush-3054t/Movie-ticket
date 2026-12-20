import mongoose from "mongoose";
import { config } from "./config";

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) return;
        await mongoose.connect(config.databaseUrl as string)
        console.log("Connected to database")
    } catch (err) {
        console.log("Failed to connect to database", err)
        throw err;
    }
}

export default connectDB;
