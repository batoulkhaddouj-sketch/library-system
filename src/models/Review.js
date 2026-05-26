const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  materialId: { type: mongoose.Schema.Types.ObjectId, ref: 'Material', required: true },
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stars: { type: Number, required: true, min: 1, max: 5 },
  reviewText: { type: String }
}, { timestamps: true });

// قاعدة عمل (Business Rule): منع التكرار العضو لتقييم نفس المادة
reviewSchema.index({ materialId: 1, memberId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);