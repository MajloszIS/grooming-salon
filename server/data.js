export const services = [
  { id: 's1', name: 'Kąpiel', price: 80, durationMin: 60, species: ['pies', 'kot'] },
  { id: 's2', name: 'Strzyżenie', price: 120, durationMin: 90, species: ['pies'] },
];

export const groomers = [
  { id: 'g1', name: 'Anna Nowak', workStart: '09:00', workEnd: '17:00' },
  { id: 'g2', name: 'Piotr Kowalski', workStart: '10:00', workEnd: '18:00' },
];

export const pets = [
  {
    id: 'p1', name: 'Burek', species: 'pies', breed: 'Pudel',
    birthDate: '2022-05-14', weightKg: 8.5,
    owner: { name: 'Jan Testowy', phone: '500600700', email: 'jan@example.com' },
  },
];

export const appointments = [];
