import { Schema, model, Types } from 'mongoose';

const StudentSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  shift: { type: String, enum: ['morning','evening','fullDay'], required: true },
  seatNumber: { type: Number },
  libraryId: { type: Types.ObjectId, ref: 'Library', required: true },
  joinDate: { type: Date, default: Date.now },
  feeDueDate: { type: Date, required: true },
  status: { type: String, enum: ['active','inactive'], default: 'active' }
}, { timestamps: true });

export default model('Student', StudentSchema);
