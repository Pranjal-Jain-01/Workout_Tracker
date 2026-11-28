const express = require('express')
const {createWorkout, getWorkout, singleWorkout, updateWorkout, deleteWorkout}  = require('../controllers/workout.controller');
const authMiddleware = require('../middleware/auth.middleware');
const Workout = require('../models/workout.models');

const router = express.Router();


router.post('/createWorkout',authMiddleware, createWorkout)
router.post('/getWorkout',authMiddleware, getWorkout)
router.get('/:id', authMiddleware, singleWorkout)
router.patch('/update/:id', authMiddleware, updateWorkout)
router.delete('/delete/:id', authMiddleware, deleteWorkout)



module.exports = router;