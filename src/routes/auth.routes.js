const express = require('express');
const {registerUser, loginUser, logoutUser} = require('../controllers/auth.controllers');
const authMiddleware = require('../middleware/auth.middleware');
const router = express.Router();


router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', authMiddleware, logoutUser);



module.exports = router;
