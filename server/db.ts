import mongoose from "mongoose";

export async function connectMongo(uri: string) {
  if (mongoose.connection.readyState === 1) return;
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    dbName: process.env.MONGO_DB_NAME || undefined,
  });
}
