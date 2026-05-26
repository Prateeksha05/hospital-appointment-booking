import React from 'react';

export default function Navbar({ currentPage, navigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🏥 Hospital Appointments</div>
      <div className="navbar-links">
        <button
          className={currentPage === 'appointments' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => navigate('appointments')}
        >
          Appointments
        </button>
        <button
          className={currentPage === 'doctors' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => navigate('doctors')}
        >
          Doctors
        </button>
        <button
          className="nav-btn btn-primary"
          onClick={() => navigate('book')}
        >
          + Book Appointment
        </button>
      </div>
    </nav>
  );
}
