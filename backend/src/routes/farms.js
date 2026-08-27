const express = require('express');
const { getFarms, createFarm } = require('../controllers/farms');
const { verifySupabaseToken } = require('../middlewares/auth');

const router = express.Router();

// Apply auth middleware to all farm routes
router.use(verifySupabaseToken);

router.get('/', getFarms);
router.post('/', createFarm);

module.exports = router;
