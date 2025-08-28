import { Schema, model, Types } from 'mongoose';

const PaymentSchema = new Schema({
  studentId: { type: Types.ObjectId, ref: 'Student', required: true },
  libraryId: { type: Types.ObjectId, ref: 'Library', required: true },
  amount: { type: Number, required: true },
  datePaid: { type: Date, default: Date.now },
  nextDueDate: { type: Date, required: true },
  status: { type: String, enum: ['paid','pending'], default: 'paid' }
}, { timestamps: true });

export default model('Payment', PaymentSchema);
