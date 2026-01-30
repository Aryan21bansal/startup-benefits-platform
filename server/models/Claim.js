const mongoose = require('mongoose');

const ClaimSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  deal: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Deal', 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected', 'redeemed'],
    default: 'pending' 
  },
  claimedAt: { type: Date, default: Date.now },
  approvedAt: { type: Date },
  redemptionCode: { type: String },
  notes: { type: String }
});

module.exports = mongoose.model('Claim', ClaimSchema);