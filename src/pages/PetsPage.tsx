import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PetForm from '../components/PetForm';
import { createPet, deletePet, getPets } from '../services/petsService';
import type { Pet } from '../types';

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadPets() {
      const data = await getPets();
      setPets(data);
    }
    loadPets();
  }, []);

  async function handleAdd(petData: Omit<Pet, 'id'>) {
    try {
      const created = await createPet(petData);
      setPets((prev) => [...prev, created]);
      setMessage(`Dodano zwierzę: ${created.name}`);
    } catch {
      setMessage('Nie udało się dodać zwierzęcia.');
    }
  }

  async function handleDelete(id: string) {
    try {
      await deletePet(id);
      setPets((prev) => prev.filter((p) => p.id !== id));
      setMessage('Usunięto zwierzę.');
    } catch {
      setMessage('Nie udało się usunąć zwierzęcia.');
    }
  }

  return (
    <div>
      <h1>Zwierzęta</h1>
      <ul>
        {pets.map((pet) => (
          <li key={pet.id}>
            <b>{pet.name}</b> ({pet.species}, {pet.breed}, {pet.weightKg} kg)
            {' — właściciel: '}
            {pet.owner.name}{' '}
            <Link to={`/pets/${pet.id}`}>Szczegóły</Link>{' '}
            <button type="button" onClick={() => handleDelete(pet.id)}>
              Usuń
            </button>
          </li>
        ))}
      </ul>

      <h2>Dodaj zwierzę</h2>
      <PetForm onSubmit={handleAdd} />
      {message && <p>{message}</p>}
    </div>
  );
}
