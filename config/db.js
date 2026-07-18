import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      tls: true,
      tlsAllowInvalidCertificates: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);

  //   await mongoose.connection
  //     .collection("users")
  //     .createIndex({ location: "2dsphere" });
  //   await mongoose.connection
  //     .collection("users")
  //     .createIndex({ day_of_week: 1 });
  //   await mongoose.connection.collection("users").createIndex({ status: 1 });
   } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

export default connectDB;
