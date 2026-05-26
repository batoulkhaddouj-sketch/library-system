const express = require('express');
const router = express.Router();
const { createMaterial, getMaterials } = require('../controllers/materialController');

// مسار إضافة مادة جديدة (كتاب، مجلة..)
router.post('/', createMaterial);
// مسار جلب كل المواد
router.get('/', getMaterials);

module.exports = router;