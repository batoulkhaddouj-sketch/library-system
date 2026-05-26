const express = require('express');
const router = express.Router();
const { createLoan, returnLoan } = require('../controllers/loanController');

// مسار استعارة مادة
router.post('/', createLoan);
// مسار إرجاع مادة (نستخدم PUT لتحديث حالة الإعارة)
router.put('/return/:loanId', returnLoan);

module.exports = router;