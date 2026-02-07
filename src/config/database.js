import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`,
    );
    console.log(`MongoDb connected! ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log("Connection failed ", error);
    process.exit();
  }
};

export default connectDB;
