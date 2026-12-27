import { useState } from 'react';
import AppointmentForm from '../components/AppointmentForm';
import { createAppointment } from '../services/appointmentsService';

export default function BookingPage() {
  const [message, setMessage] = useState('');

  async function handleBook(petName: string, service: string, date: string) {
    try {
      const saved = await createAppointment(petName, service, date);
      setMessage(`Umówiono: ${saved.petName}, ${saved.service}, ${new Date(saved.date).toLocaleString('pl-PL')}`);
    } catch {
      setMessage('Nie udało się zapisać wizyty. Spróbuj ponownie.');
    }
  }

  return (
    <div>
      <h1>Rezerwacja</h1>
      <AppointmentForm onSubmit={handleBook} />
      <p>{message}</p>
    </div>
  );
}
