const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserDashboard } = require('../controllers/userController');

router.get('/user-dashboard', auth, getUserDashboard);

module.exports = router;
