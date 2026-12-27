import mongoose from "mongoose";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForMongoose = globalThis as unknown as {
  _mongoose?: MongooseCache;
};

const cache: MongooseCache = globalForMongoose._mongoose ?? {
  conn: null,
  promise: null,
};

if (!globalForMongoose._mongoose) {
  globalForMongoose._mongoose = cache;
}

export function hasDb(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");

  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    const options: mongoose.ConnectOptions = {
      serverSelectionTimeoutMS: 4000,
      bufferCommands: false,
    };
    if (process.env.MONGODB_DB) options.dbName = process.env.MONGODB_DB;

    cache.promise = mongoose
      .connect(uri, options)
      .then((m) => {
        cache.conn = m;
        return m;
      })
      .catch((error) => {
        cache.promise = null;
        throw error;
      });
  }

  return cache.promise;
}
