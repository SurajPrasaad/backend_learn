import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({
    path: "./.env"
});

const connectDB = async () => {
    try {
        const connectionDB = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDb Connected : ${connectionDB.connection._connectionString}`,);
    } catch (error) {
        console.log(`Failed to connect db...`, error);
        process.exit(1)
    }
}

export default connectDB;