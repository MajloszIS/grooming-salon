import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import AppointmentEditPage from './pages/AppointmentEditPage';
import BookingPage from './pages/BookingPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';
import PetDetailsPage from './pages/PetDetailsPage';
import PetsPage from './pages/PetsPage';
import SchedulePage from './pages/SchedulePage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<BookingPage />} />
          <Route path="/my-appointments" element={<MyAppointmentsPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/appointments/:id/edit" element={<AppointmentEditPage />} />
          <Route path="/pets" element={<PetsPage />} />
          <Route path="/pets/:id" element={<PetDetailsPage />} />
          <Route path="*" element={<h1>Nie znaleziono strony</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}