import mongoose from "mongoose";

const MONGO_DB_URL = process.env.MONGO_DB_URL;

export const connectionToDb = async () => {
  try {
    await mongoose.connect(`${MONGO_DB_URL}`);
    console.log("Connection to mongodb established successfully ✔️");
  } catch (error) {
    console.error("Failed to connect to mongodb ❌");
  }
};
