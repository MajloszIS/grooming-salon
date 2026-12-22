import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPetById } from '../services/petsService';
import type { Pet } from '../types';

export default function PetDetailsPage() {
  const { id } = useParams();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (!id) return;
    getPetById(id).then((found) => setPet(found));
  }, [id]);


  if (!pet) {
    return (
      <div>
        <h1>Nie znaleziono zwierzęcia</h1>
        <Link to="/pets">Powrót do listy zwierząt</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{pet.name}</h1>
      <p>Gatunek: {pet.species}</p>
      <p>Rasa: {pet.breed}</p>
      <p>Data urodzenia: {pet.birthDate}</p>
      <p>Waga: {pet.weightKg} kg</p>

      <h2>Właściciel</h2>
      <p>Imię i nazwisko: {pet.owner.name}</p>
      <p>Telefon: {pet.owner.phone}</p>
      <p>Email: {pet.owner.email}</p>

      <p>
        <Link to="/pets">Powrót do listy zwierząt</Link>
      </p>
    </div>
  );
}