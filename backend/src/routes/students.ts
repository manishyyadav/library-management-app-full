import { Router } from 'express';
import Student from '../models/Student.js';
import Seat from '../models/Seat.js';
import { addMonths } from '../utils/date.js';

const r = Router();

async function allocateSeat(libraryId: string, preferredSeat?: number) {
  if (preferredSeat) {
    const seat = await Seat.findOne({ libraryId, seatNumber: preferredSeat });
    if (!seat) throw new Error('Seat not found');
    if (seat.status === 'occupied') throw new Error('Seat already occupied');
    return seat;
  }
  const freeSeat = await Seat.findOne({ libraryId, status: 'free' }).sort({ seatNumber: 1 });
  if (!freeSeat) throw new Error('No free seats available');
  return freeSeat;
}

r.post('/', async (req, res) => {
  try {
    const { name, email, phone, shift, seatNumber, libraryId } = req.body;
    if (!name || !shift || !libraryId) return res.status(400).json({ error: 'Missing required fields' });

    const seat = await allocateSeat(libraryId, seatNumber);

    const feeDueDate = addMonths(new Date());
    const student = await Student.create({ name, email, phone, shift, seatNumber: seat.seatNumber, libraryId, feeDueDate });

    seat.status = 'occupied';
    (seat as any).studentId = student._id;
    await seat.save();

    res.json(student);
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to create student' });
  }
});

r.get('/', async (req, res) => {
  const { libraryId, dueWithinDays } = req.query as any;
  const q: any = { libraryId };
  if (dueWithinDays) {
    const d = new Date();
    d.setDate(d.getDate() + Number(dueWithinDays));
    q.feeDueDate = { $lte: d };
  }
  const students = await Student.find(q).sort({ feeDueDate: 1 });
  res.json(students);
});

export default r;
