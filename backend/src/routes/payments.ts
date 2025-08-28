import { Router } from 'express';
import Payment from '../models/Payment.js';
import Student from '../models/Student.js';
import { addMonths } from '../utils/date.js';
import sendPaymentReceipt from '../utils/mailer.js';

const r = Router();

r.post('/', async (req, res) => {
  try {
    const { studentId, libraryId, amount, method = 'offline' } = req.body;
    if (!studentId || !libraryId || !amount) return res.status(400).json({ error: 'Missing fields' });

    const nextDue = addMonths(new Date());
    const payment = await Payment.create({ studentId, libraryId, amount, datePaid: new Date(), nextDueDate: nextDue, status: 'paid' });

    await Student.findByIdAndUpdate(studentId, { feeDueDate: nextDue });

    const student = await Student.findById(studentId);
    if (student?.email) await sendPaymentReceipt(student.email, { amount, nextDue, studentName: student.name });

    res.json(payment);
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Payment failed' });
  }
});

export default r;
