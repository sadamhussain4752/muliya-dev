import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_ATLAS || process.env.MONGODB_URI || "";

if (!MONGO_URI) {
  throw new Error("MONGO_ATLAS or MONGODB_URI environment variable is not set");
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
}

let cached = global._mongoose;

if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI).then((mg) => mg);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
