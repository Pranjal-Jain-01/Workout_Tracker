const mongoose = require('mongoose');

const workoutExerciseSchema = new mongoose.Schema({
 
    exercises: {
        type: mongoose.Schema.Types.ObjectId,
       ref: 'Exercise',
       required: [true, 'Exercise reference is required']
    },
    sets: {
    type: Number,
    required: [true, 'Number of sets is required'],
    min: [1, 'Sets must be at least 1'],
  },
  reps: {
    type: Number,
    required: [true, 'Number of reps is required'],
    min: [1, 'Reps must be at least 1'],
  },
  weight: {
    type: Number,
    default: 0, // Stored in kg
    min: [0, 'Weight cannot be negative'],
  },

});

const WorkoutSchema = new mongoose.Schema({
    
      user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User refernce is is required'],
            index: true,
        },
        title: {
      type: String,
      required: [true, 'Workout title is required'],
      trim: true,
    },
    exercise: {
      type: [workoutExerciseSchema],
      default: [],
    },
    scheduledAt: {
      type: Date,
      required: [true, 'Scheduled date and time are required'],
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'completed', 'cancelled'],
        message: '{VALUE} is not a valid status',
      },
      default: 'pending',
    },
    comments: {
      type: String,
      trim: true,
    },
  },
    {
        timestamps: true
    });

const Workout = mongoose.model("Workout" , WorkoutSchema)

module.exports = Workout;