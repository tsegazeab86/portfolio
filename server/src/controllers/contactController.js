
const { body } = require('express-validator');
const connectDB = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

exports.contactRules = [
  body('name')
    .isString().withMessage('Name is required.')
    .bail().trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be 2–80 characters.'),

  body('email')
    .isString().withMessage('Email is required.')
    .bail().trim()
    .isEmail().withMessage('Enter a valid email address.')
    .bail()
    .isLength({ max: 254 })
    .withMessage('Email is too long.')
    .normalizeEmail({ gmail_remove_dots: false }),

  body('subject')
    .optional({ values: 'falsy' })
    .isString().trim()
    .isLength({ max: 150 })
    .withMessage('Subject must be at most 150 characters.'),

  body('message')
    .isString().withMessage('Message is required.')
    .bail().trim()
    .isLength({ min: 10, max: 3000 })
    .withMessage('Message must be 10–3000 characters.'),

  body('website')
    .optional()
    .isEmpty()
    .withMessage('Spam detected.'),
];

exports.createMessage = asyncHandler(async (req, res) => {
  const pool = await connectDB();
  const { name, email, subject, message } = req.body;

  const ip = req.ip || null;
  const userAgent = req.get('user-agent')?.slice(0, 300) || null;

  const [result] = await pool.query(
    `INSERT INTO messages
      (name, email, subject, message, ip, userAgent)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, subject || null, message, ip, userAgent]
  );

  res.status(201).json({
    success: true,
    message: 'Thank you! Your message has been received.',
    data: {
      id: result.insertId,
      createdAt: new Date().toISOString(),
    },
  });
});
