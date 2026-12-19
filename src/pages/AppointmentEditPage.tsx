import { useParams } from 'react-router-dom';

export default function AppointmentEditPage() {
  const { id } = useParams();
  return <h1>Wizyta {id}</h1>;
}
