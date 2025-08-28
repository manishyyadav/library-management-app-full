import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.MAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

export default async function sendPaymentReceipt(to: string, { amount, nextDue, studentName }: any) {
  if (!process.env.MAIL_USER) return;
  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to,
    subject: `Payment Receipt - ₹${amount}`,
    text: `Hi ${studentName},\nYour payment of ₹${amount} is received. Next due date: ${new Date(nextDue).toLocaleDateString()}`
  });
}
