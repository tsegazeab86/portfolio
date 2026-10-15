
const connectDB = require('../config/db');
const { SKILL_CATEGORIES } = require('../models/Skill');
const asyncHandler = require('../utils/asyncHandler');

exports.getSkills = asyncHandler(async (req, res) => {
  const pool = await connectDB();
  const { category, grouped } = req.query;

  let sql = 'SELECT * FROM skills';
  const values = [];

  if (category) {
    sql += ' WHERE category = ?';
    values.push(category);
  }

  sql += ' ORDER BY `order` ASC, name ASC';

  const [skills] = await pool.query(sql, values);

  if (grouped === 'true') {
    const data = SKILL_CATEGORIES
      .map((categoryName) => ({
        category: categoryName,
        skills: skills.filter(
          (skill) => skill.category === categoryName
        ),
      }))
      .filter((group) => group.skills.length > 0);

    return res.json({
      success: true,
      count: skills.length,
      data,
    });
  }

  res.json({
    success: true,
    count: skills.length,
    data: skills,
  });
});
