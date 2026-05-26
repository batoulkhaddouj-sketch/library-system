require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// الاتصال بقاعدة البيانات
connectDB();

// Middleware لقراءة البيانات
app.use(express.json());

// ----------------- إضافة المسارات هنا -----------------
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/materials', require('./routes/materialRoutes'));
app.use('/api/loans', require('./routes/loanRoutes'));
// -----------------------------------------------------

// مسار تجريبي للتأكد من عمل السيرفر
app.get('/', (req, res) => {
  res.send('Library Management System API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});