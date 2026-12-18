import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';

// Demo users for development. Passwords are plain here, but the User model
// hashes them (bcrypt) before saving, so the database never stores them as text.
const users = [
  { name: 'Aarav Sharma', email: 'aarav@blinkit.com', password: 'password123' },
  { name: 'Priya Patel', email: 'priya@blinkit.com', password: 'password123' },
  { name: 'Rohan Mehta', email: 'rohan@blinkit.com', password: 'password123' },
  { name: 'Sneha Iyer', email: 'sneha@blinkit.com', password: 'password123' },
  { name: 'Test User', email: 'test@blinkit.com', password: 'test1234' },
];

const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.error('Missing MONGO_URI. Copy .env.example to .env first.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  for (const data of users) {
    const exists = await User.findOne({ email: data.email });
    if (exists) {
      console.log(`skipped (already exists): ${data.email}`);
      continue;
    }
    await User.create(data); // create() runs the password-hashing hook
    console.log(`created: ${data.email}`);
  }

  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
