const Loan = require('../models/Loan');
const Material = require('../models/Material');

exports.createLoan = async (req, res) => {
  try {
    const { memberId, materialId, librarianId, dueDate } = req.body;

    const material = await Material.findById(materialId);
    if (!material) return res.status(404).json({ success: false, message: 'Material not found' });

    // قاعدة عمل: التأكد من توفر نسخ متاحة للإعارة
    if (material.availableCopies <= 0) {
      return res.status(400).json({ success: false, message: 'No available copies for loan right now.' });
    }

    // إنقاص عدد النسخ المتاحة بمقدار 1
    material.availableCopies -= 1;
    await material.save();

    const loan = new Loan({ memberId, materialId, librarianId, dueDate });
    await loan.save();

    res.status(201).json({ success: true, data: loan });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.returnLoan = async (req, res) => {
  try {
    const { loanId } = req.params;
    const loan = await Loan.findById(loanId);
    
    if (!loan || loan.status === 'returned') {
      return res.status(400).json({ success: false, message: 'Invalid or already returned loan.' });
    }

    const today = new Date();
    loan.actualReturnDate = today;
    
    // قاعدة عمل: حساب غرامة التأخير إذا تجاوز تاريخ الاستحقاق
    if (today > loan.dueDate) {
      const msPerDay = 1000 * 60 * 60 * 24;
      const overdueDays = Math.ceil((today - loan.dueDate) / msPerDay);
      loan.totalFineAmount = overdueDays * loan.finePerDay;
      loan.status = 'overdue';
    } else {
      loan.status = 'returned';
    }

    await loan.save();

    // زيادة عدد النسخ المتاحة بمقدار 1 لعودة الكتاب للمكتبة
    await Material.findByIdAndUpdate(loan.materialId, { $inc: { availableCopies: 1 } });

    res.status(200).json({ success: true, message: 'Material returned successfully', data: loan });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};