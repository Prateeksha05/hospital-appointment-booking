import React, { useEffect, useState } from 'react';
import { doctorApi } from '../api';

export default function DoctorList({ navigate }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    doctorApi.getAll()
      .then(res => setDoctors(res.data))
      .catch(() => setError('Could not load doctors. Is the backend running?'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading doctors...</div>;
  if (error)   return <div className="error-msg">{error}</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Our Doctors</h1>
      </div>

      <div className="doctor-grid">
        {doctors.map(doc => (
          <div key={doc.id} className="doctor-card">
            <div className="doctor-avatar">🩺</div>
            <h3>{doc.name}</h3>
            <p className="specialization">{doc.specialization}</p>
            <button
              className="btn-primary"
              onClick={() => navigate('book')}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
