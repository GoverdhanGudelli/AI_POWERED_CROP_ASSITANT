const express = require('express');
const { getAdvisories, getAdvisoryById, createAdvisory } = require('../controllers/advisories');
const { verifySupabaseToken } = require('../middlewares/auth');

const router = express.Router();

// Apply auth middleware to all advisory routes
router.use(verifySupabaseToken);

router.get('/', getAdvisories);
router.get('/:id', getAdvisoryById);
router.post('/generate', createAdvisory);

module.exports = router;
