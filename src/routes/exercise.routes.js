const express = require('express')
const router = express.Router();
const getExercise= require('../controllers/exercise.controller')
const authMiddleware = require('../middleware/auth.middleware');

router.get('/', authMiddleware, getExercise);


module.exports = router