const mongoose = require('mongoose');

const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools'];

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    category: { type: String, required: true, enum: SKILL_CATEGORIES },
    level: { type: Number, min: 0, max: 100, default: 70 },
    icon: { type: String, trim: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, order: 1 });

module.exports = mongoose.model('Skill', skillSchema);
module.exports.SKILL_CATEGORIES = SKILL_CATEGORIES;
