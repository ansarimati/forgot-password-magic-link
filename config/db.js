import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL)
    console.log("DB Connected");
  } catch (error) {
    console.log("db connection failed", error);
    process.exit(1);
  }
}

export default connectDb;