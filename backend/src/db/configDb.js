import mongoose from "mongoose";
// Database connection
const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/TechStore");
    console.log("Db is connected");
  } catch (err) {
    console.error(err);
  }
};

export default connectDb;
