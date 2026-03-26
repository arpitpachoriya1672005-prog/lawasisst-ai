import mongoose from "mongoose";

/**
 * Global cache to prevent multiple active connections in serverless environments.
 */
declare global {
  var _mongoPool: {
    connection: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

const DATABASE_URL = process.env.MONGODB_URI;

const pool = global._mongoPool ?? {
  connection: null,
  promise: null,
};

if (!global._mongoPool) {
  global._mongoPool = pool;
}

/**
 * Ensures a singleton database connection.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (pool.connection) {
    return pool.connection;
  }

  if (!pool.promise) {
    if (!DATABASE_URL) {
      throw new Error("Missing MONGODB_URI environment variable.");
    }

    const config = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
    };

    pool.promise = mongoose.connect(DATABASE_URL, config).then((m) => m);
  }

  try {
    pool.connection = await pool.promise;
  } catch (err) {
    pool.promise = null;
    console.error("Critical: Database connection failed.", err);
    throw err;
  }

  return pool.connection;
}
