import { Router } from 'express';
import Library from '../models/Library.js';
import Seat from '../models/Seat.js';

const r = Router();

r.post('/', async (req, res) => {
  const { name, location, capacity, feeStructure } = req.body;
  const lib = await Library.create({
    name, location, capacity, feeStructure,
    ownerUid: null
  });

  const seats = Array.from({ length: capacity }, (_, i) => ({
    seatNumber: i + 1, status: 'free', libraryId: lib._id
  }));
  await Seat.insertMany(seats);
  res.json(lib);
});

r.get('/:id/stats', async (req, res) => {
  const { id } = req.params;
  const total = await Seat.countDocuments({ libraryId: id });
  const occupied = await Seat.countDocuments({ libraryId: id, status: 'occupied' });
  const free = total - occupied;
  res.json({ total, occupied, free });
});

export default r;
