import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PetForm from '../components/PetForm';
import { deletePet, getPetById, updatePet } from '../services/petsService';
import type { Pet } from '../types';

export default function PetDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!id) return;
    async function loadPet(petId: string) {
      const found = await getPetById(petId);
      setPet(found);
    }
    loadPet(id);
  }, [id]);

  async function handleUpdate(updatedData: Omit<Pet, 'id'>) {
    if (!pet) return;
    try {
      const saved = await updatePet(pet.id, updatedData);
      setPet(saved);
      setIsEditing(false);
      setMessage('Zapisano zmiany.');
    } catch {
      setMessage('Nie udało się zapisać zmian.');
    }
  }

  async function handleDelete() {
    if (!pet) return;
    try {
      await deletePet(pet.id);
      navigate('/pets');
    } catch {
      setMessage('Nie udało się usunąć zwierzęcia.');
    }
  }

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

      {isEditing ? (
        <div>
          <h2>Edytuj zwierzę</h2>
          <PetForm initialPet={pet} onSubmit={handleUpdate} />
          <p>
            <button type="button" onClick={() => setIsEditing(false)}>
              Anuluj
            </button>
          </p>
        </div>
      ) : (
        <div>
          <p>Gatunek: {pet.species}</p>
          <p>Rasa: {pet.breed}</p>
          <p>Data urodzenia: {pet.birthDate}</p>
          <p>Waga: {pet.weightKg} kg</p>

          <h2>Właściciel</h2>
          <p>Imię i nazwisko: {pet.owner.name}</p>
          <p>Telefon: {pet.owner.phone}</p>
          <p>Email: {pet.owner.email}</p>

          <p>
            <button type="button" onClick={() => setIsEditing(true)}>
              Edytuj
            </button>{' '}
            <button type="button" onClick={handleDelete}>
              Usuń
            </button>
          </p>
        </div>
      )}

      {message && <p>{message}</p>}

      <p>
        <Link to="/pets">Powrót do listy zwierząt</Link>
      </p>
    </div>
  );
}
