const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
    name: String,
    description : String,
    Category: String,
    muscleGroup: String,

})

const ExerciseModel = new mongoose.model("Exercise", exerciseSchema);


module.exports = ExerciseModel;