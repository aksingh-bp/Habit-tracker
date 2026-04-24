const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  icon: { type: String, default: '🎯' },
  color: { type: String, default: '#3B82F6' },
  completedDates: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  streak: { type: Number, default: 0 },
  bestStreak: { type: Number, default: 0 },
  totalCompletions: { type: Number, default: 0 }
});

module.exports = mongoose.model('Habit', habitSchema);
