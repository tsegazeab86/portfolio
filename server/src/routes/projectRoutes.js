const router = require('express').Router();
const { query, param } = require('express-validator');
const validate = require('../middleware/validate');
const { PROJECT_CATEGORIES } = require('../models/Project');
const c = require('../controllers/projectController');

router.get(
  '/',
  [
    query('category').optional().isIn(['All', ...PROJECT_CATEGORIES]).withMessage('Unknown category.'),
    query('featured').optional().isIn(['true', 'false']).withMessage('featured must be true or false.'),
  ],
  validate,
  c.getProjects
);
router.get('/categories', c.getCategories);
router.get('/:slug', [param('slug').matches(/^[a-z0-9-]{1,100}$/).withMessage('Invalid slug.')], validate, c.getProjectBySlug);

module.exports = router;
