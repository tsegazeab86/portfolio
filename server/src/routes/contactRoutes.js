const router = require('express').Router();
const validate = require('../middleware/validate');
const { contactLimiter } = require('../middleware/rateLimiters');
const { contactRules, createMessage } = require('../controllers/contactController');

router.post('/', contactLimiter, contactRules, validate, createMessage);

module.exports = router;
