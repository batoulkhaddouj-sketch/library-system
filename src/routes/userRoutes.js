const express = require('express');
const router = express.Router();
const { createUser, getUsers } = require('../controllers/userController');

// مسار إضافة مستخدم جديد
router.post('/', createUser);
// مسار جلب كل المستخدمين
router.get('/', getUsers);

module.exports = router;