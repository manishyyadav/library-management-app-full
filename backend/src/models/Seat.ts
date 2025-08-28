import { Schema, model, Types } from 'mongoose';

const SeatSchema = new Schema({
  seatNumber: { type: Number, required: true },
  status: { type: String, enum: ['free','occupied'], default: 'free' },
  studentId: { type: Types.ObjectId, ref: 'Student' },
  libraryId: { type: Types.ObjectId, ref: 'Library', required: true }
}, { timestamps: true });

SeatSchema.index({ libraryId: 1, seatNumber: 1 }, { unique: true });

export default model('Seat', SeatSchema);
