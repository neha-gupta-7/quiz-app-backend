const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const clearDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected!');
    await mongoose.connection.collection('questions').deleteMany({});
    console.log('🗑️ All questions cleared!');
    await mongoose.connection.collection('leaderboards').deleteMany({});
    console.log('🗑️ Leaderboard cleared!');
    mongoose.connection.close();
    console.log('🔒 Database cleaned successfully!');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

clearDB();