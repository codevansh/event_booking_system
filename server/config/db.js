import mongoose from "mongoose";
import dotenv from 'dotenv'

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
    } catch (e) {
        console.log('MOngodb connection failed: ', e.msg)
        process.exit(1)
    }
}

export default connectDB