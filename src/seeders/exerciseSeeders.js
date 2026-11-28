
require('dotenv').config();
const mongoose = require('mongoose');
const Exercise = require('../models/exercise.models'); 
const exercises = require('../data/exercises');

const seedExercises = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in environment variables.');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing master exercises
    await Exercise.deleteMany({});
    console.log('Existing exercises cleared.');

    // Insert new master exercises
    const inserted = await Exercise.insertMany(exercises);
    console.log(`Successfully seeded ${inserted.length} exercises.`);

    // Clean exit
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding exercises:', error.message);
    process.exit(1);
  }
};

seedExercises();