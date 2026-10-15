
const connectDB = require('../config/db');
const { PROJECT_CATEGORIES } = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

function parseProject(row) {
  if (!row) return row;

  let techStack = row.techStack;

  if (typeof techStack === 'string') {
    try {
      techStack = JSON.parse(techStack);
    } catch {
      techStack = [];
    }
  }

  return {
    ...row,
    techStack: techStack || [],
    featured: Boolean(row.featured),
  };
}

exports.getProjects = asyncHandler(async (req, res) => {
  const pool = await connectDB();
  const { category, featured } = req.query;

  const conditions = [];
  const values = [];

  if (category && category !== 'All') {
    conditions.push('category = ?');
    values.push(category);
  }

  if (featured === 'true') {
    conditions.push('featured = 1');
  } else if (featured === 'false') {
    conditions.push('featured = 0');
  }

  const where = conditions.length
    ? `WHERE ${conditions.join(' AND ')}`
    : '';

  const [rows] = await pool.query(
    `SELECT * FROM projects ${where} ORDER BY \`order\` ASC, id DESC`,
    values
  );

  const projects = rows.map(parseProject);

  res.json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

exports.getCategories = asyncHandler(async (_req, res) => {
  const pool = await connectDB();

  const [rows] = await pool.query(
    'SELECT DISTINCT category FROM projects WHERE category IS NOT NULL'
  );

  const used = rows.map((row) => row.category);
  const categories = PROJECT_CATEGORIES.filter((c) => used.includes(c));

  res.json({
    success: true,
    data: ['All', ...categories],
  });
});

exports.getProjectBySlug = asyncHandler(async (req, res) => {
  const pool = await connectDB();

  const [rows] = await pool.query(
    'SELECT * FROM projects WHERE slug = ? LIMIT 1',
    [req.params.slug]
  );

  if (!rows.length) {
    throw new ApiError(404, 'Project not found.');
  }

  res.json({
    success: true,
    data: parseProject(rows[0]),
  });
});
