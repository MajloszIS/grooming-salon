import type { Appointment } from '../types';

export async function createAppointment(petName: string, service: string, date: string): Promise<Appointment> {
  const res = await fetch('/api/appointments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ petName, service, date }),
  });
  if (!res.ok) throw new Error('Nie udało się zapisać wizyty');
  return res.json();
}
