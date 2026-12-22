import type { Pet } from '../types';

export async function getPets(): Promise<Pet[]> {
  const res = await fetch('/api/pets');
  return res.json();
}

export async function getPetById(id: string): Promise<Pet | null> {
  const pets = await getPets();
  return pets.find((p) => p.id === id) ?? null;
}
