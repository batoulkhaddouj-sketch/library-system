const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true }, // حقل للتصميم فقط كما هو مطلوب
  userType: { type: String, enum: ['member', 'librarian', 'manager'], required: true },
  registeredAt: { type: Date, default: Date.now },
  
  // حقول خاصة بالعضو فقط (Member-only)
  address: { type: String },
  dateOfBirth: { type: Date },
  membershipNumber: { type: String, unique: true, sparse: true },
  
  // حقول خاصة بأمين المكتبة فقط (Librarian-only)
  responsibleDepartment: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);