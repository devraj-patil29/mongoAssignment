const express = require('express');
const router = express.Router();
const { updateFines } = require('../controllers/fineController');

router.put('/update-fines', updateFines);

module.exports = router;
