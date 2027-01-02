import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Pet } from '../types';

interface PetFormProps {
  initialPet?: Pet;
  onSubmit: (pet: Omit<Pet, 'id'>) => void;
}

export default function PetForm({ initialPet, onSubmit }: PetFormProps) {
  const [name, setName] = useState(initialPet?.name ?? '');
  const [species, setSpecies] = useState(initialPet?.species ?? 'pies');
  const [breed, setBreed] = useState(initialPet?.breed ?? '');
  const [birthDate, setBirthDate] = useState(initialPet?.birthDate ?? '');
  const [weightKg, setWeightKg] = useState(initialPet ? String(initialPet.weightKg) : '');
  const [ownerName, setOwnerName] = useState(initialPet?.owner.name ?? '');
  const [ownerPhone, setOwnerPhone] = useState(initialPet?.owner.phone ?? '');
  const [ownerEmail, setOwnerEmail] = useState(initialPet?.owner.email ?? '');
  const [errors, setErrors] = useState<string[]>([]);

  function validate(): string[] {
    const nextErrors: string[] = [];
    const today = new Date().toISOString().slice(0, 10);
    const weight = Number(weightKg);

    if (name.trim().length < 2) {
      nextErrors.push('Imię zwierzęcia musi mieć co najmniej 2 znaki.');
    }
    if (!breed.trim()) {
      nextErrors.push('Podaj rasę zwierzęcia.');
    }
    if (!birthDate || birthDate > today) {
      nextErrors.push('Podaj poprawną datę urodzenia (nie z przyszłości).');
    }
    if (!weightKg || Number.isNaN(weight) || weight <= 0) {
      nextErrors.push('Waga musi być liczbą większą od 0.');
    }
    if (ownerName.trim().length < 2) {
      nextErrors.push('Podaj imię i nazwisko właściciela.');
    }
    if (!/^\d{9}$/.test(ownerPhone.trim())) {
      nextErrors.push('Telefon właściciela musi składać się z 9 cyfr.');
    }
    if (!ownerEmail.includes('@') || !ownerEmail.includes('.')) {
      nextErrors.push('Podaj poprawny adres e-mail właściciela.');
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationErrors = validate();

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    onSubmit({
      name: name.trim(),
      species,
      breed: breed.trim(),
      birthDate,
      weightKg: Number(weightKg),
      owner: {
        name: ownerName.trim(),
        phone: ownerPhone.trim(),
        email: ownerEmail.trim(),
      },
    });

    if (!initialPet) {
      setName('');
      setSpecies('pies');
      setBreed('');
      setBirthDate('');
      setWeightKg('');
      setOwnerName('');
      setOwnerPhone('');
      setOwnerEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p>
        <label>
          Imię zwierzęcia:{' '}
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Gatunek:{' '}
          <select value={species} onChange={(e) => setSpecies(e.target.value)}>
            <option value="pies">pies</option>
            <option value="kot">kot</option>
          </select>
        </label>
      </p>
      <p>
        <label>
          Rasa:{' '}
          <input value={breed} onChange={(e) => setBreed(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Data urodzenia:{' '}
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Waga (kg):{' '}
          <input
            type="number"
            step="0.1"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </label>
      </p>

      <h3>Właściciel</h3>
      <p>
        <label>
          Imię i nazwisko:{' '}
          <input value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Telefon:{' '}
          <input value={ownerPhone} onChange={(e) => setOwnerPhone(e.target.value)} />
        </label>
      </p>
      <p>
        <label>
          Email:{' '}
          <input type="email" value={ownerEmail} onChange={(e) => setOwnerEmail(e.target.value)} />
        </label>
      </p>

      {errors.length > 0 && (
        <ul style={{ color: 'crimson' }}>
          {errors.map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}

      <button type="submit">{initialPet ? 'Zapisz zmiany' : 'Dodaj zwierzę'}</button>
    </form>
  );
}
