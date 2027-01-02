import { useState } from 'react';
import type { FormEvent } from 'react';

interface AppointmentFormProps {
  onSubmit: (petName: string, service: string, date: string) => void;
}

export default function AppointmentForm({ onSubmit }: AppointmentFormProps) {
  const [petName, setPetName] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(petName, service, date);
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>
        <label>
          Imię zwierzęcia:{' '}
          <input value={petName} onChange={(e) => setPetName(e.target.value)} required />
        </label>
      </p>
      <p>
        <label>
          Usługa:{' '}
          <select value={service} onChange={(e) => setService(e.target.value)} required>
            <option value="">Wybierz</option>
            <option value="Kąpiel">Kąpiel</option>
            <option value="Strzyżenie">Strzyżenie</option>
          </select>
        </label>
      </p>
      <p>
        <label>
          Termin:{' '}
          <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
      </p>
      <button type="submit">Umów wizytę</button>
    </form>
  );
}
