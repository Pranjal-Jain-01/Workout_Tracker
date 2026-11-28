const { default: mongoose } = require('mongoose');
const Workout = require('../models/workout.models')


async function createWorkout(req, res){
         
    try {
        const { title , exercises, scheduledAt, comments  } = req.body;

        if(!title || !exercises || exercises.length == 0 || !scheduledAt){
            return res.status(400).json({ message: 'Title, exercises, and scheduledAt are required' });
        }

        const workouts = await Workout.create({
        user: req.user, 
        title,
        exercises,
        scheduledAt,
        comments,
        });

         res.status(201).json({
            message: "Workout Created Successfully",
            workouts
        });
    }
    catch(error){
    res.status(500).json({
    message: "Error creating Workout",
    error : error.message
});
    }
}

async function getWorkout(req, res) {
        try {

            const {status} = req.query;

            const filter = { user: req.user};

            if(status) {
                filter.status = status
            }

            const workouts = await Workout.find(filter).
            populate('exercise.exercises', 'name category muscleGroup')
            .sort({scheduledAt : 1});

            res.status(200).json({ count: workouts.length, workouts });

        }
        catch(error){
            res.status(500).json({
                message: "Error fetching Workouts",
                error : error.message
            })
        }

}

async function singleWorkout(req, res) {

    try {
        const {id} = req.params;

        if(!mongoose.Types.ObjectId.isValid){
            return res.status(400).json({
                message: "invalid id format"
            });

        }

        const workout = await Workout.findOne({
            _id: id,
            user: req.user
        }).populate('exercise.exercises', 'name category muscleGroup');

        if(!workout){
            return res.status(404).json({
                    message: "Workout not found"
            });
        }

        res.status(200).json({ workout });
  } catch (error) {
    res.status(500).json({
      message: 'Error fetching workout',
      error: error.message,
    });
  }   
}

async function updateWorkout(req, res){
    try {
        const {id} = req.params;
    

        const workout = await Workout.findOneAndUpdate({
            _id: id ,
            user: req.user
        },
        req.body,
        {
            new: true,
            runValidators: true
        }
    ).populate('exercise.exercises', 'name category muscleGroup');

    if(!workout){
        return res.status(404).json({
            message: "Workout not found"
        })
    }
    return res.status(200).json({
      message: 'Workout updated successfully',
      workout: workout
    });
    }
    catch(error){
        res.status(404).json({
            message: "Unable to fetch the data",
            error : error.message
        })
    }

}

async function deleteWorkout(req, res) {


    try {
    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: 'Invalid id format',
      });
    }

    const workout = await Workout.findOneAndDelete({
        user: req.user,
        _id: id
    });

    if (!workout) {
      return res.status(404).json({
        message: 'Workout not found',
      });
    }
    return res.status(200).json({
      message: 'Workout deleted successfully',
      workout,
    });
    } catch (error) {
    return res.status(500).json({
      message: 'Error deleting workout',
      error: error.message,
    });

}
}


module.exports = {
    createWorkout, getWorkout , singleWorkout, updateWorkout, deleteWorkout
}