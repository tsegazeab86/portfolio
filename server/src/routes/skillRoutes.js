const router = require('express').Router();
const { query } = require('express-validator');
const validate = require('../middleware/validate');
const { SKILL_CATEGORIES } = require('../models/Skill');
const { getSkills } = require('../controllers/skillController');

router.get(
  '/',
  [
    query('category').optional().isIn(SKILL_CATEGORIES).withMessage('Unknown category.'),
    query('grouped').optional().isIn(['true', 'false']).withMessage('grouped must be true or false.'),
  ],
  validate,
  getSkills
);

module.exports = router;
