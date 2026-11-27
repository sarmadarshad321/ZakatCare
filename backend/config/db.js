// import mongoose from 'mongoose';

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);
//     console.log('✅ MongoDB Connected Successfully');
//   } catch (error) {
//     console.error('❌ MongoDB Connection Error:', error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;

import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI?.trim() || process.env.MONGO_URI?.trim();
    if (!mongoUri) {
      throw new Error('MongoDB connection string is missing. Set MONGODB_URI in the environment or backend .env file.');
    }

    const conn = await mongoose.connect(mongoUri, {
      family: 4, // Force IPv4 to fix ECONNREFUSED on new laptops
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

export default connectDB;