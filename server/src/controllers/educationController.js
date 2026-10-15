
const connectDB = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

exports.getEducation = asyncHandler(async (_req, res) => {
  const pool = await connectDB();

  const [items] = await pool.query(`
    SELECT *
    FROM education
    ORDER BY \`order\` ASC, startDate DESC
  `);

  const data = items.map((item) => {
    let achievements = item.achievements;

    if (typeof achievements === 'string') {
      try {
        achievements = JSON.parse(achievements);
      } catch {
        achievements = [];
      }
    }

    return {
      ...item,
      achievements: achievements || [],
      current: Boolean(item.current),
    };
  });

  res.json({
    success: true,
    count: data.length,
    data,
  });
});
