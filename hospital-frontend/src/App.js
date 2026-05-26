import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AppointmentList from './components/AppointmentList';
import BookingForm from './components/BookingForm';
import DoctorList from './components/DoctorList';
import './index.css';

// Simple client-side "routing" using a state variable — no react-router needed
export default function App() {
  const [page, setPage] = useState('appointments'); // 'appointments' | 'book' | 'doctors'

  return (
    <div className="app">
      <Navbar currentPage={page} navigate={setPage} />

      <main className="main-content">
        {page === 'appointments' && <AppointmentList navigate={setPage} />}
        {page === 'book'         && <BookingForm navigate={setPage} />}
        {page === 'doctors'      && <DoctorList navigate={setPage} />}
      </main>
    </div>
  );
}
