const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const listUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const users = await User.find({}, 'name email role approvalStatus');
    console.log('Current Users:');
    console.table(users.map(u => ({
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.approvalStatus
    })));

    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

listUsers();
