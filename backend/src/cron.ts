import cron from 'node-cron';
import Student from './models/Student.js';
import sendPaymentReceipt from './utils/mailer.js';

export const startCron = () => {
  cron.schedule('0 9 * * *', async () => {
    console.log('Cron: checking due students');
    const in3Days = new Date(); in3Days.setDate(in3Days.getDate() + 3);
    const students = await Student.find({ feeDueDate: { $lte: in3Days } });
    for (const s of students) {
      if (s.email) {
        await sendPaymentReceipt(s.email, { amount: 0, nextDue: s.feeDueDate, studentName: s.name });
      }
    }
  });
};
