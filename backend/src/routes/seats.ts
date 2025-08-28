import { Router } from 'express';
import Seat from '../models/Seat.js';

const r = Router();

r.get('/', async (req, res) => {
  const { libraryId } = req.query as any;
  const seats = await Seat.find({ libraryId }).sort({ seatNumber: 1 });
  res.json(seats);
});

export default r;
