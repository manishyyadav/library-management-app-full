import { Schema, model } from 'mongoose';

const FeeSchema = new Schema({
  morning: { type: Number, required: true },
  evening: { type: Number, required: true },
  fullDay: { type: Number, required: true }
}, { _id: false });

const LibrarySchema = new Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  capacity: { type: Number, required: true },
  feeStructure: { type: FeeSchema, required: true },
  ownerUid: { type: String, required: false }
}, { timestamps: true });

export default model('Library', LibrarySchema);
