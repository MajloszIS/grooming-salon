import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { appointments } from './data.js';

const router = Router();

// Lista wizyt
router.get('/', (req, res) => res.json(appointments));

// Dodanie wizyty
router.post('/', (req, res) => {
  const appointment = { ...req.body, id: randomUUID() };
  appointments.push(appointment);
  res.status(201).json(appointment);
});

export default router;
