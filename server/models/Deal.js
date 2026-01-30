const mongoose = require('mongoose');

const DealSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  category: { 
    type: String, 
    enum: ['cloud', 'marketing', 'analytics', 'productivity', 'design', 'development'],
    required: true 
  },
  partner: {
    name: { type: String, required: true },
    logo: { type: String },
    website: { type: String }
  },
  accessLevel: { 
    type: String, 
    enum: ['public', 'verified'], 
    default: 'public' 
  },
  eligibility: {
    minTeamSize: { type: Number },
    maxTeamSize: { type: Number },
    requiredStages: [{ type: String }],
    requirements: [{ type: String }]
  },
  value: {
    discount: { type: String },
    duration: { type: String },
    offer: { type: String },
    originalPrice: { type: String },
    discountedPrice: { type: String }
  },
  claimInstructions: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Deal', DealSchema);