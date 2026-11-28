const Exercise = require('../models/exercise.models')

 async function getExercise(req, res) {
    try {

        const {category, muscleGroup} = req.query;

        const filter = {};
        
        if(category) filter.category = category;
        if(muscleGroup) filter.muscleGroup = muscleGroup;

        const exercises = await Exercise.find(filter).sort({name: 1});
        res.status(201).json({
            count: exercises.length, exercises
        });

    }
    catch(error) {
        res.status(500).json({
            message: "Failed to fetch exercise",
            error : error.message
        });
    }
    
};

module.exports = getExercise;