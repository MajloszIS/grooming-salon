import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/">Rezerwacja</NavLink>{' '}
      <NavLink to="/my-appointments">Moje wizyty</NavLink>{' '}
      <NavLink to="/schedule">Grafik</NavLink>{' '}
      <NavLink to="/pets">Zwierzęta</NavLink>
    </nav>
  );
}