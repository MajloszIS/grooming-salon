import express from 'express';
import { services, groomers } from './data.js';
import petsRouter from './pets.js';
import appointmentsRouter from './appointments.js';

const app = express();
app.use(express.json());

app.get('/api/services', (req, res) => res.json(services));
app.get('/api/groomers', (req, res) => res.json(groomers));
app.use('/api/pets', petsRouter);
app.use('/api/appointments', appointmentsRouter);

app.listen(3001, () => console.log('API: http://localhost:3001'));
