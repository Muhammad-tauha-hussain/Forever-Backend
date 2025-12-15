import mongoose from "mongoose"

export const mongodbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongo Db connected succesfully");
        
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}