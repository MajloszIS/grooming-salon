import { useParams } from 'react-router-dom';

export default function PetDetailsPage() {
  const { id } = useParams();
  return <h1>Zwierzę {id}</h1>;
}