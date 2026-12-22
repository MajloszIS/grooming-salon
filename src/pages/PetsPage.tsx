import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPets } from '../services/petsService';
import type { Pet } from '../types';

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    getPets().then((data) => setPets(data));
  }, []);

  return (
    <div>
      <h1>Zwierzęta</h1>
      <ul>
        {pets.map((pet) => (
          <li key={pet.id}>
            <b>{pet.name}</b> ({pet.species}, {pet.breed}, {pet.weightKg} kg)
            {' — właściciel: '}
            {pet.owner.name}{' '}
            <Link to={`/pets/${pet.id}`}>Szczegóły</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}