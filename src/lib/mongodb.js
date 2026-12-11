import mongoose from 'mongoose';

const MONGODB_URI =
  process.env.MONGODB_URI ||
  (process.env.NODE_ENV === 'production' ? undefined : 'mongodb://localhost:27017/blizzard-volunteers');

// Reuse the connection across hot reloads in dev and across warm serverless invocations on Vercel.
let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not set. Add it in the Vercel project environment variables.');
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Clear the failed promise so the next request retries instead of reusing the rejection.
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}

export default connectDB;
