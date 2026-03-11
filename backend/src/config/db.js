import mongoose from "mongoose";

export const connectDB = async () => { 
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined - check your .env file or environment variables");
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with failure
    }

};
