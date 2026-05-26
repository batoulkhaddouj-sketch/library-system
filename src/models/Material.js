const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  publisher: { type: String, required: true },
  publicationYear: { type: Number, required: true },
  category: { type: String, required: true },
  coverImageUrl: { type: String },
  materialType: { type: String, enum: ['book', 'magazine', 'cd', 'map'], required: true },
  totalCopies: { type: Number, required: true, min: 0 },
  availableCopies: { type: Number, required: true, min: 0 },
  
  // حقول خاصة بالكتب فقط (Book specific)
  ISBN: { type: String, sparse: true },
  
  // حقول خاصة بالمجلات فقط (Magazine specific)
  issueNumber: { type: Number },
  month: { type: Number },
  year: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('Material', materialSchema);