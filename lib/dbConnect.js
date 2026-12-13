import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;

if (!MONGODB_URL) {
  throw new Error(
    "Please define the MONGODB_URL environment variable inside .env.local",
  );
}
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}
async function dbConnect() {
  try {
    if (cached.conn) {
      return cached.conn;
    }

    if (!cached.promise) {
      cached.promise = mongoose.connect(MONGODB_URL);
    }

    cached.conn = await cached.promise;
    console.log("MongoDB Connected Successfully");

    return cached.conn;
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw error;
  }
}

export default dbConnect;
