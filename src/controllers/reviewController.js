const Review = require('../models/Review');

exports.createReview = async (req, res) => {
  try {
    const { materialId, memberId, stars, reviewText } = req.body;

    // قاعدة عمل: التحقق البرمجي الإضافي لمنع تكرار التقييم لنفس المادة
    const existingReview = await Review.findOne({ materialId, memberId });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this material.' });
    }

    const review = new Review({ materialId, memberId, stars, reviewText });
    await review.save();

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};