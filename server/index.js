import express from 'express';

const app = express();
app.use(express.json());

const services = [
  { id: 's1', name: 'Kąpiel', price: 80, durationMin: 60, species: ['pies', 'kot'] },
  { id: 's2', name: 'Strzyżenie', price: 120, durationMin: 90, species: ['pies'] },
];

app.get('/api/services', (req, res) => res.json(services));

app.listen(3001, () => console.log('API: http://localhost:3001'));
