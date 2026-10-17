const mongoose = require('mongoose');

const PROJECT_CATEGORIES = ['Full-Stack', 'Frontend', 'Backend', 'API', 'Web Development', 'Web App'];

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true, trim: true, maxlength: 300 },
    description: { type: String, trim: true, maxlength: 3000 },
    category: { type: String, required: true, enum: PROJECT_CATEGORIES },
    techStack: [{ type: String, trim: true }],
    image: { type: String, trim: true },
    githubUrl: { type: String, trim: true },
    liveUrl: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ category: 1, order: 1 });

module.exports = mongoose.model('Project', projectSchema);
module.exports.PROJECT_CATEGORIES = PROJECT_CATEGORIES;