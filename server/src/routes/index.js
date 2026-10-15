const router = require('express').Router();
const mongoose = require('mongoose');
const requireDb = require('../middleware/requireDb');

router.get('/health', (_req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    success: true,
    status: 'ok',
    database: states[mongoose.connection.readyState] || 'unknown',
    uptime: Math.round(process.uptime()),
  });
});

router.use(requireDb);
router.use('/projects', require('./projectRoutes'));
router.use('/skills', require('./skillRoutes'));
router.use('/experience', require('./experienceRoutes'));
router.use('/education', require('./educationRoutes'));
router.use('/contact', require('./contactRoutes'));

module.exports = router;
