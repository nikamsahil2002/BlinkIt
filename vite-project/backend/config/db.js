import mongoose from 'mongoose';

// Connects to MongoDB using the URL stored in .env (MONGO_URI).
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1); // no database = nothing useful to run
  }
};

export default connectDB;
