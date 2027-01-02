import type { Pet } from '../types';

export async function getPets(): Promise<Pet[]> {
  const res = await fetch('/api/pets');
  if (!res.ok) throw new Error('Nie udało się pobrać listy zwierząt');
  return res.json();
}

export async function getPetById(id: string): Promise<Pet | null> {
  const pets = await getPets();
  return pets.find((p) => p.id === id) ?? null;
}

export async function createPet(pet: Omit<Pet, 'id'>): Promise<Pet> {
  const res = await fetch('/api/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet),
  });
  if (!res.ok) throw new Error('Nie udało się dodać zwierzęcia');
  return res.json();
}

export async function updatePet(id: string, pet: Omit<Pet, 'id'>): Promise<Pet> {
  const res = await fetch(`/api/pets/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet),
  });
  if (!res.ok) throw new Error('Nie udało się zaktualizować zwierzęcia');
  return res.json();
}

export async function deletePet(id: string): Promise<{ id: string }> {
  const res = await fetch(`/api/pets/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Nie udało się usunąć zwierzęcia');
  return res.json();
}
