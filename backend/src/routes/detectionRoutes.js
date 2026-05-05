const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { detectContent } = require('../controllers/detectionController');

router.post('/detect', protect, detectContent);

module.exports = router;