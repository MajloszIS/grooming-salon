export interface Owner {
  name: string;
  phone: string;
  email: string;
}

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  weightKg: number;
  owner: Owner;
}
