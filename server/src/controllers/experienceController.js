
const connectDB = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

exports.getExperience = asyncHandler(async (_req, res) => {
  const pool = await connectDB();

  const [items] = await pool.query(`
    SELECT *
    FROM experience
    ORDER BY \`order\` ASC, startDate DESC
  `);

  const data = items.map((item) => {
    let highlights = item.highlights;

    if (typeof highlights === 'string') {
      try {
        highlights = JSON.parse(highlights);
      } catch {
        highlights = [];
      }
    }

    return {
      ...item,
      highlights: highlights || [],
      current: Boolean(item.current),
    };
  });

  res.json({
    success: true,
    count: data.length,
    data,
  });
});
