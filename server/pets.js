import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { pets } from './data.js';

const router = Router();

// Do wyciągnięcia listy zwierząt
router.get('/', (req, res) => res.json(pets));

//Do dodania 
router.post('/', (req, res) => {
  const pet = { ...req.body, id: randomUUID() };
  pets.push(pet);
  res.status(201).json(pet);
});

// Do edycji
router.put('/:id', (req, res) => {
  const index = pets.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Nie znaleziono zwierzęcia' });
  pets[index] = { ...pets[index], ...req.body, id: req.params.id };
  res.json(pets[index]);
});

// do usunięcia
router.delete('/:id', (req, res) => {
  const index = pets.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Nie znaleziono zwierzęcia' });
  pets.splice(index, 1);
  res.json({ id: req.params.id });
});

export default router;
