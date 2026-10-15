
const connectDB = require('../config/db');

module.exports = async function requireDb(_req, res, next) {
  try {
    const pool = await connectDB();
    await pool.query('SELECT 1');
    next();
  } catch (error) {
    console.error('Database middleware error:', error.message);

    res.status(503).json({
      success: false,
      message: 'Database is unavailable. Please try again shortly.',
    });
  }
};
